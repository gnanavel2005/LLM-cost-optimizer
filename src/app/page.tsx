import { Calculator } from "@/components/Calculator";

export default function Home() {
  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="mb-12 max-w-2xl">
        <p className="text-sm font-medium text-meter">Token Ledger, a free tool from Meterline</p>
        <h1 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">Find out what your LLM bill should be.</h1>
        <p className="mt-5 text-lg text-mute">
          Describe your workload and get a line-by-line report: cheaper models that fit your quality bar, caching and batch savings you are missing. No login.
        </p>
      </header>
      <Calculator />
      <footer className="mt-16 border-t border-rule pt-6 text-sm text-mute">
        <h2 className="sr-only">About</h2>
        <p>We store a report only if you ask for a link or email it to yourself. Prices come from public provider pages and change often.</p>
      </footer>
    </main>
  );
}
