import { packagings, studioFlowers } from "../data/studio";
import type { SingleFlower } from "../types";

export function bouquetPrice(
  counts: Record<SingleFlower, number>,
  packagingId: string,
) {
  const flowers = studioFlowers.reduce(
    (sum, f) => sum + f.price * counts[f.type],
    0,
  );
  return flowers + (packagings.find((p) => p.id === packagingId)?.price ?? 0);
}
