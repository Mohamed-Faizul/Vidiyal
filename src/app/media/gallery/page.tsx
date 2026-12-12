import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import GalleryGrid, { type GalleryItem } from "@/components/page/GalleryGrid";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Programme photographs from the field — SHGs, FPOs, climate work, trainings and community events.",
};

const ITEMS: GalleryItem[] = [
  { src: "/images/banner-2.jpg", caption: "VIDIVELLI SHG members in a village meeting, Theni District" },
  { src: "/images/banner-1.jpg", caption: "District-level L3F upscaling meeting with Commonwealth of Learning partners" },
  { src: "/images/mal.jpg", caption: "Annual general meeting — Mazhaithuli Livestock FPC, Pulikuthi" },
  { src: "/images/prog-goat.jpg", caption: "Theni District Farmers Goat Producer Company AGM" },
  { src: "/images/prog-l3f.jpg", caption: "5th annual general meeting — Salamalai Horticulture FPCL" },
  { src: "/images/prog-tcf.jpg", caption: "Capacity-building session for FPC members under TCF" },
  { src: "/images/prog-kvb.jpg", caption: "Nano farm pond at Kattangudi — KVB CSR dryland work" },
  { src: "/images/prog-shg.jpg", caption: "Digital upskilling of women leaders from FPOs" },
  { src: "/images/watershed.jpg", caption: "Bunding and nursery raising under the climate-resilient project" },
  { src: "/images/g-strengthen.jpg", caption: "Strengthening the capacity of the rural community" },
  { src: "/images/g-legal.jpg", caption: "Women’s empowerment through legal literacy" },
  { src: "/images/g-edp.jpg", caption: "Entrepreneurship Development Programme training camp" },
  { src: "/images/g-dairy.jpg", caption: "Empowering women dairy farmers through supplement use" },
  { src: "/images/g-seed.jpg", caption: "Seed production technology programme" },
  { src: "/images/g-water-plant.jpg", caption: "Community water treatment plant" },
  { src: "/images/g-undp-prosopis.jpg", caption: "Reduction in Prosopis juliflora coverage — UNDP SGP" },
  { src: "/images/g-undp-fencing.jpg", caption: "Bio fencing establishment — UNDP SGP" },
  { src: "/images/g-kvb-biogas.jpg", caption: "Community biogas unit — KVB CSR" },
  { src: "/images/g-kvb-azola.jpg", caption: "Azolla cultivation for livestock feed" },
  { src: "/images/g-l3f.jpg", caption: "L3F field session with farmer groups" },
  { src: "/images/g-l3f-conf.jpg", caption: "L3F conference at Bodi" },
  { src: "/images/g-kiosk.png", caption: "Touch-screen knowledge kiosk for e-governance access" },
  { src: "/images/g-nibm.jpg", caption: "NIBM–COL MobiMOOC session for banking correspondents" },
  { src: "/images/g-mal-kcc.jpg", caption: "Kisan Credit Card camp for shareholders" },
  { src: "/images/g-mal-gi.jpg", caption: "GI Mahautsav at MABIF, Madurai" },
  { src: "/images/g-tcf-exposure.jpg", caption: "Institutional exposure and networking visit" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        tag="Media"
        title="Photo Gallery"
        lead="Every picture is from the field — click any photo to view it full size."
        crumbs={[{ label: "Media", href: "/media" }, { label: "Photo Gallery" }]}
      />
      <div className="container inner-section">
        <Reveal>
          <GalleryGrid items={ITEMS} columns={3} />
        </Reveal>
      </div>
    </>
  );
}
