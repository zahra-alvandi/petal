import { motion } from "motion/react";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import FlowerArt from "../flowers/FlowerArt";

const notes = ["Made by hand", "Never wilts", "Made to gift"];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid min-h-[calc(100vh-100px)] items-center gap-12 py-10 md:grid-cols-[1.05fr_.95fr] md:gap-16 md:py-16"
    >
      <div>
        <Reveal>
          <span className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line py-1.5 pr-4 pl-3 text-[13px] text-muted">
            <i className="size-2 rounded-full bg-rose" />
            Handmade from chenille stems
          </span>
        </Reveal>
        <Reveal delay={0.12}>
          <h1
            id="hero-title"
            className="mb-6 font-serif text-[clamp(3.2rem,7.4vw,6.4rem)] leading-[.98] font-normal tracking-[-0.01em]"
          >
            Flowers
            <br />
            that <em className="text-accent">stay.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mb-9 max-w-[40ch] text-[17px] text-muted">
            Soft, hand-bent blooms that never wilt. Choose a ready-made bouquet,
            or design your own petal by petal.
          </p>
        </Reveal>
        <Reveal delay={0.36} className="flex flex-wrap gap-3">
          <Button to="/shop" arrow>
            Shop flowers
          </Button>
          <Button to="/create" variant="ghost">
            Build your bouquet
          </Button>
        </Reveal>
        <Reveal delay={0.46}>
          <ul className="mt-11 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted">
            {notes.map((n) => (
              <li key={n}>
                <span className="mr-2 text-rose">✿</span>
                {n}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={0.3} className="relative mx-auto w-full max-w-[440px]">
        <motion.div
          animate={{ rotate: [-0.8, 0.8] }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="relative flex aspect-[4/5] flex-col items-center overflow-hidden rounded-t-full rounded-b-[28px] bg-linear-to-b from-arch1 to-arch2"
        >
          <FlowerArt
            type="bouquet"
            color="#D9A6A5"
            className="mt-auto block h-[88%] w-auto"
          />
        </motion.div>
        <div className="absolute bottom-10 -left-4 flex items-center gap-2.5 rounded-full border border-line bg-glass px-5 py-3 text-[13px] backdrop-blur-lg max-md:left-2">
          <i className="size-2 rounded-full bg-sage" />
          <span>
            <b className="font-serif text-[17px] font-medium">No. 01</b>&nbsp;
            The First Bouquet
          </span>
        </div>
      </Reveal>
    </section>
  );
}
