"use client";

import { useState, useSyncExternalStore } from "react";
import { ListingCard } from "@/components/ListingCard";
import { getListings, type Listing } from "@/lib/listings";

const EMPTY_LISTINGS: Listing[] = [];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export default function ListingsPage() {
  const listings = useSyncExternalStore(
    subscribe,
    getListings,
    () => EMPTY_LISTINGS
  );
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const filteredListings = listings.filter(
    (item) =>
      item.crop.toLowerCase().includes(query) ||
      item.village.toLowerCase().includes(query)
  );

  return (
    <div className="flex flex-col">
      {/* Heading */}
      <div>
        <h1 className="text-xl font-bold text-moss">Crops for Sale</h1>
        <p className="text-xs font-semibold text-bistre/85">
          {filteredListings.length}{" "}
          {filteredListings.length === 1 ? "listing" : "listings"}
        </p>
      </div>

      {/* Search bar */}
      <div className="mt-3 flex items-center gap-2.5 rounded-full border-[1.5px] border-moss bg-cream px-4 py-2.5">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 shrink-0 text-brown"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search crop or village"
          aria-label="Search crop or village"
          className="w-full bg-transparent text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
        />
        <span className="shrink-0 text-sm font-bold text-moss">Find</span>
      </div>

      {/* Filter chips (visual only) */}
      <div className="mt-3 flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-apple px-3.5 py-1.5 text-xs font-semibold text-bistre">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
          Crop
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-cream px-3.5 py-1.5 text-xs font-semibold text-bistre">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5 text-brown"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
          </svg>
          Village
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-cream px-3.5 py-1.5 text-xs font-semibold text-bistre">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5 text-brown"
          >
            <rect width="20" height="12" x="2" y="6" rx="2" />
            <circle cx="12" cy="12" r="2" />
            <path d="M6 12h.01M18 12h.01" />
          </svg>
          Price
        </span>
      </div>

      {/* Listings */}
      <div className="mt-3 flex flex-col gap-3">
        {filteredListings.length > 0 ? (
          filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))
        ) : (
          <p className="rounded-2xl border border-border bg-cream px-4 py-6 text-center text-sm text-bistre/80">
            No listings found matching &ldquo;{search}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
