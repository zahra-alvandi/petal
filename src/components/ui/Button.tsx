import { Link, type LinkProps } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Props extends LinkProps {
  variant?: "primary" | "ghost";
  arrow?: boolean;
}

const base =
  "group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[15px] font-medium transition duration-300 hover:-translate-y-0.5";
const variants = {
  primary: "bg-fg text-bg hover:shadow-[0_10px_24px_-12px_rgb(41_41_35/.5)]",
  ghost: "border border-line bg-white/25 hover:bg-rose/25",
};

export default function Button({
  variant = "primary",
  arrow,
  children,
  className = "",
  ...rest
}: Props) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && (
        <ArrowRight
          size={16}
          className="transition group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
