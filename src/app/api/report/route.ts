import { NextResponse } from "next/server";
import { WorkloadLinesSchema } from "@/lib/schemas";
import { MODELS } from "@/data/models";
import { saveReport } from "@/lib/server/store";
import { clientIp, rateLimit } from "@/lib/server/ratelimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const rl = rateLimit(`report:${clientIp(req)}`, 20, 60 * 60_000);
  if (!rl.ok) return NextResponse.json({ ok: false, message: "Too many reports. Try again later." }, { status: 429 });

  const body = (await req.json().catch(() => null)) as { lines?: unknown } | null;
  const parsed = WorkloadLinesSchema.safeParse(body?.lines);
  if (!parsed.success || parsed.data.some((l) => !MODELS.some((m) => m.id === l.modelId))) {
    return NextResponse.json({ ok: false, message: "Invalid workload." }, { status: 400 });
  }
  try {
    const id = await saveReport(parsed.data);
    return NextResponse.json({ ok: true, id });
    } catch (error) {
    console.error("REPORT_SAVE_ERROR:", error);
    return NextResponse.json(
      { ok: false, message: "Could not save the report." },
      { status: 500 }
    );
  }
}
