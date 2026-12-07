import { products } from "../data/products";
import { useWishlist } from "../store/wishlist";
import ProductCard from "../components/product/ProductCard";
import EmptyState from "../components/ui/EmptyState";
import PageTitle from "../components/ui/PageTitle";

export default function Wishlist() {
  const slugs = useWishlist((s) => s.slugs);
  const saved = products.filter((p) => slugs.includes(p.slug));

  return (
    <>
      <PageTitle kicker="Wishlist">
        Saved <em className="text-accent">for later</em>
      </PageTitle>
      {saved.length === 0 ? (
        <EmptyState
          title="Nothing saved yet"
          text="Tap the heart on any flower to keep it here."
          to="/shop"
          label="Browse flowers"
        />
      ) : (
        <div className="grid grid-cols-2 gap-5 pb-24 md:grid-cols-3 lg:grid-cols-4">
          {saved.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
