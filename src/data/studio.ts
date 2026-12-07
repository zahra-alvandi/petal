import type { ColorOption, PackagingId, SingleFlower } from "../types";

export const MAX_FLOWERS = 15;

export const studioFlowers: {
  type: SingleFlower;
  name: string;
  price: number;
  color: string;
}[] = [
  { type: "rose", name: "Rose", price: 120000, color: "#D9A6A5" },
  { type: "tulip", name: "Tulip", price: 95000, color: "#E3B9AE" },
  { type: "daisy", name: "Daisy", price: 60000, color: "#FBF8F2" },
  { type: "sunflower", name: "Sunflower", price: 110000, color: "#EBD58A" },
  { type: "lily", name: "Lily", price: 130000, color: "#F3E6CC" },
];

export const palette: ColorOption[] = [
  { name: "Rose", hex: "#D9A6A5" },
  { name: "Blush", hex: "#EBC9C6" },
  { name: "Cream", hex: "#F3E6CC" },
  { name: "Peach", hex: "#E8B99B" },
  { name: "Lilac", hex: "#C9B6CF" },
  { name: "Butter", hex: "#EBD58A" },
  { name: "Ivory", hex: "#FBF8F2" },
];

export const wraps: ColorOption[] = [
  { name: "Ivory paper", hex: "#F8F5EF" },
  { name: "Blush paper", hex: "#EBC9C6" },
  { name: "Sage paper", hex: "#B9BDA5" },
  { name: "Kraft paper", hex: "#DCC8BC" },
];

export const packagings: {
  id: PackagingId;
  name: string;
  note: string;
  price: number;
}[] = [
  {
    id: "cone",
    name: "Paper cone",
    note: "Classic wrapped bouquet",
    price: 150000,
  },
  {
    id: "tied",
    name: "Hand-tied",
    note: "Ribbon and bare stems",
    price: 90000,
  },
  {
    id: "box",
    name: "Gift box",
    note: "Flowers in a keepsake box",
    price: 250000,
  },
];
