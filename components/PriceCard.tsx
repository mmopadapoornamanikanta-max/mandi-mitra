import type { ReactNode } from "react";
import type { PriceItem } from "@/data/prices";

interface PriceCardProps {
  item: PriceItem;
}

function getCropIcon(crop: string): ReactNode {
  switch (crop.toLowerCase()) {
    case "tomato":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
        >
          <path d="M12 4c.6 0 1 .4 1 1v1.1c2.8.4 5 2.8 5 5.9 0 3.9-2.7 7-6 7s-6-3.1-6-7c0-3.1 2.2-5.5 5-5.9V5c0-.6.4-1 1-1zm-2.3.5c.8.2 1.5.7 1.8 1.3-.8.1-1.6-.1-2.2-.6-.3-.3-.1-.8.4-.7zm4.6 0c.5-.1.7.4.4.7-.6.5-1.4.7-2.2.6.3-.6 1-1.1 1.8-1.3z" />
        </svg>
      );
    case "chilli":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
        >
          <path d="M12 3c1.5 2.5 5 5.4 5 10a5 5 0 0 1-10 0c0-2.1.8-4.1 2.1-5.6.3 1.3 1.2 2.2 2.2 2.5-.5-2.2-.2-4.6.7-6.9zm0 14.5a2.5 2.5 0 0 0 2.5-2.5c0-1.3-.9-2.4-2.1-3.3-.4 1-.9 1.7-1.7 2.1-.7.4-1.2 1-1.2 1.7A2.5 2.5 0 0 0 12 17.5z" />
        </svg>
      );
    case "paddy":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M12 20V8" />
          <path d="M12 12c-3 0-5-2-5-5 3 0 5 2 5 5z" />
          <path d="M12 12c3 0 5-2 5-5-3 0-5 2-5 5z" />
          <path d="M12 17c-3.5 0-6-1.8-6-4.5 3.5 0 6 1.8 6 4.5z" />
          <path d="M12 17c3.5 0 6-1.8 6-4.5-3.5 0-6 1.8-6 4.5z" />
        </svg>
      );
    case "cotton":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
        >
          <path d="M12 4c2.8 2.4 4.5 5.4 4.5 8.5 0 2.7-1.6 4.9-3.8 5.4V20h-1.4v-2.1c-2.2-.5-3.8-2.7-3.8-5.4C7.5 9.4 9.2 6.4 12 4z" />
        </svg>
      );
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M12 20v-8" />
          <path d="M12 12c-3 0-5-2-5-5 3 0 5 2 5 5z" />
          <path d="M12 12c3 0 5-2 5-5-3 0-5 2-5 5z" />
        </svg>
      );
  }
}

/**
 * Displays a single mandi crop price card with icon, price per quintal, and daily change.
 */
export function PriceCard({ item }: PriceCardProps) {
  const isUp = item.change >= 0;
  const formattedPrice = item.price.toLocaleString("en-IN");
  const formattedChange = Math.abs(item.change).toLocaleString("en-IN");

  return (
    <article className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-cream px-4 py-3.5">
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-tile text-brown">
          {getCropIcon(item.crop)}
        </div>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-moss">{item.crop}</h2>
          <p className="truncate text-sm text-bistre/85">{item.mandi}</p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-base font-bold text-bistre">
          ₹{formattedPrice}
          <span className="text-xs font-normal text-bistre/80">/qtl</span>
        </p>
        <p
          className={`mt-0.5 flex items-center justify-end gap-1 text-sm font-semibold ${
            isUp ? "text-moss" : "text-danger"
          }`}
        >
          {isUp ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="m5 12 7-7 7 7" />
              <path d="M12 19V5" />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          )}
          <span>
            {isUp ? "+" : "-"}₹{formattedChange}
          </span>
        </p>
      </div>
    </article>
  );
}
