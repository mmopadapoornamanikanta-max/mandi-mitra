export interface Listing {
  id: string;
  crop: string;
  quantity: number;
  unit: "quintal" | "kg";
  price: number;
  village: string;
  farmer: string;
  postedAt: string;
}

const STORAGE_KEY = "mandi_mitra_listings";

const SEED_LISTINGS: Listing[] = [
  {
    id: "1",
    crop: "Tomato",
    quantity: 50,
    unit: "quintal",
    price: 2300,
    village: "Kothavalasa",
    farmer: "Ramu",
    postedAt: "Posted 2 hours ago",
  },
  {
    id: "2",
    crop: "Chilli",
    quantity: 20,
    unit: "quintal",
    price: 17800,
    village: "Vizianagaram",
    farmer: "Lakshmi",
    postedAt: "Posted 2 hours ago",
  },
  {
    id: "3",
    crop: "Paddy",
    quantity: 100,
    unit: "quintal",
    price: 2250,
    village: "Srikakulam",
    farmer: "Appala Naidu",
    postedAt: "Posted 2 hours ago",
  },
];

/**
 * Reads crop listings from localStorage, seeding initial listings on first run.
 */
export function getListings(): Listing[] {
  if (typeof window === "undefined") {
    return SEED_LISTINGS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_LISTINGS));
      return SEED_LISTINGS;
    }
    const parsed = JSON.parse(raw) as Listing[];
    return Array.isArray(parsed) ? parsed : SEED_LISTINGS;
  } catch {
    return SEED_LISTINGS;
  }
}

/**
 * Prepends a new crop listing and saves the updated list to localStorage.
 */
export function addListing(listing: Listing): Listing[] {
  const current = getListings();
  const updated = [listing, ...current];

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors (e.g. private browsing quota)
    }
  }

  return updated;
}
