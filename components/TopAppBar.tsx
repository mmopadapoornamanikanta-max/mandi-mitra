import Link from "next/link";

/**
 * Top app bar displayed across all pages with branding and language pill.
 */
export function TopAppBar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-moss px-4 py-3 text-white">
      <Link href="/prices" className="flex items-center gap-2.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-flax"
        >
          <path d="M10 11V5a1 1 0 0 1 1-1h2.5a1 1 0 0 1 .95.68L16 9h3a2 2 0 0 1 2 2v3h-2" />
          <path d="M10 5H6a1 1 0 0 0-1 1v5" />
          <circle cx="7" cy="15" r="3" />
          <circle cx="17" cy="16" r="2" />
          <path d="M10 15h5" />
        </svg>
        <span className="text-lg font-bold tracking-tight">Mandi Mitra</span>
      </Link>

      <span className="rounded-full border border-border bg-tile px-3 py-1 text-xs font-semibold text-bistre">
        EN | తె
      </span>
    </header>
  );
}
