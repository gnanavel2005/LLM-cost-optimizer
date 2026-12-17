import { NextResponse } from "next/server";
import { LeadSchema } from "@/lib/schemas";
import { MODELS } from "@/data/models";
import { analyseWorkload } from "@/lib/engine";
import { usd } from "@/lib/format";
import { getReport, saveLead, saveReport } from "@/lib/server/store";
import { sendReportEmail } from "@/lib/server/email";
import { clientIp, rateLimit } from "@/lib/server/ratelimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const rl = rateLimit(`lead:${clientIp(req)}`, 5, 60 * 60_000);
  if (!rl.ok) return NextResponse.json({ ok: false, message: "Too many submissions. Try again later." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, message: "Check the email address." }, { status: 400 });
  const lead = parsed.data;

  // Honeypot filled: pretend success so bots learn nothing.
  if (lead.website) return NextResponse.json({ ok: true, emailed: false });

  try {
    let reportId = lead.reportId;
    let lines = reportId ? await getReport(reportId) : null;
    if (!lines && lead.lines && lead.lines.every((l) => MODELS.some((m) => m.id === l.modelId))) {
      reportId = await saveReport(lead.lines);
      lines = lead.lines;
    }
    await saveLead({
      email: lead.email, company: lead.company, role: lead.role,
      spendBand: lead.spendBand, reportId, priceAlerts: lead.priceAlerts,
    });
    let emailed = false;
    if (reportId && lines) {
      const a = analyseWorkload(lines, MODELS);
      emailed = await sendReportEmail(lead.email, reportId, usd(a.annualSavings));
    }
    return NextResponse.json({ ok: true, reportId, emailed });
  } catch {
    return NextResponse.json({ ok: false, message: "Could not save. Please try again." }, { status: 500 });
  }
}
