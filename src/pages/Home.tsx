import Hero from "../components/home/Hero";
import Collections from "../components/home/Collections";
import FeaturedProducts from "../components/home/FeaturedProducts";
import StudioIntro from "../components/home/StudioIntro";
import BrandStory from "../components/home/BrandStory";
import Newsletter from "../components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <FeaturedProducts />
      <StudioIntro />
      <BrandStory />
      <Newsletter />
    </>
  );
}
