"use client";
import { useId, useState } from "react";
import type { WorkloadLine } from "@/lib/types";

type Props = { lines: WorkloadLine[]; highSavings: boolean; lowSavings: boolean };

export function LeadCapture({ lines, highSavings, lowSavings }: Props) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function share() {
    const res = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines }) });
    const data = (await res.json()) as { ok: boolean; id?: string; message?: string };
    if (!data.ok || !data.id) { setMsg(data.message ?? "Could not create a link."); return; }
    const url = `${location.origin}/r/${data.id}`;
    setShareUrl(url);
    try { await navigator.clipboard.writeText(url); setCopied(true); } catch { /* user can copy manually */ }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: f.get("email"),
        company: f.get("company") || undefined,
        role: f.get("role") || undefined,
        spendBand: f.get("spendBand") || undefined,
        website: f.get("website") || undefined,
        priceAlerts: lowSavings || f.get("alerts") === "on",
        lines,
      }),
    }).catch(() => null);
    const data = res ? ((await res.json().catch(() => null)) as { ok: boolean; emailed?: boolean; reportId?: string; message?: string } | null) : null;
    if (!data?.ok) { setState("error"); setMsg(data?.message ?? "Something went wrong. Try again."); return; }
    if (data.reportId) setShareUrl(`${location.origin}/r/${data.reportId}`);
    setState("done");
    setMsg(data.emailed ? "Check your inbox for the report link." : "Saved. Email delivery isn't configured on this deployment, so use the link below.");
  }

  const field = "mt-1 w-full rounded-sm border border-rule bg-white px-3 py-2";
  return (
    <section aria-labelledby={`${id}-h`} className="rounded-sm border border-rule bg-sheet p-6 sm:p-8">
      <h2 id={`${id}-h`} className="font-display text-2xl">
        {lowSavings ? "Get told when prices drop for your stack" : "Save this report"}
      </h2>
      <p className="mt-1 text-sm text-mute">
        {lowSavings ? "Prices move often. Leave your email and we'll write when a change affects you." : "We email you the link. Your email and company never appear on the shared page."}
      </p>

      {state === "done" ? (
        <p role="status" className="mt-4 text-meter">{msg}</p>
      ) : (
        <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm sm:col-span-2" htmlFor={`${id}-email`}>Email
            <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="block text-sm" htmlFor={`${id}-co`}>Company (optional)
            <input id={`${id}-co`} name="company" autoComplete="organization" className={field} />
          </label>
          <label className="block text-sm" htmlFor={`${id}-role`}>Role (optional)
            <input id={`${id}-role`} name="role" autoComplete="organization-title" className={field} />
          </label>
          <label className="block text-sm" htmlFor={`${id}-band`}>Monthly LLM spend (optional)
            <select id={`${id}-band`} name="spendBand" defaultValue="" className={field}>
              <option value="">Prefer not to say</option>
              <option value="<1k">Under $1k</option><option value="1k-10k">$1k to $10k</option>
              <option value="10k-50k">$10k to $50k</option><option value="50k+">Over $50k</option>
            </select>
          </label>
          {/* honeypot */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          {!lowSavings && (
            <label className="flex items-start gap-2 text-sm sm:col-span-2">
              <input type="checkbox" name="alerts" className="mt-1" />
              {highSavings ? "Yes, I'd like a call with Meterline about capturing these savings. Also tell me when prices change." : "Tell me when prices drop for my stack."}
            </label>
          )}
          <div className="sm:col-span-2">
            <button disabled={state === "sending"} className="rounded-sm bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-meter disabled:opacity-60">
              {state === "sending" ? "Saving…" : lowSavings ? "Notify me" : "Email me the report"}
            </button>
            {state === "error" && <p role="alert" className="mt-3 text-sm text-alert">{msg}</p>}
          </div>
        </form>
      )}

      <div className="mt-6 border-t border-dashed border-rule pt-5">
        <button onClick={share} className="rounded-sm border border-ink px-4 py-2 text-sm font-medium hover:bg-paper">
          Get a shareable link
        </button>
        {shareUrl && (
          <p className="mt-3 break-all text-sm" role="status">
            <a className="underline" href={shareUrl}>{shareUrl}</a>{copied && " (copied)"}
          </p>
        )}
        {!shareUrl && msg && state !== "done" && <p role="alert" className="mt-3 text-sm text-alert">{msg}</p>}
      </div>
    </section>
  );
}
