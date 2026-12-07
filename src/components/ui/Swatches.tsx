import type { ColorOption } from "../../types";

interface Props {
  options: ColorOption[];
  value: string;
  onChange: (hex: string) => void;
  label: string;
  size?: string;
}

export default function Swatches({
  options,
  value,
  onChange,
  label,
  size = "size-7",
}: Props) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
      {options.map((o) => (
        <button
          key={o.hex}
          type="button"
          aria-label={o.name}
          aria-pressed={value === o.hex}
          title={o.name}
          onClick={() => onChange(o.hex)}
          style={{ background: o.hex }}
          className={`${size} cursor-pointer rounded-full outline-offset-2 transition ${value === o.hex ? "outline-2 outline-fg" : "outline outline-line"}`}
        />
      ))}
    </div>
  );
}
