export const appUrl = () =>
  process.env.NEXT_PUBLIC_APP_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Sends the report link through Resend. Returns false (never throws) so a mail outage cannot lose the lead. */
export async function sendReportEmail(to: string, reportId: string, savings: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const link = `${appUrl()}/r/${reportId}`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Meterline <onboarding@resend.dev>",
        to,
        subject: `Your LLM cost report: ${savings} possible savings per year`,
        html: `<p>Your report is ready.</p><p><a href="${link}">${link}</a></p><p>Prices come from public provider pages and change often. Re-run the report after any price change.</p>`,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
