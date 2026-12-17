import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-xl px-4 py-24">
      <h1 className="font-display text-3xl">This report doesn&apos;t exist.</h1>
      <p className="mt-3 text-mute">The link may be mistyped, or the report was created on a different deployment.</p>
      <Link href="/" className="mt-6 inline-block underline">Create a new report</Link>
    </main>
  );
}
