import Reveal from "../ui/Reveal";

export default function BrandStory() {
  return (
    <section
      aria-labelledby="story-title"
      className="mx-auto max-w-[820px] pb-[clamp(56px,9vw,112px)] text-center"
    >
      <Reveal>
        <p id="story-title" className="mb-4 text-[13px] text-muted">
          Our story
        </p>
        <blockquote className="font-serif text-[clamp(1.7rem,3.6vw,2.8rem)] leading-[1.25]">
          Real flowers fade in days. Ours are shaped by hand to{" "}
          <em className="text-accent">stay</em>, a gift that still blooms next
          year.
        </blockquote>
        <p className="mx-auto mt-7 max-w-[52ch] text-muted">
          PETALÉ makes every petal from soft chenille stems, bent, twisted and
          arranged one at a time. Slow work, made to last.
        </p>
      </Reveal>
    </section>
  );
}
