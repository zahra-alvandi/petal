import type { SingleFlower } from "../../types";
import { mix } from "../../lib/color";

interface RingProps {
  n: number;
  rx: number;
  ry: number;
  off: number;
  fill: string;
  rot?: number;
}

function Ring({ n, rx, ry, off, fill, rot = 0 }: RingProps) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <ellipse
          key={i}
          cy={-off}
          rx={rx}
          ry={ry}
          fill={fill}
          transform={`rotate(${rot + (i * 360) / n})`}
        />
      ))}
    </>
  );
}

const lilyPetal = "M0 0C-16-14-14-42 0-62C14-42 16-14 0 0z";

interface Props {
  type: SingleFlower;
  color: string;
  x?: number;
  y?: number;
  scale?: number;
}

/** One reusable flower head, drawn in SVG. Used by illustrations and the Bouquet Studio. */
export default function FlowerHead({
  type,
  color,
  x = 0,
  y = 0,
  scale = 1,
}: Props) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {type === "rose" && (
        <>
          <Ring n={7} rx={24} ry={32} off={28} fill={color} />
          <Ring
            n={6}
            rx={18}
            ry={25}
            off={18}
            fill={mix(color, 0.25)}
            rot={25}
          />
          <Ring
            n={5}
            rx={12}
            ry={17}
            off={10}
            fill={mix(color, 0.1)}
            rot={10}
          />
          <circle r={7} fill={color} stroke="#fff" strokeOpacity={0.4} />
        </>
      )}
      {type === "daisy" && (
        <>
          <Ring n={12} rx={6} ry={20} off={22} fill={color || "#FBF8F2"} />
          <circle r={11} fill="#CDAE93" />
          <circle r={5} fill="#B98E78" />
        </>
      )}
      {type === "tulip" && (
        <>
          <path d="M0 0C-30-4-34-40-22-58C-12-44-4-30 0-10z" fill={color} />
          <path
            d="M0 0C30-4 34-40 22-58C12-44 4-30 0-10z"
            fill={mix(color, 0.12)}
          />
          <path
            d="M0 0C-14-10-14-50 0-64C14-50 14-10 0 0z"
            fill={mix(color, 0.3)}
          />
        </>
      )}
      {type === "sunflower" && (
        <>
          <Ring n={16} rx={7} ry={24} off={28} fill={mix(color, -0.12)} />
          <Ring n={16} rx={6} ry={21} off={24} fill={color} rot={11} />
          <circle r={17} fill="#6B4A35" />
          <circle r={10} fill="#4F3526" />
        </>
      )}
      {type === "lily" && (
        <>
          {[60, 180, 300].map((r) => (
            <path
              key={r}
              d={lilyPetal}
              fill={mix(color, -0.1)}
              transform={`rotate(${r})`}
            />
          ))}
          {[0, 120, 240].map((r) => (
            <path
              key={r}
              d={lilyPetal}
              fill={color}
              transform={`rotate(${r})`}
            />
          ))}
          <g stroke="#B98E78" strokeWidth={2} strokeLinecap="round">
            <path d="M0 0L-8-26M0 0L9-28M0 0L1-22" />
          </g>
          <g fill="#B98E78">
            <circle cx={-8} cy={-27} r={3} />
            <circle cx={9} cy={-29} r={3} />
            <circle cx={1} cy={-23} r={3} />
          </g>
        </>
      )}
    </g>
  );
}
