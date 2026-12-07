import type { PackagingId, Stem } from "../../types";
import { mix } from "../../lib/color";
import FlowerHead from "./FlowerHead";

// Head positions (relative to the bouquet centre), filled in this order.
const SLOTS: [number, number][] = [
  [0, 0],
  [-40, -10],
  [40, -10],
  [0, -48],
  [-30, 34],
  [30, 34],
  [-72, 18],
  [72, 18],
  [-62, -40],
  [62, -40],
  [-32, -76],
  [32, -76],
  [0, -96],
  [-90, -18],
  [90, -18],
];
const CX = 200,
  CY = 160;
const RIBBON = "#D9A6A5";
const GATHER: Record<PackagingId, [number, number]> = {
  cone: [200, 340],
  tied: [200, 410],
  box: [200, 305],
};

interface Props {
  stems: Stem[];
  wrap: string;
  packaging: PackagingId;
  className?: string;
}

/** Live SVG bouquet. Every flower is a <FlowerHead /> placed from the stems list. */
export default function BouquetArt({
  stems,
  wrap,
  packaging,
  className,
}: Props) {
  const placed = stems
    .slice(0, SLOTS.length)
    .map((s, i) => ({ ...s, x: CX + SLOTS[i][0], y: CY + SLOTS[i][1] }));
  const [gx, gy] = GATHER[packaging];
  const drawOrder = [...placed].sort((a, b) => a.y - b.y);

  return (
    <svg
      viewBox="0 0 400 440"
      className={className}
      role="img"
      aria-label={`Bouquet preview with ${stems.length} flowers`}
    >
      <g fill="none" stroke="#8C9275" strokeWidth={3} strokeLinecap="round">
        {placed.map((s, i) => (
          <path
            key={i}
            d={`M${s.x} ${s.y} Q${s.x} ${(s.y + gy) / 2} ${gx} ${gy}`}
          />
        ))}
      </g>
      {drawOrder.map((s, i) => (
        <FlowerHead
          key={`${s.type}-${s.x}-${s.y}-${i}`}
          type={s.type}
          color={s.color}
          x={s.x}
          y={s.y}
          scale={0.78}
        />
      ))}

      {stems.length === 0 && (
        <text
          x={200}
          y={170}
          textAnchor="middle"
          fontSize={16}
          fill="currentColor"
          opacity={0.6}
        >
          Add flowers to begin
        </text>
      )}

      {packaging === "cone" && (
        <>
          <path d="M105 255L200 305L295 255L228 425L172 425z" fill={wrap} />
          <path
            d="M105 255L200 305L295 255L295 263L200 313L105 263z"
            fill={mix(wrap, -0.12)}
          />
          <rect x={176} y={352} width={48} height={10} rx={5} fill={RIBBON} />
        </>
      )}
      {packaging === "tied" && (
        <>
          <path
            d="M196 352L184 400M204 352L216 400"
            stroke={RIBBON}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M200 346C178 326 166 346 190 352zM200 346C222 326 234 346 210 352z"
            fill={RIBBON}
          />
          <circle cx={200} cy={348} r={6} fill={mix(RIBBON, -0.1)} />
        </>
      )}
      {packaging === "box" && (
        <>
          <rect x={110} y={305} width={180} height={110} rx={6} fill={wrap} />
          <rect
            x={102}
            y={295}
            width={196}
            height={26}
            rx={6}
            fill={mix(wrap, -0.1)}
          />
          <rect x={192} y={295} width={16} height={120} fill={RIBBON} />
        </>
      )}
    </svg>
  );
}
