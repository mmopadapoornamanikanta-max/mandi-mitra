export interface PriceItem {
  id: string;
  crop: string;
  mandi: string;
  price: number;
  change: number;
}

export const PRICES: PriceItem[] = [
  {
    id: "1",
    crop: "Tomato",
    mandi: "Madanapalle Mandi",
    price: 2400,
    change: 180,
  },
  {
    id: "2",
    crop: "Chilli",
    mandi: "Guntur Mandi",
    price: 18500,
    change: 450,
  },
  {
    id: "3",
    crop: "Paddy",
    mandi: "Khammam Mandi",
    price: 2280,
    change: -60,
  },
  {
    id: "4",
    crop: "Cotton",
    mandi: "Adilabad Mandi",
    price: 7150,
    change: 120,
  },
  {
    id: "5",
    crop: "Onion",
    mandi: "Kurnool Mandi",
    price: 1850,
    change: -90,
  },
];
