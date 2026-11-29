export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh] bg-canvas px-6 py-24">
      <div className="mx-auto max-w-5xl animate-pulse">
        <span className="block h-3 w-28 rounded bg-forest/15" />
        <span className="mt-6 block h-12 max-w-xl rounded bg-forest/10" />
        <span className="mt-4 block h-5 max-w-lg rounded bg-forest/10" />
        <span className="mt-16 block h-64 rounded-2xl bg-forest/10" />
        <span className="sr-only">Loading page…</span>
      </div>
    </div>
  );
}
