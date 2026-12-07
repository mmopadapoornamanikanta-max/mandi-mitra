export interface Listing {
  id: string;
  crop: string;
  quantity: number;
  unit: "quintal" | "kg";
  price: number;
  village: string;
  farmer: string;
  phone: string;
  postedAt: string;
}

const STORAGE_KEY = "mandi_mitra_listings";

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

function createSeedListings(): Listing[] {
  const twoHoursAgo = new Date(Date.now() - TWO_HOURS_MS).toISOString();
  return [
    {
      id: "1",
      crop: "Tomato",
      quantity: 50,
      unit: "quintal",
      price: 2300,
      village: "Kothavalasa",
      farmer: "Ramu",
      phone: "9876500001",
      postedAt: twoHoursAgo,
    },
    {
      id: "2",
      crop: "Chilli",
      quantity: 20,
      unit: "quintal",
      price: 17800,
      village: "Vizianagaram",
      farmer: "Lakshmi",
      phone: "9876500002",
      postedAt: twoHoursAgo,
    },
    {
      id: "3",
      crop: "Paddy",
      quantity: 100,
      unit: "quintal",
      price: 2250,
      village: "Srikakulam",
      farmer: "Appala Naidu",
      phone: "9876500003",
      postedAt: twoHoursAgo,
    },
  ];
}

function normalizeListing(item: Partial<Listing>, index: number): Listing {
  return {
    id: typeof item.id === "string" ? item.id : String(index + 1),
    crop: typeof item.crop === "string" ? item.crop : "Tomato",
    quantity: typeof item.quantity === "number" ? item.quantity : 0,
    unit: item.unit === "kg" ? "kg" : "quintal",
    price: typeof item.price === "number" ? item.price : 0,
    village: typeof item.village === "string" ? item.village : "",
    farmer: typeof item.farmer === "string" ? item.farmer : "Farmer",
    phone: typeof item.phone === "string" && item.phone.trim() ? item.phone : "9876500000",
    postedAt:
      typeof item.postedAt === "string"
        ? item.postedAt
        : new Date().toISOString(),
  };
}

const SEED_LISTINGS = createSeedListings();
let cachedRaw: string | null = null;
let cachedListings: Listing[] = SEED_LISTINGS;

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
      cachedRaw = null;
      cachedListings = SEED_LISTINGS;
      return SEED_LISTINGS;
    }
    if (raw === cachedRaw) {
      return cachedListings;
    }
    const parsed = JSON.parse(raw) as Partial<Listing>[];
    if (!Array.isArray(parsed)) {
      return SEED_LISTINGS;
    }
    cachedRaw = raw;
    cachedListings = parsed.map((item, idx) => normalizeListing(item, idx));
    return cachedListings;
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
