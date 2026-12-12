import { supabase } from "@/lib/supabase";

export interface PriceItem {
  id: string;
  crop: string;
  mandi: string;
  price: number;
  change: number;
}

export interface TodayPricesResult {
  prices: PriceItem[];
  latestDate: string | null;
}

interface MandiPriceRow {
  id: string;
  crop: string;
  mandi: string;
  price: number;
  price_date: string;
  created_at: string;
}

/**
 * Fetches mandi price rows from Supabase, computes today's price and change vs yesterday
 * for each crop + mandi pair, and returns the latest price_date.
 */
export async function getTodayPrices(): Promise<TodayPricesResult> {
  const { data, error } = await supabase
    .from("mandi_prices")
    .select("id, crop, mandi, price, price_date, created_at")
    .order("price_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const rows = (data as MandiPriceRow[] | null) ?? [];
  const grouped = new Map<string, MandiPriceRow[]>();

  let latestDate: string | null = null;

  for (const row of rows) {
    if (!latestDate || row.price_date > latestDate) {
      latestDate = row.price_date;
    }
    const key = `${row.crop}__${row.mandi}`;
    const existing = grouped.get(key);
    if (existing) {
      existing.push(row);
    } else {
      grouped.set(key, [row]);
    }
  }

  const prices: PriceItem[] = [];
  for (const group of grouped.values()) {
    const todayRow = group[0];
    const yesterdayRow = group[1];
    const todayPrice = Number(todayRow.price);
    const yesterdayPrice = yesterdayRow ? Number(yesterdayRow.price) : todayPrice;

    prices.push({
      id: todayRow.id,
      crop: todayRow.crop,
      mandi: todayRow.mandi,
      price: todayPrice,
      change: todayPrice - yesterdayPrice,
    });
  }

  return { prices, latestDate };
}
