import { useState } from "react";
import { swatches } from "../../data/collections";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import FlowerArt from "../flowers/FlowerArt";

const steps = ["1 · Flowers", "2 · Colours", "3 · Wrapping"];

export default function StudioIntro() {
  const [color, setColor] = useState(swatches[0].color);

  return (
    <section
      aria-labelledby="studio-title"
      className="pb-[clamp(56px,9vw,112px)]"
    >
      <Reveal className="grid items-center gap-10 rounded-[40px] bg-[color-mix(in_srgb,var(--color-sage)_32%,var(--bg))] p-[clamp(28px,5vw,64px)] md:grid-cols-2">
        <div>
          <p className="text-[13px] text-muted">Bouquet Studio</p>
          <h2
            id="studio-title"
            className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] font-normal"
          >
            Design your own <em className="text-accent">bouquet</em>
          </h2>
          <p className="my-5 max-w-[42ch] text-muted">
            Pick the flowers, the colours and the wrapping. Watch it come
            together, then we make it by hand.
          </p>
          <ol className="mb-8 flex flex-wrap gap-2.5">
            {steps.map((s) => (
              <li
                key={s}
                className="rounded-full border border-line px-3.5 py-1.5 text-[13px]"
              >
                {s}
              </li>
            ))}
          </ol>
          <Button to="/create" arrow>
            Start creating
          </Button>
        </div>

        <div className="rounded-[28px] bg-bg/70 p-5 text-center">
          <div className="flex h-[300px] items-end justify-center">
            <FlowerArt
              type="bouquet"
              color={color}
              className="block h-full w-auto"
            />
          </div>
          <div
            role="group"
            aria-label="Preview colour"
            className="mt-4 flex justify-center gap-3"
          >
            {swatches.map((s) => (
              <button
                key={s.color}
                type="button"
                aria-label={s.name}
                aria-pressed={color === s.color}
                onClick={() => setColor(s.color)}
                style={{ background: s.color }}
                className={`size-[30px] cursor-pointer rounded-full outline-offset-2 transition ${color === s.color ? "outline-2 outline-fg" : "outline outline-line"}`}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
