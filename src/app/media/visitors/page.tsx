import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import GalleryGrid, { type GalleryItem } from "@/components/page/GalleryGrid";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Visitors",
  description:
    "Development professionals from India and abroad visit VIDIYAL to learn from our community institutions and mobile learning models.",
};

const ITEMS: GalleryItem[] = [
  { src: "/images/vis-gates.jpg", caption: "Visitors from the Bill Gates Foundation" },
  { src: "/images/vis-iim.jpg", caption: "Visitors from IIM Ahmedabad" },
  { src: "/images/vis-apcob.jpg", caption: "Visitors from Andhra Pradesh Cooperative Bank (APCOB)" },
  { src: "/images/vis-kenya.jpg", caption: "Delegation from Kenya" },
  { src: "/images/vis-nigeria.jpg", caption: "Delegation from Nigeria" },
  { src: "/images/vis-jamaica.jpg", caption: "Delegation from Jamaica" },
  { src: "/images/vis-uganda.jpg", caption: "Delegation from Uganda" },
  { src: "/images/vis-png.jpg", caption: "Visitors from Papua New Guinea" },
  { src: "/images/g-l3f-conf.jpg", caption: "L3F presentation at the 17th CCM, Malaysia (regional delegates)" },
];

export default function VisitorsPage() {
  return (
    <>
      <PageHero
        tag="Media"
        title="Visitors"
        lead="Development professionals from India and abroad visit VIDIYAL to learn from our community institutions and mobile learning models — Uganda, Kenya, Nigeria, Jamaica, Papua New Guinea, APCOB, IRMA and IIM Ahmedabad among them."
        crumbs={[{ label: "Media", href: "/media" }, { label: "Visitors" }]}
      />
      <div className="container inner-section">
        <Reveal>
          <GalleryGrid items={ITEMS} columns={3} />
        </Reveal>
      </div>
    </>
  );
}
