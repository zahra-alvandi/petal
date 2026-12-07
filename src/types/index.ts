export type FlowerType =
  | "rose"
  | "tulip"
  | "daisy"
  | "sunflower"
  | "lily"
  | "bouquet";
export type SingleFlower = Exclude<FlowerType, "bouquet">;
export type Tone = "rose" | "beige" | "sage";
export type PackagingId = "cone" | "tied" | "box";

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Price in Toman */
  price: number;
  category: string;
  flower: FlowerType;
  color: string;
  tone: Tone;
  description: string;
  featured?: boolean;
  colors?: ColorOption[];
  image?: string;
  gallery?: string[];
}

export interface Collection {
  slug: string;
  name: string;
  count: number;
  flower: FlowerType;
  color: string;
  tone: Tone;
  image?: string;
}

export interface Stem {
  type: SingleFlower;
  color: string;
}

export interface BouquetConfig {
  stems: Stem[];
  wrap: string;
  packaging: PackagingId;
}

export interface CartLine {
  id: string;
  name: string;
  unitPrice: number;
  qty: number;
  details?: string;
  product?: Pick<Product, "slug" | "flower" | "color" | "tone" | "image">;
  bouquet?: BouquetConfig;
}
