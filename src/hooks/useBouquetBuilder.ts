import { useMemo, useState } from "react";
import { MAX_FLOWERS, packagings, studioFlowers, wraps } from "../data/studio";
import { bouquetPrice } from "../lib/pricing";
import type { PackagingId, SingleFlower, Stem } from "../types";

type Counts = Record<SingleFlower, number>;
type Colors = Record<SingleFlower, string>;

const initialCounts: Counts = {
  rose: 3,
  tulip: 1,
  daisy: 2,
  sunflower: 0,
  lily: 0,
};
const initialColors = Object.fromEntries(
  studioFlowers.map((f) => [f.type, f.color]),
) as Colors;

export function useBouquetBuilder() {
  const [counts, setCounts] = useState<Counts>(initialCounts);
  const [colors, setColors] = useState<Colors>(initialColors);
  const [wrap, setWrap] = useState(wraps[0].hex);
  const [packaging, setPackaging] = useState<PackagingId>("cone");

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  // Interleave the flower types so colours mix naturally in the preview.
  const stems = useMemo<Stem[]>(() => {
    const left = { ...counts };
    const out: Stem[] = [];
    while (out.length < total) {
      for (const f of studioFlowers)
        if (left[f.type] > 0) {
          left[f.type]--;
          out.push({ type: f.type, color: colors[f.type] });
        }
    }
    return out;
  }, [counts, colors, total]);

  const change = (type: SingleFlower, delta: number) =>
    setCounts((c) => {
      const next = c[type] + delta;
      if (next < 0 || (delta > 0 && total >= MAX_FLOWERS)) return c;
      return { ...c, [type]: next };
    });

  const details = [
    studioFlowers
      .filter((f) => counts[f.type] > 0)
      .map((f) => `${counts[f.type]} ${f.name}`)
      .join(", "),
    packagings.find((p) => p.id === packaging)?.name,
    wraps.find((w) => w.hex === wrap)?.name,
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    counts,
    colors,
    wrap,
    packaging,
    total,
    stems,
    details,
    price: bouquetPrice(counts, packaging),
    change,
    setColor: (type: SingleFlower, hex: string) =>
      setColors((c) => ({ ...c, [type]: hex })),
    setWrap,
    setPackaging,
    reset: () => {
      setCounts(initialCounts);
      setColors(initialColors);
      setWrap(wraps[0].hex);
      setPackaging("cone");
    },
  };
}
