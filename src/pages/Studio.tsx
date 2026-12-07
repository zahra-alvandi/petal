import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, RotateCcw } from "lucide-react";
import {
  MAX_FLOWERS,
  packagings,
  palette,
  studioFlowers,
  wraps,
} from "../data/studio";
import { useBouquetBuilder } from "../hooks/useBouquetBuilder";
import { formatPrice } from "../lib/format";
import { useCart } from "../store/cart";
import BouquetArt from "../components/flowers/BouquetArt";
import FlowerHead from "../components/flowers/FlowerHead";
import PageTitle from "../components/ui/PageTitle";
import QuantityStepper from "../components/ui/QuantityStepper";
import Swatches from "../components/ui/Swatches";

const step = "mb-5 font-serif text-3xl font-normal";

export default function Studio() {
  const b = useBouquetBuilder();
  const addCustom = useCart((s) => s.addCustom);
  const [added, setAdded] = useState(false);

  const add = () => {
    if (b.total === 0) return;
    addCustom({
      name: "Custom bouquet",
      unitPrice: b.price,
      details: b.details,
      bouquet: { stems: b.stems, wrap: b.wrap, packaging: b.packaging },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <>
      <PageTitle
        kicker="Bouquet Studio"
        lede="Choose your flowers, colours and wrapping. The preview updates as you go, and we make it by hand."
      >
        Design your <em className="text-accent">bouquet</em>
      </PageTitle>

      <div className="grid gap-10 pb-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="self-start lg:sticky lg:top-28">
          <div className="rounded-t-full rounded-b-[28px] bg-linear-to-b from-arch1 to-arch2 px-6 pt-10">
            <BouquetArt
              stems={b.stems}
              wrap={b.wrap}
              packaging={b.packaging}
              className="mx-auto block h-auto w-full max-w-[420px]"
            />
          </div>
          <div className="mt-5 flex items-center justify-between gap-4">
            <p className="text-sm text-muted" role="status">
              {b.total} of {MAX_FLOWERS} flowers
            </p>
            <button
              type="button"
              onClick={b.reset}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted transition hover:text-fg"
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </div>

        <div>
          <section aria-labelledby="s1">
            <h2 id="s1" className={step}>
              1 · Flowers
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {studioFlowers.map((f) => (
                <li
                  key={f.type}
                  className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <svg
                      viewBox="-60 -80 120 120"
                      className="size-14 shrink-0"
                      aria-hidden="true"
                    >
                      <FlowerHead
                        type={f.type}
                        color={b.colors[f.type]}
                        y={20}
                        scale={0.85}
                      />
                    </svg>
                    <div>
                      <p className="font-serif text-2xl">{f.name}</p>
                      <p className="text-sm text-muted">
                        {formatPrice(f.price)} each
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                    <Swatches
                      options={palette}
                      value={b.colors[f.type]}
                      onChange={(hex) => b.setColor(f.type, hex)}
                      label={`${f.name} colour`}
                      size="size-6"
                    />
                    <QuantityStepper
                      value={b.counts[f.type]}
                      onChange={(v) => b.change(f.type, v - b.counts[f.type])}
                      min={0}
                      max={b.counts[f.type] + (MAX_FLOWERS - b.total)}
                      label={`${f.name} quantity`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="s2" className="mt-12">
            <h2 id="s2" className={step}>
              2 · Wrapping
            </h2>
            <p className="mb-3 text-sm text-muted">Paper colour</p>
            <Swatches
              options={wraps}
              value={b.wrap}
              onChange={b.setWrap}
              label="Wrapping paper colour"
              size="size-9"
            />
            <p className="mt-7 mb-3 text-sm text-muted">Packaging</p>
            <div
              role="group"
              aria-label="Packaging"
              className="grid gap-3 sm:grid-cols-3"
            >
              {packagings.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={b.packaging === p.id}
                  onClick={() => b.setPackaging(p.id)}
                  className={`cursor-pointer rounded-2xl border p-4 text-left transition ${b.packaging === p.id ? "border-fg bg-rose/20" : "border-line hover:bg-rose/10"}`}
                >
                  <span className="block font-serif text-xl">{p.name}</span>
                  <span className="block text-sm text-muted">{p.note}</span>
                  <span className="mt-2 block text-sm">
                    {formatPrice(p.price)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="s3"
            className="mt-12 rounded-[28px] bg-[color-mix(in_srgb,var(--color-sage)_30%,var(--bg))] p-6 md:p-8"
          >
            <h2 id="s3" className="sr-only">
              Summary
            </h2>
            <p className="text-sm text-muted">
              {b.details || "No flowers yet"}
            </p>
            <p className="mt-2 font-serif text-4xl" aria-live="polite">
              {formatPrice(b.price)}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={add}
                disabled={b.total === 0}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-fg px-8 py-4 text-[15px] font-medium text-bg transition hover:-translate-y-0.5 disabled:cursor-default disabled:opacity-40 disabled:hover:translate-y-0"
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to bag
                  </>
                ) : (
                  "Add bouquet to bag"
                )}
              </button>
              {added && (
                <Link to="/cart" className="text-sm underline">
                  View bag
                </Link>
              )}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
