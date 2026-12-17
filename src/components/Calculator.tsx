"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { MODELS } from "@/data/models";
import { analyseWorkload } from "@/lib/engine";
import { QUALITIES, TASKS, type Quality, type TaskType, type WorkloadLine } from "@/lib/types";
import { ReportView } from "./ReportView";
import { LeadCapture } from "./LeadCapture";

const STORAGE_KEY = "tokenledger:v1";
const PROVIDERS = Array.from(new Set(MODELS.map((m) => m.provider)));
const TASK_LABEL: Record<TaskType, string> = {
  chat: "Chat", classification: "Classification / extraction", summarisation: "Summarisation",
  code: "Code generation", rag: "RAG / Q&A", agentic: "Agentic / multi-step",
};
const QUALITY_LABEL: Record<Quality, string> = {
  frontier: "Must stay frontier", good_enough: "Good enough is fine", cheapest: "Cheapest that works",
};
const uid = () => Math.random().toString(36).slice(2, 10);
const blank = (): WorkloadLine => ({
  id: uid(), label: "", modelId: "openai-gpt-5-4", requestsPerMonth: 10000, inputTokens: 1500,
  outputTokens: 300, task: "chat", quality: "good_enough", cachedPrefixShare: 0.5, batchableShare: 0,
});
const EXAMPLE: WorkloadLine[] = [
  { id: uid(), label: "Support chatbot", modelId: "openai-gpt-4-1", requestsPerMonth: 40000, inputTokens: 3000, outputTokens: 400, task: "chat", quality: "good_enough", cachedPrefixShare: 0.7, batchableShare: 0 },
  { id: uid(), label: "Nightly ticket tagging", modelId: "openai-gpt-4-1", requestsPerMonth: 200000, inputTokens: 600, outputTokens: 20, task: "classification", quality: "cheapest", cachedPrefixShare: 0.5, batchableShare: 1 },
];

type IntakeState = { kind: "idle" } | { kind: "busy" } | { kind: "error"; message: string } | { kind: "ok" };

