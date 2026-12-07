import { Link } from "react-router-dom";
import { toneBg } from "../../lib/tone";
import type { Collection } from "../../types";
import ProductImage from "./ProductImage";

export default function CollectionTile({
  collection,
}: {
  collection: Collection;
}) {
  return (
    <Link to={`/shop?category=${collection.slug}`} className="group block">
      <div
        className={`flex aspect-[3/4] flex-col items-center overflow-hidden rounded-t-full rounded-b-[20px] transition duration-500 group-hover:-translate-y-1.5 ${toneBg[collection.tone]}`}
      >
        <ProductImage
          image={collection.image}
          alt={collection.name}
          flower={collection.flower}
          color={collection.color}
        />
      </div>
      <h3 className="mt-4 flex items-baseline justify-between font-serif text-2xl font-normal">
        {collection.name}
        <span className="font-sans text-[13px] text-muted">
          {collection.count} pieces
        </span>
      </h3>
    </Link>
  );
}
