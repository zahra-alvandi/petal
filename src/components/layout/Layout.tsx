import { Outlet } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* soft background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-36 size-[520px] rounded-full bg-sage/45 blur-[80px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-40 size-[460px] rounded-full bg-rose/35 blur-[80px]"
      />
      <Header />
      <main className="relative z-10 mx-auto max-w-[1100px] px-6">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
