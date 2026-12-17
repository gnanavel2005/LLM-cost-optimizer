import { NextResponse } from "next/server";
import { MAX_INTAKE_CHARS, SYSTEM_PROMPT, buildUserMessage, parseIntakeReply } from "@/lib/intake/prompt";
import { MODELS } from "@/data/models";
import { toWorkloadLines } from "@/lib/intake/match";
import { clientIp, rateLimit } from "@/lib/server/ratelimit";
import { dailyCap, reserve, settle } from "@/lib/server/spend";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = process.env.INTAKE_MODEL ?? "claude-haiku-4-5";
// USD per 1M tokens. Defaults are deliberately a little high so the cap errs on the safe side.
const PRICE_IN = Number(process.env.INTAKE_PRICE_IN ?? "1");
const PRICE_OUT = Number(process.env.INTAKE_PRICE_OUT ?? "5");
const MAX_OUT_TOKENS = 1500;
const TIMEOUT_MS = 15_000;

const fail = (reason: string, message: string, status = 200) =>
  NextResponse.json({ ok: false, reason, message }, { status });

export async function POST(req: Request) {
  const ip = clientIp(req);
  const burst = rateLimit(`intake:burst:${ip}`, 5, 10 * 60_000);
  const daily = rateLimit(`intake:day:${ip}`, 20, 24 * 3_600_000);
  if (!burst.ok || !daily.ok) {
    return fail("rate_limited", "Too many AI requests from your network. Use the manual form below.", 429);
  }

  let text = "";
  try {
    const body = (await req.json()) as { text?: unknown };
    text = typeof body.text === "string" ? body.text.trim() : "";
  } catch {
    return fail("bad_request", "Could not read your request. Use the manual form below.", 400);
  }
  if (text.length < 10) return fail("too_short", "Describe your workload in a sentence or two.", 400);
  if (text.length > MAX_INTAKE_CHARS) {
    return fail("too_long", `Keep it under ${MAX_INTAKE_CHARS} characters, or use the manual form.`, 400);
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return fail("ai_disabled", "AI intake is switched off right now. Fill in the manual form below.");

  // Worst-case cost: ~4 chars per token in, full max_tokens out.
  const inTokens = Math.ceil((SYSTEM_PROMPT.length + text.length) / 3);
  const worst = (inTokens * PRICE_IN + MAX_OUT_TOKENS * PRICE_OUT) / 1e6;
  if (!reserve(worst)) {
    return fail("cap_reached", `AI intake hit today's spending cap ($${dailyCap()}). The manual form still works.`);
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_OUT_TOKENS,
        temperature: 0,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: buildUserMessage(text) }],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      settle(worst, 0);
      return fail("upstream_error", "The AI service is unavailable. Fill in the manual form below.");
    }
    const data = (await res.json()) as {
      content?: { type: string; text?: string }[];
      usage?: { input_tokens?: number; output_tokens?: number };
    };
    const actual = ((data.usage?.input_tokens ?? inTokens) * PRICE_IN + (data.usage?.output_tokens ?? MAX_OUT_TOKENS) * PRICE_OUT) / 1e6;
    settle(worst, actual);

    const reply = (data.content ?? []).filter((c) => c.type === "text").map((c) => c.text ?? "").join("");
    const parsed = parseIntakeReply(reply);
    if (!parsed.ok) {
      return fail("invalid_output", "The AI reply could not be validated. Fill in the manual form below.");
    }
    const lines = toWorkloadLines(parsed.data, MODELS, "openai-gpt-5-4");
    return NextResponse.json({ ok: true, lines });
  } catch {
    settle(worst, worst);
    return fail("timeout", "The AI took too long. Fill in the manual form below.");
  }
}
