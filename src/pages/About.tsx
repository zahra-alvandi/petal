import Button from "../components/ui/Button";
import FlowerArt from "../components/flowers/FlowerArt";
import PageTitle from "../components/ui/PageTitle";
import Reveal from "../components/ui/Reveal";

const values = [
  {
    t: "Made by hand",
    d: "Every petal is cut, bent and twisted by hand. No two flowers are exactly alike.",
  },
  {
    t: "Made to last",
    d: "Chenille stems keep their shape and colour, so a bouquet stays beautiful for years.",
  },
  {
    t: "Made to give",
    d: "Each piece is wrapped with care, ready to be given to someone you love.",
  },
];

export default function About() {
  return (
    <>
      <PageTitle kicker="About">
        Flowers that <em className="text-accent">stay</em>
      </PageTitle>

      <div className="grid items-center gap-12 pb-20 md:grid-cols-2 md:gap-16">
        <Reveal className="flex aspect-[4/5] flex-col items-center overflow-hidden rounded-t-full rounded-b-[28px] bg-linear-to-b from-arch1 to-arch2">
          <FlowerArt
            type="bouquet"
            color="#D9A6A5"
            className="mt-auto block h-[88%] w-auto"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-serif text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.3]">
            PETALÉ began with a simple wish: a bouquet that does not fade.
          </p>
          <p className="mt-6 max-w-[50ch] text-muted">
            We shape every flower from soft chenille stems, one petal at a time.
            It is slow, careful work, and that is the point. Each bouquet
            carries the time and attention put into it.
          </p>
          <p className="mt-4 max-w-[50ch] text-muted">
            Choose a ready-made piece from the shop, or design your own in the
            Bouquet Studio. Either way, it is made by hand for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/shop" arrow>
              Shop flowers
            </Button>
            <Button to="/create" variant="ghost">
              Bouquet Studio
            </Button>
          </div>
        </Reveal>
      </div>

      <section aria-label="Our values" className="border-t border-line pb-24">
        <ul className="grid gap-10 pt-14 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08}>
              <li className="list-none">
                <h2 className="font-serif text-3xl font-normal">{v.t}</h2>
                <p className="mt-3 text-muted">{v.d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
