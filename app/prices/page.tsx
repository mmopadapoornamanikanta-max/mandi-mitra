"use client";

import { useEffect, useState } from "react";
import { PriceCard } from "@/components/PriceCard";
import { getTodayPrices, type PriceItem } from "@/lib/prices";

export default function PricesPage() {
  const [prices, setPrices] = useState<PriceItem[]>([]);
  const [latestDate, setLatestDate] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedMandi, setSelectedMandi] = useState<string | null>(null);
  const [showMandiList, setShowMandiList] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadPrices() {
      try {
        const result = await getTodayPrices();
        if (!cancelled) {
          setPrices(result.prices);
          setLatestDate(result.latestDate);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load prices. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadPrices();
    return () => {
      cancelled = true;
    };
  }, []);

  const mandis = Array.from(new Set(prices.map((item) => item.mandi)));

  const filteredPrices = prices.filter((item) => {
    const matchesSearch = item.crop
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesMandi = !selectedMandi || item.mandi === selectedMandi;
    return matchesSearch && matchesMandi;
  });

  return (
    <div className="flex flex-col">
      {/* Search bar */}
      <div className="flex items-center gap-2.5 rounded-full border-[1.5px] border-moss bg-cream px-4 py-2.5">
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
          placeholder="Search crop (Tomato, Chilli...)"
          aria-label="Search crop"
          className="w-full bg-transparent text-sm text-bistre placeholder:text-bistre/60 focus:outline-none"
        />
        <span className="shrink-0 text-sm font-bold text-moss">Find</span>
      </div>

      {/* Filter chips */}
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

        <button
          type="button"
          onClick={() => setShowMandiList((prev) => !prev)}
          aria-expanded={showMandiList}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            selectedMandi
              ? "border-moss bg-apple text-bistre"
              : "border-border bg-cream text-bistre"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-3.5 w-3.5 ${selectedMandi ? "text-bistre" : "text-brown"}`}
          >
            <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
            <path d="M2 7h20" />
          </svg>
          {selectedMandi ? selectedMandi.replace(" Mandi", "") : "Mandi"}
        </button>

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
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M16 2v4" />
            <path d="M8 2v4" />
            <path d="M3 10h18" />
          </svg>
          Date
        </span>
      </div>

      {/* Mandi selector list */}
      {showMandiList && mandis.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-2">
          {mandis.map((mandi) => {
            const isSelected = selectedMandi === mandi;
            return (
              <button
                key={mandi}
                type="button"
                onClick={() =>
                  setSelectedMandi((prev) => (prev === mandi ? null : mandi))
                }
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "border-moss bg-moss text-white"
                    : "border-border bg-cream text-bistre hover:bg-tile"
                }`}
              >
                {mandi.replace(" Mandi", "")}
              </button>
            );
          })}
        </div>
      )}

      {/* Heading */}
      <div className="mt-4">
        <h1 className="text-xl font-bold text-moss">Today&apos;s Prices</h1>
        <p className="text-xs font-semibold text-bistre/85">
          {latestDate ? `Updated ${latestDate}` : "Updated"}
        </p>
      </div>

      {/* Price cards list */}
      <div className="mt-3 flex flex-col gap-3">
        {isLoading ? (
          <p className="rounded-2xl border border-border bg-cream px-4 py-6 text-center text-sm font-medium text-bistre/80">
            Loading prices...
          </p>
        ) : error ? (
          <p
            role="alert"
            className="rounded-2xl border border-danger bg-cream px-4 py-6 text-center text-sm font-semibold text-danger"
          >
            {error}
          </p>
        ) : filteredPrices.length > 0 ? (
          filteredPrices.map((item) => <PriceCard key={item.id} item={item} />)
        ) : (
          <p className="rounded-2xl border border-border bg-cream px-4 py-6 text-center text-sm text-bistre/80">
            No crops found matching &ldquo;{search}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
