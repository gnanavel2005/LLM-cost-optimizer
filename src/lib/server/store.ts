import type { WorkloadLine } from "../types";

interface Lead {
  email: string; company?: string; role?: string; spendBand?: string;
  reportId?: string; priceAlerts?: boolean;
}

const SB_URL = process.env.SUPABASE_URL;
const SB_KEY = process.env.SUPABASE_SERVICE_KEY;
const useSupabase = Boolean(SB_URL && SB_KEY);
console.log("SUPABASE CONFIG:", {
  urlExists: !!SB_URL,
  keyExists: !!SB_KEY,
});

// Dev fallback only. It disappears on restart and is not shared between serverless instances.
const g = globalThis as unknown as { __reports?: Map<string, WorkloadLine[]>; __leads?: Lead[] };
const memReports = (g.__reports ??= new Map());
const memLeads = (g.__leads ??= []);

const headers = () => ({
  apikey: SB_KEY as string,
  Authorization: `Bearer ${SB_KEY}`,
  "Content-Type": "application/json",
});

const newId = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (b) => (b % 36).toString(36)).join("");
};

export const storageMode = () => (useSupabase ? "supabase" : "memory");

export async function saveReport(lines: WorkloadLine[]): Promise<string> {
  const id = newId();
  if (!useSupabase) { memReports.set(id, lines); return id; }
  const res = await fetch(`${SB_URL}/rest/v1/reports`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=minimal" },
    body: JSON.stringify({ id, lines }),
  });
  if (!res.ok) throw new Error(`supabase reports insert failed: ${res.status}`);
  return id;
}

export async function getReport(id: string): Promise<WorkloadLine[] | null> {
  if (!/^[a-z0-9]{6,32}$/.test(id)) return null;
  if (!useSupabase) return memReports.get(id) ?? null;
  const res = await fetch(`${SB_URL}/rest/v1/reports?id=eq.${id}&select=lines`, { headers: headers(), cache: "no-store" });
  if (!res.ok) return null;
  const rows = (await res.json()) as { lines: WorkloadLine[] }[];
  return rows[0]?.lines ?? null;
}

export async function saveLead(lead: Lead): Promise<void> {
  if (!useSupabase) { memLeads.push(lead); return; }
  const res = await fetch(`${SB_URL}/rest/v1/leads`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=minimal" },
    body: JSON.stringify({
      email: lead.email, company: lead.company ?? null, role: lead.role ?? null,
      spend_band: lead.spendBand ?? null, report_id: lead.reportId ?? null,
      price_alerts: lead.priceAlerts ?? false,
    }),
  });
  if (!res.ok) throw new Error(`supabase leads insert failed: ${res.status}`);
}