export function Calculator() {
  const [lines, setLines] = useState<WorkloadLine[]>([blank()]);
  const [showResults, setShowResults] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [text, setText] = useState("");
  const [intake, setIntake] = useState<IntakeState>({ kind: "idle" });
  const [review, setReview] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Restore state after a reload. Wrapped in try/catch because storage can be blocked.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { lines?: WorkloadLine[]; text?: string; showResults?: boolean };
        if (Array.isArray(saved.lines) && saved.lines.length) {
          const valid = saved.lines.filter((l) => MODELS.some((m) => m.id === l.modelId));
          if (valid.length) setLines(valid);
        }
        if (typeof saved.text === "string") setText(saved.text);
        if (saved.showResults) setShowResults(true);
      }
    } catch { /* ignore corrupt or blocked storage */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines, text, showResults })); } catch { /* ignore */ }
  }, [lines, text, showResults, hydrated]);

  const analysis = useMemo(() => {
    try { return analyseWorkload(lines, MODELS); } catch { return null; }
  }, [lines]);

  const update = (id: string, patch: Partial<WorkloadLine>) =>
    setLines((ls) => ls.map((l) => {
      if (l.id !== id) return l;
      const touched = Object.keys(patch);
      return { ...l, ...patch, inferred: l.inferred?.filter((f) => !touched.includes(f)) };
    }));

  async function runIntake() {
    setIntake({ kind: "busy" });
    try {
      const res = await fetch("/api/intake", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      const data = (await res.json()) as { ok: boolean; lines?: WorkloadLine[]; message?: string };
      if (!data.ok || !data.lines) {
        setIntake({ kind: "error", message: data.message ?? "The AI could not read that. Use the manual form below." });
        return;
      }
      setLines(data.lines);
      setReview(true);
      setShowResults(false);
      setIntake({ kind: "ok" });
    } catch {
      setIntake({ kind: "error", message: "Could not reach the AI service. Use the manual form below." });
    }
  }

  function calculate() {
    setShowResults(true);
    setReview(false);
    setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  const input = "mt-1 w-full rounded-sm border border-rule bg-white px-3 py-2 text-sm";
  const flag = (l: WorkloadLine, f: string) =>
    l.inferred?.includes(f) ? <span className="ml-2 rounded-sm bg-amberSoft px-1.5 py-0.5 text-xs text-amber">AI guess: check</span> : null;

  return (
    <div className="space-y-10">
      <section aria-labelledby="intake-h" className="rounded-sm border border-rule bg-sheet p-6 sm:p-8">
        <h2 id="intake-h" className="font-display text-2xl">Describe it in your own words</h2>
        <p className="mt-1 text-sm text-mute">We turn it into the fields below. You review and edit everything before any cost is shown.</p>
        <label htmlFor="intake-text" className="sr-only">Describe your LLM workload</label>
        <textarea
          id="intake-text" value={text} onChange={(e) => setText(e.target.value)} rows={4} maxLength={1500}
          placeholder="We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets."
          className={input + " mt-4"}
        />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button onClick={runIntake} disabled={intake.kind === "busy" || text.trim().length < 10} className="rounded-sm bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-meter disabled:opacity-50">
            {intake.kind === "busy" ? "Reading…" : "Fill the form for me"}
          </button>
          <button onClick={() => { setLines(EXAMPLE.map((l) => ({ ...l, id: uid() }))); setShowResults(false); }} className="text-sm underline">Load an example</button>
          <span className="num text-xs text-mute">{text.length}/1500</span>
        </div>
        {intake.kind === "error" && <p role="alert" className="mt-3 rounded-sm bg-amberSoft p-3 text-sm text-amber">{intake.message}</p>}
        {review && <p role="status" className="mt-3 rounded-sm bg-meterSoft p-3 text-sm text-meter">Read it. Fields marked &quot;AI guess&quot; were not in your text. Fix anything wrong, then calculate.</p>}
      </section>

      <section aria-labelledby="form-h" className="space-y-4">
        <h2 id="form-h" className="font-display text-2xl">Your workload</h2>
        {lines.map((l, i) => {
          const p = `l${i}`;
          const model = MODELS.find((m) => m.id === l.modelId);
          return (
            <fieldset key={l.id} className="rounded-sm border border-rule bg-sheet p-5 sm:p-6">
              <legend className="px-2 text-sm font-medium">Line {i + 1}</legend>
              <div className="grid gap-4 sm:grid-cols-6">
                <label className="block text-sm sm:col-span-6" htmlFor={`${p}-label`}>What is this line?
                  <input id={`${p}-label`} className={input} value={l.label} placeholder="Support chatbot" maxLength={120} onChange={(e) => update(l.id, { label: e.target.value })} />
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-model`}>Current model{flag(l, "modelId")}
                  <select id={`${p}-model`} className={input} value={l.modelId} onChange={(e) => update(l.id, { modelId: e.target.value })}>
                    {PROVIDERS.map((pr) => (
                      <optgroup key={pr} label={pr}>
                        {MODELS.filter((m) => m.provider === pr).map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                      </optgroup>
                    ))}
                  </select>
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-req`}>Requests per month{flag(l, "requestsPerMonth")}
                  <input id={`${p}-req`} type="number" min={0} inputMode="numeric" className={input} value={l.requestsPerMonth} onChange={(e) => update(l.id, { requestsPerMonth: Math.max(0, Math.round(Number(e.target.value) || 0)) })} />
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-in`}>Avg input tokens per request{flag(l, "inputTokens")}
                  <input id={`${p}-in`} type="number" min={0} inputMode="numeric" className={input} value={l.inputTokens} onChange={(e) => update(l.id, { inputTokens: Math.max(0, Math.round(Number(e.target.value) || 0)) })} />
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-out`}>Avg output tokens per request{flag(l, "outputTokens")}
                  <input id={`${p}-out`} type="number" min={0} inputMode="numeric" className={input} value={l.outputTokens} onChange={(e) => update(l.id, { outputTokens: Math.max(0, Math.round(Number(e.target.value) || 0)) })} />
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-task`}>Task type{flag(l, "task")}
                  <select id={`${p}-task`} className={input} value={l.task} onChange={(e) => update(l.id, { task: e.target.value as TaskType })}>
                    {TASKS.map((t) => <option key={t} value={t}>{TASK_LABEL[t]}</option>)}
                  </select>
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-q`}>Quality requirement{flag(l, "quality")}
                  <select id={`${p}-q`} className={input} value={l.quality} onChange={(e) => update(l.id, { quality: e.target.value as Quality })}>
                    {QUALITIES.map((q) => <option key={q} value={q}>{QUALITY_LABEL[q]}</option>)}
                  </select>
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-pre`}>Input that is a repeated prefix (%){flag(l, "cachedPrefixShare")}
                  <input id={`${p}-pre`} type="number" min={0} max={100} inputMode="numeric" className={input} value={Math.round(l.cachedPrefixShare * 100)} onChange={(e) => update(l.id, { cachedPrefixShare: Math.min(1, Math.max(0, (Number(e.target.value) || 0) / 100)) })} />
                </label>
                <label className="block text-sm sm:col-span-3" htmlFor={`${p}-bat`}>Requests that can wait 24 hours (%){flag(l, "batchableShare")}
                  <input id={`${p}-bat`} type="number" min={0} max={100} inputMode="numeric" className={input} value={Math.round(l.batchableShare * 100)} onChange={(e) => update(l.id, { batchableShare: Math.min(1, Math.max(0, (Number(e.target.value) || 0) / 100)) })} />
                </label>
              </div>
              {model && !model.verified && <p className="mt-3 text-xs text-mute">Price for {model.name} not yet re-verified in this build.</p>}
              {lines.length > 1 && (
                <button onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))} className="mt-4 text-sm text-alert underline">Remove line {i + 1}</button>
              )}
            </fieldset>
          );
        })}
        <div className="flex flex-wrap gap-3">
          {lines.length < 10 && (
            <button onClick={() => setLines((ls) => [...ls, blank()])} className="rounded-sm border border-ink px-4 py-2 text-sm font-medium hover:bg-paper">Add another line</button>
          )}
          <button onClick={calculate} className="rounded-sm bg-meter px-6 py-2 text-sm font-medium text-white hover:bg-ink">Show my savings</button>
        </div>
      </section>

      <div ref={resultsRef} className="scroll-mt-6 space-y-8">
        {showResults && analysis && (
          <>
            <ReportView analysis={analysis} lines={lines} />
            <LeadCapture lines={lines} highSavings={analysis.verdict === "high"} lowSavings={analysis.verdict === "low"} />
          </>
        )}
      </div>
    </div>
  );
}
