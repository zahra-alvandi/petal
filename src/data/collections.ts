import type { Collection } from "../types";
import { products } from "./products";

const n = (slug: string) => products.filter((p) => p.category === slug).length;

export const collections: Collection[] = [
  {
    slug: "roses",
    name: "Roses",
    count: n("roses"),
    flower: "rose",
    color: "#D9A6A5",
    tone: "rose",
    image: 'images/collections/rose-bouquet.jpg'
  },
  {
    slug: "tulips",
    name: "Tulips",
    count: n("tulips"),
    flower: "tulip",
    color: "#E3B9AE",
    tone: "beige",
    image: 'images/collections/tulips.jpg'
  },
  {
    slug: "daisies",
    name: "Daisies",
    count: n("daisies"),
    flower: "daisy",
    color: "#FBF8F2",
    tone: "sage",
    image: 'images/collections/daisies.jpg'
  },
  {
    slug: "seasonal",
    name: "Seasonal Bouquets",
    count: n("seasonal"),
    flower: "bouquet",
    color: "#DCB69A",
    tone: "beige",
    image: 'images/collections/seasonal-bouquets.jpg'
  },
];

export const swatches = [
  { name: "Rose", color: "#D9A6A5" },
  { name: "Cream", color: "#F0E2C6" },
  { name: "Peach", color: "#E8B99B" },
  { name: "Lilac", color: "#C9B6CF" },
];
