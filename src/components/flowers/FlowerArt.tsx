import type { FlowerType } from "../../types";
import { mix } from "../../lib/color";
import FlowerHead from "./FlowerHead";

const stem = {
  fill: "none",
  stroke: "#8C9275",
  strokeWidth: 3,
  strokeLinecap: "round",
} as const;

interface Props {
  type: FlowerType;
  color: string;
  className?: string;
}

export default function FlowerArt({ type, color, className }: Props) {
  if (type === "bouquet") {
    return (
      <svg viewBox="0 0 240 280" className={className} aria-hidden="true">
        <g {...stem}>
          <path d="M120 110C120 190 120 230 120 280" />
          <path d="M62 140C70 200 112 240 120 280" />
          <path d="M180 125C176 200 140 240 120 280" />
        </g>
        <path
          d="M120 190C150 174 162 192 142 206C132 202 124 198 120 190z"
          fill="#A9AF91"
        />
        <FlowerHead
          type="tulip"
          color={mix(color, 0.1)}
          x={62}
          y={138}
          scale={0.95}
        />
        <FlowerHead type="daisy" color="" x={180} y={120} scale={0.9} />
        <FlowerHead type="rose" color={color} x={120} y={84} scale={1.05} />
        <path
          d="M70 215L170 215L146 280L94 280z"
          fill="#F8F5EF"
          opacity={0.95}
        />
        <path d="M70 215L120 240L170 215" fill="none" stroke="#DCC8BC" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 250" className={className} aria-hidden="true">
      <path d="M100 110C100 170 100 210 100 250" {...stem} />
      <path
        d="M100 190C128 176 140 192 122 206C112 202 104 196 100 190z"
        fill="#A9AF91"
      />
      <FlowerHead
        type={type}
        color={color}
        x={100}
        y={type === "tulip" || type === "lily" ? 150 : 90}
        scale={type === "tulip" ? 1.1 : 1.05}
      />
    </svg>
  );
}
