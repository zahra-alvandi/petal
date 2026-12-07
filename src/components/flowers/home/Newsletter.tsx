import { useState, type FormEvent } from "react";
import Reveal from "../ui/Reveal";

export default function Newsletter() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setDone(true);
  };

  return (
    <section
      aria-labelledby="news-title"
      className="border-y border-line py-[clamp(56px,9vw,112px)] text-center"
    >
      <Reveal>
        <h2
          id="news-title"
          className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] font-normal"
        >
          Petals in your <em className="text-accent">inbox</em>
        </h2>
        <p className="mx-auto mt-3.5 mb-7 max-w-[40ch] text-muted">
          New bouquets and seasonal drops, a few times a year.
        </p>
        <form
          onSubmit={onSubmit}
          className="mx-auto flex max-w-[460px] rounded-full border border-line bg-white/25 p-1.5 focus-within:border-accent"
        >
          <label htmlFor="email" className="sr-only">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="Your email"
            className="min-w-0 flex-1 bg-transparent px-4 outline-none"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-fg px-6 py-3 text-[15px] font-medium text-bg transition hover:-translate-y-0.5"
          >
            Subscribe
          </button>
        </form>
        <p role="status" className="mt-3.5 min-h-6 text-sm text-accent">
          {done ? "Thank you, you are on the list." : ""}
        </p>
      </Reveal>
    </section>
  );
}
