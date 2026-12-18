import type { LeverName, WorkloadAnalysis, WorkloadLine } from "@/lib/types";
import { MODELS } from "@/data/models";
import { ASSUMPTIONS } from "@/lib/engine";
import { num, usd, usdCompact } from "@/lib/format";

const LEVER_LABEL: Record<LeverName, string> = {
  downgrade: "Cheaper model", routing: "Routing", caching: "Prompt caching",
  batch: "Batch pricing", commit: "Committed capacity (20%)",
};
const modelName = (id: string) => MODELS.find((m) => m.id === id)?.name ?? id;

export function ReportView({ analysis, lines }: { analysis: WorkloadAnalysis; lines: WorkloadLine[] }) {
  const { verdict } = analysis;
  const maxLever = Math.max(...Object.values(analysis.byLever), 0.01);
  const unverified = MODELS.some((m) => !m.verified);

  return (
    <div className="space-y-8">
      <section aria-labelledby="headline" className="rounded-sm border border-rule bg-sheet p-6 sm:p-10">
        <h2 id="headline" className="text-sm font-medium text-mute">Your LLM bill, read off the meter</h2>
        <div className="mt-6 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-sm text-mute">Spending now</p>
            <p className="num font-display text-4xl sm:text-5xl">{usdCompact(analysis.currentMonthly)}<span className="text-base text-mute"> /mo</span></p>
          </div>
          <div>
            <p className="text-sm text-mute">After the changes below</p>
            <p className="num font-display text-4xl sm:text-5xl">{usdCompact(analysis.optimisedMonthly)}<span className="text-base text-mute"> /mo</span></p>
          </div>
          <div className="rounded-sm bg-meterSoft p-4 sm:-my-4 sm:p-5">
            <p className="text-sm font-medium text-meter">Yearly savings</p>
            <p className="num font-display text-5xl text-meter sm:text-6xl" data-testid="annual-savings">{usdCompact(analysis.annualSavings)}</p>
            <p className="num mt-1 text-sm text-meter">{usd(analysis.monthlySavings)} each month</p>
          </div>
        </div>
        {verdict === "low" && (
          <p className="mt-6 border-t border-dashed border-rule pt-4 text-sm text-mute">
            {analysis.monthlySavings < ASSUMPTIONS.LOW_SAVINGS_USD
              ? "Your setup is already close to efficient. We found less than $50 a month, and we won't invent more."
              : "The savings are small compared with your spend. Your setup is mostly efficient."}
          </p>
        )}
      </section>

      {verdict === "high" && (
        <aside className="rounded-sm border-2 border-meter bg-meterSoft p-6" aria-label="Meterline offer">
          <h3 className="font-display text-2xl">This is worth a call with Meterline.</h3>
          <p className="mt-2 max-w-prose text-mute">
            At {usd(analysis.monthlySavings)} a month, the model swaps above are only part of it. Meterline sells committed capacity at a discount and runs a gateway that routes each request to the cheapest model that can handle it. Save the report below and tick the box to book a call.
          </p>
        </aside>
      )}

      <section aria-labelledby="levers" className="rounded-sm border border-rule bg-sheet p-6 sm:p-8">
        <h2 id="levers" className="font-display text-2xl">Where the savings come from</h2>
        <p className="mt-1 text-sm text-mute">Levers are applied in this order, each priced on what the last one left: cheaper model, routing, caching, batch, committed capacity.</p>
        <ul className="mt-5 space-y-3">
          {(Object.keys(LEVER_LABEL) as LeverName[]).map((k) => (
            <li key={k} className="grid grid-cols-[9rem_1fr_6rem] items-center gap-3 text-sm sm:grid-cols-[14rem_1fr_7rem]">
              <span>{LEVER_LABEL[k]}</span>
              <span className="h-3 rounded-sm bg-rule/60" aria-hidden="true">
                <span className="block h-3 rounded-sm bg-meter" style={{ width: `${(analysis.byLever[k] / maxLever) * 100}%` }} />
              </span>
              <span className="num text-right">{usd(analysis.byLever[k])}/mo</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="lines" className="space-y-4">
        <h2 id="lines" className="font-display text-2xl">Line by line</h2>
        {analysis.lines.map((r, i) => {
          const line = lines[i];
          return (
            <article key={r.lineId} className="rounded-sm border border-rule bg-sheet p-6">
              <header className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">{r.label || `Line ${i + 1}`}</h3>
                <p className="num text-sm text-mute">{num(line.requestsPerMonth)} requests/mo · {num(line.inputTokens)} in / {num(line.outputTokens)} out tokens</p>
              </header>
              <p className="mt-3 text-sm">
                <span className="text-mute">{modelName(r.currentModelId)}</span>{" "}
                <span className="num">{usd(r.currentMonthly)}</span>
                <span aria-hidden="true"> → </span><span className="sr-only"> becomes </span>
                <span className="font-medium">{modelName(r.recommendedModelId)}{r.routedModelId ? ` + ${modelName(r.routedModelId)} for ${Math.round(r.routeShare * 100)}%` : ""}</span>{" "}
                <span className="num">{usd(r.optimisedMonthly)}</span>{" "}
                <span className="num font-medium text-meter">(saves {usd(r.currentMonthly - r.optimisedMonthly)}/mo)</span>
              </p>
              <p className="mt-2 text-sm text-mute">{r.reason}</p>

              <h4 className="mt-5 text-sm font-medium">Top model options for this line</h4>
<p className="mt-1 text-xs text-mute">
  Standalone model estimates include caching and batch pricing,
  but exclude routing and the 20% committed-capacity discount.
  Final recommended cost above includes applicable optimisations.
</p>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <caption className="sr-only">Top three model options with caching and batch applied</caption>
                  <thead className="text-mute">
                    <tr><th scope="col" className="py-1 pr-3 font-normal">Model</th><th scope="col" className="py-1 pr-3 font-normal">Monthly</th><th scope="col" className="py-1 pr-3 font-normal">Tier</th><th scope="col" className="py-1 font-normal">Trade-off</th></tr>
                  </thead>
                  <tbody>
                    {r.options.map((o) => (
                      <tr key={o.modelId} className="border-t border-rule align-top">
                        <th scope="row" className="py-2 pr-3 font-medium">{modelName(o.modelId)}</th>
                        <td className="num py-2 pr-3">{usd(o.monthly)}</td>
                        <td className="num py-2 pr-3">{o.tier}</td>
                        <td className="py-2 text-mute">{o.tradeoff}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          );
        })}
      </section>

      <p className="text-xs leading-relaxed text-mute">
        Method: prices are public list prices per 1M tokens. Assumes {Math.round(ASSUMPTIONS.CACHE_HIT_RATE * 100)}% cache hit rate on prefixes of at least {num(ASSUMPTIONS.CACHE_MIN_PREFIX_TOKENS)} tokens, routing shares by task type, and a flat {Math.round(ASSUMPTIONS.COMMIT_DISCOUNT * 100)}% Meterline commit discount. Quality tiers are judgments, not guarantees: test a cheaper model on your own data before switching.
        {unverified && " Some prices in this build are still marked unverified."}
      </p>
    </div>
  );
}
