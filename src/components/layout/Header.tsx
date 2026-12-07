import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { useWishlist } from "../../store/wishlist";
import { cartCount, useCart } from "../../store/cart";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/create", label: "Bouquet Studio" },
  { to: "/about", label: "About" },
];

const iconBtn =
  "relative grid size-10 place-items-center rounded-full transition hover:bg-rose/25 cursor-pointer";

export default function Header() {
  const [open, setOpen] = useState(false);
  const count = useWishlist((s) => s.slugs.length);
  const bag = useCart((s) => cartCount(s.lines));

  return (
    <header className="sticky top-[calc(14px+env(safe-area-inset-top,0px))] z-50 px-4">
      <div className="mx-auto flex h-[60px] max-w-[1100px] items-center justify-between rounded-full border border-line bg-glass py-0 pr-2.5 pl-7 backdrop-blur-xl">
        <Link
          to="/"
          aria-label="PETALÉ home"
          className="font-serif text-2xl font-medium tracking-[0.18em]"
        >
          PETALÉ
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1.5">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `block rounded-full px-4 py-2 text-sm transition hover:bg-rose/25 hover:text-fg ${isActive ? "text-fg" : "text-muted"}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${count} items`}
            className={iconBtn}
          >
            <Heart size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-rose text-[10px] text-ink">
                {count}
              </span>
            )}
          </Link>
          <Link
            to="/cart"
            aria-label={`Shopping bag, ${bag} items`}
            className={iconBtn}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {bag > 0 && (
              <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-rose text-[10px] text-ink">
                {bag}
              </span>
            )}
          </Link>
          <button
            type="button"
            className={`${iconBtn} md:hidden`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <X size={20} strokeWidth={1.5} />
            ) : (
              <Menu size={20} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="mx-auto mt-2 max-w-[1100px] rounded-[28px] border border-line bg-glass p-2.5 backdrop-blur-xl md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3.5 hover:bg-rose/25"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
