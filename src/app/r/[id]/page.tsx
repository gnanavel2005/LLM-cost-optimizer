import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELS } from "@/data/models";
import { analyseWorkload } from "@/lib/engine";
import { usdCompact } from "@/lib/format";
import { getReport } from "@/lib/server/store";
import { ReportView } from "@/components/ReportView";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lines = await getReport(id);
  if (!lines) return { title: "Report not found" };
  const a = analyseWorkload(lines, MODELS);
  const title = `${usdCompact(a.annualSavings)} a year in possible LLM savings`;
  const description = `From ${usdCompact(a.currentMonthly)} to ${usdCompact(a.optimisedMonthly)} a month. See the line-by-line breakdown, then run your own.`;
  const image = `/api/og/${id}`;
  return {
    title, description,
    openGraph: { title, description, type: "article", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function SharedReport({ params }: Props) {
  const { id } = await params;
  const lines = await getReport(id);
  if (!lines) notFound();
  const analysis = analyseWorkload(lines, MODELS);
  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <p className="text-sm text-mute">A shared report from Token Ledger. Email and company details are never shown here.</p>
      <h1 className="mb-8 mt-2 font-display text-3xl sm:text-4xl">Someone found {usdCompact(analysis.annualSavings)} a year in their LLM bill.</h1>
      <ReportView analysis={analysis} lines={lines} />
      <div className="mt-10 rounded-sm bg-ink p-6 text-white">
        <h2 className="font-display text-2xl">Run it on your own workload</h2>
        <p className="mt-1 text-white/80">Takes about two minutes. Free, no login.</p>
        <Link href="/" className="mt-4 inline-block rounded-sm bg-white px-5 py-3 text-sm font-medium text-ink hover:bg-meterSoft">Check my bill</Link>
      </div>
    </main>
  );
}
