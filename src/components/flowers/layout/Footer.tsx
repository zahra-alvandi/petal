import { Link } from "react-router-dom";

const columns = [
  {
    title: "Shop",
    links: [
      ["Roses", "/shop?category=roses"],
      ["Tulips", "/shop?category=tulips"],
      ["Daisies", "/shop?category=daisies"],
      ["Seasonal", "/shop?category=seasonal"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Bouquet Studio", "/create"],
      ["About", "/about"],
      ["Wishlist", "/wishlist"],
      ["Bag", "/cart"],
    ],
  },
];
const socials = [
  ["Instagram", "https://instagram.com"],
  ["Telegram", "https://t.me"],
  ["Pinterest", "https://pinterest.com"],
];

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-[1100px] px-6 pt-18 pb-8">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link
            to="/"
            className="mb-3 inline-block font-serif text-2xl font-medium tracking-[0.18em]"
          >
            PETALÉ
          </Link>
          <p className="max-w-[30ch] text-muted">
            Handmade chenille flowers. Flowers that stay.
          </p>
        </div>
        {columns.map((c) => (
          <div key={c.title}>
            <h4 className="mb-3.5 text-[13px] font-medium text-muted">
              {c.title}
            </h4>
            <ul className="grid gap-2">
              {c.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="transition hover:text-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="mb-3.5 text-[13px] font-medium text-muted">Follow</h4>
          <ul className="grid gap-2">
            {socials.map(([label, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-2 border-t border-line pt-5 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} PETALÉ. All rights reserved.</span>
        <span>Made by hand, with care.</span>
      </div>
    </footer>
  );
}
