import { collections } from "../../data/collections";
import CollectionTile from "../product/CollectionTitle";
import Reveal from "../ui/Reveal";
import SectionHead from "../ui/SectionHead";

export default function Collections() {
  return (
    <section
      aria-labelledby="collections-title"
      className="py-[clamp(56px,9vw,112px)]"
    >
      <SectionHead
        kicker="Collections"
        id="collections-title"
        to="/shop"
        linkLabel="View all"
      >
        Shop by <em className="text-accent">flower</em>
      </SectionHead>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {collections.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.08}>
            <CollectionTile collection={c} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
