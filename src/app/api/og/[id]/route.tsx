import { ImageResponse } from "next/og";
import { MODELS } from "@/data/models";
import { analyseWorkload } from "@/lib/engine";
import { usdCompact } from "@/lib/format";
import { getReport } from "@/lib/server/store";

export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lines = await getReport(id);
  const a = lines ? analyseWorkload(lines, MODELS) : null;
  const big = a ? usdCompact(a.annualSavings) : "$?";
  const sub = a ? `${usdCompact(a.currentMonthly)} down to ${usdCompact(a.optimisedMonthly)} per month` : "Report not found";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F1F3EE", color: "#12262B", padding: 72, fontFamily: "Georgia, serif" }}>
        <div style={{ fontSize: 32, color: "#17724A", fontFamily: "sans-serif" }}>Token Ledger</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#4B5E62", fontFamily: "sans-serif" }}>Possible LLM savings per year</div>
          <div style={{ fontSize: 190, lineHeight: 1.05, color: "#17724A" }}>{big}</div>
          <div style={{ fontSize: 40, fontFamily: "sans-serif" }}>{sub}</div>
        </div>
        <div style={{ fontSize: 28, color: "#4B5E62", fontFamily: "sans-serif" }}>Check your own LLM bill. Free, no login.</div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
  );
}
