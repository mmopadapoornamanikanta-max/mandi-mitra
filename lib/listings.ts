import { supabase } from "@/lib/supabase";

export interface Listing {
  id: string;
  crop: string;
  quantity: number;
  unit: "quintal" | "kg";
  price: number;
  village: string;
  farmer: string;
  phone?: string | null;
  photoUrl?: string | null;
  postedAt: string;
}

export interface NewListing {
  crop: string;
  quantity: number;
  unit: "quintal" | "kg";
  price: number;
  village: string;
  farmer: string;
  phone: string;
  photoUrl?: string | null;
}

interface ListingRow {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  price: number;
  village: string;
  farmer: string;
  created_at: string;
  user_id?: string | null;
  phone?: string | null;
  photo_url?: string | null;
}

/**
 * Uploads a crop photo to the public "crop-photos" Supabase Storage bucket
 * and returns its public URL.
 */
export async function uploadCropPhoto(
  file: File,
  userId: string
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${userId}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage
    .from("crop-photos")
    .upload(path, file);

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from("crop-photos").getPublicUrl(path);
  return data.publicUrl;
}

/**
 * Fetches all crop listings from Supabase ordered newest first.
 * Selects phone numbers only when the user has an active session.
 */
export async function getListings(): Promise<Listing[]> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const { data, error } = session
    ? await supabase
        .from("listings")
        .select(
          "id, crop, quantity, unit, price, village, phone, farmer, photo_url, created_at, user_id"
        )
        .order("created_at", { ascending: false })
    : await supabase
        .from("listings")
        .select(
          "id, crop, quantity, unit, price, village, farmer, photo_url, created_at, user_id"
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
    farmer: row.farmer,
    phone: session && row.phone ? row.phone : null,
    photoUrl: row.photo_url ?? null,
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
    photo_url: listing.photoUrl ?? null,
  });

  if (error) {
    throw new Error(error.message);
  }
}
