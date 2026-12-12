import Link from "next/link";
import { CropIcon } from "@/components/CropIcon";
import type { Listing } from "@/lib/listings";

interface ListingCardProps {
  listing: Listing;
}

function formatRelativeTime(postedAt: string): string {
  const timestamp = Date.parse(postedAt);
  if (Number.isNaN(timestamp)) {
    return postedAt.replace(/^Posted\s+/i, "");
  }

  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSeconds < 60) {
    return "just now";
  }

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) {
    return `${diffMinutes} ${diffMinutes === 1 ? "min" : "mins"} ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} ${diffHours === 1 ? "hour" : "hours"} ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} ${diffDays === 1 ? "day" : "days"} ago`;
}

/**
 * Displays a farmer's crop listing with Call and WhatsApp contact actions.
 */
export function ListingCard({ listing }: ListingCardProps) {
  const formattedPrice = listing.price.toLocaleString("en-IN");

  return (
    <article className="rounded-2xl border border-border bg-cream p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          {listing.photoUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={listing.photoUrl}
              alt={listing.crop}
              className="h-14 w-14 shrink-0 rounded-xl border border-border/70 object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-tile text-brown">
              <CropIcon crop={listing.crop} />
            </div>
          )}

          <div className="min-w-0">
            <h2 className="text-base font-bold text-moss">{listing.crop}</h2>
            <p className="text-sm text-bistre">
              {listing.quantity} {listing.unit}
            </p>
            <p className="mt-0.5 flex min-w-0 items-center gap-1 text-sm text-bistre">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5 shrink-0 text-brown"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
              </svg>
              <span className="truncate">{listing.village}</span>
            </p>
            <p className="mt-1 text-xs text-bistre/80">
              {listing.farmer} · Posted {formatRelativeTime(listing.postedAt)}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="text-base font-bold text-bistre">
            ₹{formattedPrice}
            <span className="text-xs font-normal text-bistre/80">
              /{listing.unit}
            </span>
          </p>
        </div>
      </div>

      {listing.phone ? (
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <a
            href={`tel:+91${listing.phone}`}
            className="flex items-center justify-center gap-2 rounded-full bg-moss py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-95"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
            </svg>
            Call
          </a>

          <a
            href={`https://wa.me/91${listing.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full border border-moss bg-cream py-2.5 text-sm font-bold text-moss transition-colors hover:bg-tile"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.04.9 2.19.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.32.39-.45.52-.15.15-.31.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.14 1.35 2.44 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z" />
            </svg>
            WhatsApp
          </a>
        </div>
      ) : (
        <Link
          href="/login"
          className="mt-3.5 flex w-full items-center justify-center rounded-full bg-moss py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-95"
        >
          Log in to contact
        </Link>
      )}
    </article>
  );
}
