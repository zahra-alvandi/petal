import type { ColorOption, Product } from "../types";

const pinks: ColorOption[] = [
  { name: "Rose", hex: "#D9A6A5" },
  { name: "Cream", hex: "#F3E6CC" },
  { name: "Peach", hex: "#E8B99B" },
];
const warm: ColorOption[] = [
  { name: "Blush", hex: "#E3B9AE" },
  { name: "Lilac", hex: "#C9B6CF" },
  { name: "Butter", hex: "#EBD58A" },
];

// To use real photos: drop files in /public/images/products and set `image` / `gallery`.
export const products: Product[] = [
  {
    slug: "rose-bouquet",
    name: "Rosé Bouquet",
    image: "/images/products/rose-bouquet1.jpg",
    gallery: [
      "/images/products/single-rose.jpg",
      "/images/products/rose-bouquet-2.jpg",
      "/images/products/rose-bouquet-3.jpg",
    ],
    price: 1450000,
    category: "roses",
    flower: "bouquet",
    color: "#D9A6A5",
    tone: "rose",
    featured: true,
    colors: pinks,
    description:
      "A generous hand-tied bouquet of soft roses, daisies and tulips, wrapped in ivory paper. Every petal is shaped by hand.",
  },
  {
    slug: "single-rose",
    name: "Single Rose",
    image: "/images/products/single-rose.jpg",
    price: 140000,
    category: "roses",
    flower: "rose",
    color: "#D9A6A5",
    tone: "rose",
    colors: pinks,
    description:
      "One full, layered rose on a long stem. Small enough for a desk, lovely enough for a gift.",
  },
  {
    slug: "rose-trio",
    name: "Trio of Roses",
    price: 380000,
    category: "roses",
    flower: "rose",
    color: "#E8B99B",
    tone: "beige",
    colors: pinks,
    description:
      "Three roses tied with a ribbon. A quiet, simple way to say thank you.",
    image: "images/products/rose-trio.jpg",
  },
  {
    slug: "single-tulip",
    name: "Single Tulip",
    price: 180000,
    category: "tulips",
    flower: "tulip",
    color: "#E3B9AE",
    tone: "beige",
    featured: true,
    colors: warm,
    description:
      "A graceful tulip with a softly curved stem, made to stand in any vase for years.",
    image: "images/products/single-tulip1.jpg",
    gallery: [
      "/images/products/single-tulip1.jpg",
      "/images/products/single-tulip-2.jpg",
      "/images/products/single-tulip-3.jpg",
    ],
  },
  {
    slug: "tulip-bunch",
    name: "Tulip Bunch",
    price: 720000,
    category: "tulips",
    flower: "tulip",
    color: "#C9B6CF",
    tone: "sage",
    colors: warm,
    description:
      "Seven tulips tied together, bright in spring and just as bright all year.",
    image: "images/products/tulip-bunch.jpg",
  },
  {
    slug: "daisy-posy",
    name: "Daisy Posy",
    price: 690000,
    category: "daisies",
    flower: "daisy",
    color: "#FBF8F2",
    tone: "sage",
    featured: true,
    description:
      "A fresh little posy of daisies with golden centres. Light, cheerful and easy to place anywhere.",
    image: "images/products/daisy-posy.jpg",
  },
  {
    slug: "single-daisy",
    name: "Single Daisy",
    price: 90000,
    category: "daisies",
    flower: "daisy",
    color: "#FBF8F2",
    tone: "rose",
    description:
      "One daisy, small and sweet. Tuck it into a book, a card or a gift box.",
    image: "/images/products/single-daisy.jpg",
  },
  {
    slug: "autumn-bouquet",
    name: "Autumn Bouquet",
    price: 1890000,
    category: "seasonal",
    flower: "bouquet",
    color: "#DCB69A",
    tone: "beige",
    featured: true,
    description:
      "Warm peach and amber tones in a full seasonal bouquet, finished with kraft-coloured wrapping.",
    image: "images/products/autumn-bouquet.jpg",
  },
  {
    slug: "spring-bouquet",
    name: "Spring Bouquet",
    price: 1650000,
    category: "seasonal",
    flower: "bouquet",
    color: "#C9B6CF",
    tone: "sage",
    description:
      "Lilac and cream blooms for the first warm days. Light, soft and made to be given.",
    image: "images/products/spring-bouquet.jpg",
  },
  {
    slug: "sunflower-stem",
    name: "Sunflower Stem",
    price: 160000,
    category: "seasonal",
    flower: "sunflower",
    color: "#EBD58A",
    tone: "beige",
    description:
      "A sunny sunflower with a deep, textured centre. It brightens a room all year long.",
    image: 'images/products/sunflower-stem.jpg',
  },
  {
    slug: "lily-stem",
    name: "Lily Stem",
    price: 175000,
    category: "seasonal",
    flower: "lily",
    color: "#F3E6CC",
    tone: "rose",
    description:
      "An elegant lily with six pointed petals and delicate stamens.",
    image: "images/products/lily-stem.jpg",
  },
];

export const categories = [
  { slug: "all", name: "All" },
  { slug: "roses", name: "Roses" },
  { slug: "tulips", name: "Tulips" },
  { slug: "daisies", name: "Daisies" },
  { slug: "seasonal", name: "Seasonal" },
];
