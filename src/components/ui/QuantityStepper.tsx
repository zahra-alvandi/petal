import { Minus, Plus } from "lucide-react";

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  label: string;
}

export default function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  label,
}: Props) {
  const btn =
    "grid size-9 place-items-center rounded-full transition hover:bg-rose/25 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer disabled:cursor-default";
  return (
    <div
      className="inline-flex items-center rounded-full border border-line"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={btn}
        aria-label={`Decrease ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={15} />
      </button>
      <span
        className="min-w-8 text-center text-sm tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={btn}
        aria-label={`Increase ${label}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
