export default function Suggestions({
  status,
  results,
  errorMessage,
  query,
  onSelect = console.log,
}) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-xl shadow-slate-950/60">
      {status === 'idle' && (
        <p className="text-center text-slate-400">
          Start typing to fetch autocomplete suggestions (limit 5).
        </p>
      )}

      {status === 'loading' && (
        <p className="text-center text-slate-300">Searching dictionary…</p>
      )}

      {status === 'error' && (
        <p className="text-center text-rose-300">
          Something went wrong: {errorMessage}. Try again in a moment.
        </p>
      )}

      {status === 'success' && results.length === 0 && (
        <p className="text-center text-slate-400">No suggestions for “{query}”.</p>
      )}

      {status === 'success' && results.length > 0 && (
        <ul className="space-y-3">
          {results.map((word) => (
            <li key={word}>
              <button
                type="button"
                onClick={() => onSelect(word)}
                className="w-full rounded-xl border border-slate-800/60 bg-slate-900/70 px-4 py-3 text-left text-lg font-medium text-white transition hover:border-amber-400/60 hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                {word}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

