import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../data/products";
import ProductCard from "../components/product/ProductCard";
import PageTitle from "../components/ui/PageTitle";
import Reveal from "../components/ui/Reveal";
import type { Product } from "../types";

const sorts: Record<
  string,
  { label: string; fn: (a: Product, b: Product) => number }
> = {
  featured: { label: "Featured", fn: () => 0 },
  low: { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  high: { label: "Price: high to low", fn: (a, b) => b.price - a.price },
  name: { label: "Name", fn: (a, b) => a.name.localeCompare(b.name) },
};
type SortKey = string;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "all";
  const [sort, setSort] = useState<SortKey>("featured");

  const list = useMemo(() => {
    const filtered =
      category === "all"
        ? products
        : products.filter((p) => p.category === category);
    return [...filtered].sort(sorts[sort].fn);
  }, [category, sort]);

  return (
    <>
      <PageTitle
        kicker="Shop"
        lede="Every piece is shaped by hand from chenille stems."
      >
        All <em className="text-accent">flowers</em>
      </PageTitle>

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div
          role="group"
          aria-label="Category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={category === c.slug}
              onClick={() =>
                c.slug === "all"
                  ? setParams({})
                  : setParams({ category: c.slug })
              }
              className={`cursor-pointer rounded-full px-4 py-2 text-sm transition ${category === c.slug ? "bg-fg text-bg" : "hover:bg-rose/25"}`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm text-muted">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="cursor-pointer rounded-full border border-line bg-transparent px-4 py-2 text-fg"
          >
            {Object.keys(sorts).map((k) => (
              <option key={k} value={k} className="text-ink">
                {sorts[k].label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mb-6 text-sm text-muted" role="status">
        {list.length} {list.length === 1 ? "piece" : "pieces"}
      </p>
      <div className="grid grid-cols-2 gap-5 pb-24 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 0.06}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
