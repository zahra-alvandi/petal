import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface Props {
  kicker: string;
  id: string;
  children: ReactNode;
  to?: string;
  linkLabel?: string;
}

export default function SectionHead({
  kicker,
  id,
  children,
  to,
  linkLabel,
}: Props) {
  return (
    <div className="mb-10 flex items-end justify-between gap-4">
      <div>
        <p className="mb-3 text-[13px] text-muted">{kicker}</p>
        <h2
          id={id}
          className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] font-normal"
        >
          {children}
        </h2>
      </div>
      {to && (
        <Link
          to={to}
          className="border-b border-current pb-0.5 text-sm whitespace-nowrap"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
