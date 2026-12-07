import type { ReactNode } from "react";

export default function PageTitle({
  kicker,
  children,
  lede,
}: {
  kicker: string;
  children: ReactNode;
  lede?: string;
}) {
  return (
    <header className="pt-12 pb-10 md:pt-16">
      <p className="mb-3 text-[13px] text-muted">{kicker}</p>
      <h1 className="font-serif text-[clamp(2.8rem,6vw,5rem)] leading-none font-normal">
        {children}
      </h1>
      {lede && <p className="mt-5 max-w-[48ch] text-muted">{lede}</p>}
    </header>
  );
}
