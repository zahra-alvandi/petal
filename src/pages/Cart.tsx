import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { cartCount, cartTotal, useCart } from "../store/cart";
import { formatPrice } from "../lib/format";
import { toneBg } from "../lib/tone";
import BouquetArt from "../components/flowers/BouquetArt";
import FlowerArt from "../components/flowers/FlowerArt";
import EmptyState from "../components/ui/EmptyState";
import PageTitle from "../components/ui/PageTitle";
import QuantityStepper from "../components/ui/QuantityStepper";

export default function Cart() {
  const { lines, setQty, remove } = useCart();

  if (lines.length === 0)
    return (
      <>
        <PageTitle kicker="Bag">
          Your <em className="text-accent">bag</em>
        </PageTitle>
        <EmptyState
          title="Your bag is empty"
          text="Find something you love, or design your own bouquet."
          to="/shop"
          label="Start shopping"
        />
      </>
    );

  return (
    <>
      <PageTitle kicker="Bag">
        Your <em className="text-accent">bag</em>
      </PageTitle>
      <div className="grid gap-12 pb-24 lg:grid-cols-[1.6fr_1fr]">
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((l) => (
            <li
              key={l.id}
              className="grid grid-cols-[88px_1fr] gap-5 py-6 sm:grid-cols-[110px_1fr_auto]"
            >
              <div
                className={`flex aspect-[4/5] flex-col items-center overflow-hidden rounded-2xl ${l.product ? toneBg[l.product.tone] : "bg-linear-to-b from-arch1 to-arch2"}`}
              >
                {l.product?.image && (
                  <img
                    src={l.product.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
                {l.product && !l.product.image && (
                  <FlowerArt
                    type={l.product.flower}
                    color={l.product.color}
                    className="mt-auto block h-auto w-[84%]"
                  />
                )}
                {l.bouquet && (
                  <BouquetArt
                    stems={l.bouquet.stems}
                    wrap={l.bouquet.wrap}
                    packaging={l.bouquet.packaging}
                    className="mt-auto block h-auto w-full"
                  />
                )}
              </div>
              <div>
                <h2 className="font-serif text-2xl font-normal">
                  {l.product ? (
                    <Link to={`/product/${l.product.slug}`}>{l.name}</Link>
                  ) : (
                    l.name
                  )}
                </h2>
                {l.details && (
                  <p className="mt-1 text-sm text-muted">{l.details}</p>
                )}
                <p className="mt-1 text-sm text-muted">
                  {formatPrice(l.unitPrice)}
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <QuantityStepper
                    value={l.qty}
                    onChange={(v) => setQty(l.id, v)}
                    min={1}
                    max={99}
                    label={`${l.name} quantity`}
                  />
                  <button
                    type="button"
                    onClick={() => remove(l.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted transition hover:text-fg"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
              <p className="col-span-2 text-right sm:col-span-1">
                {formatPrice(l.unitPrice * l.qty)}
              </p>
            </li>
          ))}
        </ul>

        <aside
          aria-labelledby="sum"
          className="self-start rounded-[28px] bg-[color-mix(in_srgb,var(--color-sage)_30%,var(--bg))] p-7 lg:sticky lg:top-28"
        >
          <h2 id="sum" className="font-serif text-3xl font-normal">
            Summary
          </h2>
          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Items</dt>
              <dd>{cartCount(lines)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd>Calculated later</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-4 text-lg">
              <dt>Total</dt>
              <dd>{formatPrice(cartTotal(lines))}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled
            className="mt-7 w-full cursor-default rounded-full bg-fg px-8 py-4 text-[15px] font-medium text-bg opacity-50"
          >
            Checkout coming soon
          </button>
          <p className="mt-3 text-center text-xs text-muted">
            Payment is not connected yet.
          </p>
        </aside>
      </div>
    </>
  );
}
