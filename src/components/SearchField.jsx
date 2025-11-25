export default function SearchField({ value, onChange, placeholder = 'Search...' }) {
  return (
    <label className="flex w-full items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-slate-200 shadow-inner shadow-slate-950/40 focus-within:border-amber-400/60">
      <svg
        className="h-5 w-5 text-slate-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        className="flex-1 bg-transparent text-base text-white placeholder:text-slate-500 focus:outline-none"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search cards"
      />
    </label>
  );
}

