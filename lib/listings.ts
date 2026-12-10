import { supabase } from "@/lib/supabase";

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

export type NewListing = Omit<Listing, "id" | "postedAt">;

interface ListingRow {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  price: number;
  village: string;
  phone: string;
  farmer: string;
  created_at: string;
}

/**
 * Fetches all crop listings from Supabase ordered newest first.
 */
export async function getListings(): Promise<Listing[]> {
  const { data, error } = await supabase
    .from("listings")
    .select(
      "id, crop, quantity, unit, price, village, phone, farmer, created_at"
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data as ListingRow[] | null) ?? []).map((row) => ({
    id: row.id,
    crop: row.crop,
    quantity: Number(row.quantity),
    unit: row.unit === "kg" ? "kg" : "quintal",
    price: Number(row.price),
    village: row.village,
    phone: row.phone,
    farmer: row.farmer,
    postedAt: row.created_at,
  }));
}

/**
 * Inserts a new crop listing row into Supabase.
 */
export async function addListing(listing: NewListing): Promise<void> {
  const { error } = await supabase.from("listings").insert({
    crop: listing.crop,
    quantity: listing.quantity,
    unit: listing.unit,
    price: listing.price,
    village: listing.village,
    phone: listing.phone,
    farmer: listing.farmer,
  });

  if (error) {
    throw new Error(error.message);
  }
}
