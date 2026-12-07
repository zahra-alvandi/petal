import { products } from '../../data/products'
import ProductCard from '../product/ProductCard'
import Reveal from '../ui/Reveal'
import SectionHead from '../ui/SectionHead'

export default function FeaturedProducts() {
  return (
    <section aria-labelledby="featured-title" className="pb-[clamp(56px,9vw,112px)]">
      <SectionHead kicker="Featured" id="featured-title" to="/shop" linkLabel="Shop all">
        Made this <em className="text-accent">season</em>
      </SectionHead>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {products.filter((p) => p.featured).map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}><ProductCard product={p} /></Reveal>
        ))}
      </div>
    </section>
  )
}
