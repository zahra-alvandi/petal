import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Heart } from "lucide-react";
import { products } from "../data/products";
import { formatPrice } from "../lib/format";
import { toneBg } from "../lib/tone";
import { useCart } from "../store/cart";
import { useWishlist } from "../store/wishlist";
import type { Tone } from "../types";
import FlowerArt from "../components/flowers/FlowerArt";
import ProductCard from "../components/product/ProductCard";
import QuantityStepper from "../components/ui/QuantityStepper";
import Swatches from "../components/ui/Swatches";
import EmptyState from "../components/ui/EmptyState";

const viewTones: Tone[] = ["rose", "beige", "sage"];

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const addProduct = useCart((s) => s.addProduct);
  const liked = useWishlist((s) =>
    product ? s.slugs.includes(product.slug) : false,
  );
  const toggle = useWishlist((s) => s.toggle);
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);
  const [hex, setHex] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  if (!product)
    return (
      <EmptyState
        title="Not found"
        text="We could not find that piece."
        to="/shop"
        label="Back to shop"
      />
    );

  const options = product.colors ?? [];
  const color = hex ?? product.color;
  const chosen = options.find((o) => o.hex === color);
  const views = product.gallery?.length ? product.gallery : [null, null, null];
  const related = [
    ...products.filter(
      (p) => p.category === product.category && p.slug !== product.slug,
    ),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  const add = () => {
    addProduct(product, qty, chosen);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="pt-8 text-sm text-muted">
        <Link to="/shop" className="hover:text-fg">
          Shop
        </Link>{" "}
        / <span className="text-fg">{product.name}</span>
      </nav>

      <div className="grid gap-10 py-8 md:grid-cols-2 md:gap-16 md:py-12">
        <div>
          <div
            className={`flex aspect-[4/5] flex-col items-center overflow-hidden rounded-[28px] ${toneBg[viewTones[view]]}`}
          >
            {views[view] ? (
              <img
                src={views[view]!}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <FlowerArt
                type={product.flower}
                color={color}
                className="mt-auto block h-auto w-[80%]"
              />
            )}
          </div>
          <div className="mt-4 flex gap-3" role="group" aria-label="Gallery">
            {views.map((src, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View ${i + 1}`}
                aria-pressed={view === i}
                onClick={() => setView(i)}
                className={`flex size-20 cursor-pointer flex-col items-center overflow-hidden rounded-2xl outline-offset-2 transition ${toneBg[viewTones[i]]} ${view === i ? "outline-2 outline-fg" : "outline outline-line"}`}
              >
                {src ? (
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <FlowerArt
                    type={product.flower}
                    color={color}
                    className="mt-auto block h-auto w-[78%]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="md:pt-6">
          <h1 className="font-serif text-[clamp(2.6rem,5vw,4rem)] leading-none font-normal">
            {product.name}
          </h1>
          <p className="mt-4 text-xl">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-[46ch] text-muted">{product.description}</p>

          {options.length > 0 && (
            <div className="mt-8">
              <p className="mb-3 text-sm">
                Colour:{" "}
                <span className="text-muted">{chosen?.name ?? "Classic"}</span>
              </p>
              <Swatches
                options={options}
                value={color}
                onChange={setHex}
                label="Colour"
                size="size-8"
              />
            </div>
          )}

          <div className="mt-8 flex items-center gap-4">
            <QuantityStepper
              value={qty}
              onChange={setQty}
              min={1}
              max={20}
              label="quantity"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={add}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-fg px-8 py-4 text-[15px] font-medium text-bg transition hover:-translate-y-0.5"
            >
              {added ? (
                <>
                  <Check size={16} /> Added to bag
                </>
              ) : (
                "Add to bag"
              )}
            </button>
            <button
              type="button"
              aria-pressed={liked}
              onClick={() => toggle(product.slug)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-6 py-4 text-[15px] transition hover:bg-rose/25"
            >
              <Heart
                size={16}
                className={liked ? "fill-rose stroke-rose" : ""}
              />{" "}
              {liked ? "Saved" : "Save"}
            </button>
          </div>
          <p role="status" className="mt-3 min-h-6 text-sm text-accent">
            {added && (
              <>
                Added.{" "}
                <Link to="/cart" className="underline">
                  View bag
                </Link>
              </>
            )}
          </p>

          <ul className="mt-6 grid gap-2 border-t border-line pt-6 text-sm text-muted">
            <li>Handmade from chenille stems</li>
            <li>Never wilts, no watering needed</li>
            <li>Gift-ready wrapping</li>
          </ul>
        </div>
      </div>

      <section aria-labelledby="related" className="pt-10 pb-24">
        <h2 id="related" className="mb-8 font-serif text-4xl font-normal">
          You may also <em className="text-accent">like</em>
        </h2>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
