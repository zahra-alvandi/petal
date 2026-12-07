import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { formatPrice } from "../../lib/format";
import { toneBg } from "../../lib/tone";
import { useWishlist } from "../../store/wishlist";
import type { Product } from "../../types";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const liked = useWishlist((s) => s.slugs.includes(product.slug));
  const toggle = useWishlist((s) => s.toggle);
  const to = `/product/${product.slug}`;

  return (
    <article className="group">
      <div className="relative">
        <Link
          to={to}
          aria-label={product.name}
          className={`flex aspect-[4/5] flex-col items-center overflow-hidden rounded-[22px] transition duration-500 group-hover:-translate-y-1 ${toneBg[product.tone]}`}
        >
          <ProductImage
            image={product.image}
            alt={product.name}
            flower={product.flower}
            color={product.color}
          />
        </Link>
        <button
          type="button"
          aria-pressed={liked}
          aria-label={`${liked ? "Remove" : "Add"} ${product.name} ${liked ? "from" : "to"} wishlist`}
          onClick={() => toggle(product.slug)}
          className="absolute top-3 right-3 grid size-[38px] cursor-pointer place-items-center rounded-full bg-glass backdrop-blur-md"
        >
          <Heart
            size={18}
            strokeWidth={1.5}
            className={liked ? "fill-rose stroke-rose" : ""}
          />
        </button>
      </div>
      <h3 className="mt-4 font-serif text-2xl font-normal">
        <Link to={to}>{product.name}</Link>
      </h3>
      <p className="text-sm text-muted">{formatPrice(product.price)}</p>
    </article>
  );
}
