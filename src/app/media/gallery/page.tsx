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
  // — recovered from the old vidiyalngdo.org photo gallery —
  { src: "/images/gallery/Learning-Voice-mail-for-Goat-rearing.jpg", caption: "Learning voice mail for goat rearing (L3F)" },
  { src: "/images/gallery/Learning-Voice-mail-for-Goat-rearing1.jpg", caption: "Voice-mail based goat rearing training" },
  { src: "/images/gallery/DDM-NABARD-inspection-on-Watershed.jpg", caption: "DDM NABARD inspection on watershed works" },
  { src: "/images/gallery/Rain-water-flow-through-Che.jpg", caption: "Rain water flow — check dam structure" },
  { src: "/images/gallery/V-K-C-staff-training.jpg", caption: "Village Knowledge Centre staff training" },
  { src: "/images/gallery/women.jpg", caption: "Women members in a group meeting" },
  { src: "/images/gallery/award_1.jpg", caption: "Award ceremony — recognition for community work" },
  { src: "/images/gallery/award_2.jpg", caption: "Award receiving moment" },
  { src: "/images/gallery/wabag-1.jpg", caption: "Community meeting with WABAG — field visit" },
  { src: "/images/gallery/wabag-2.jpg", caption: "Community meeting with WABAG — discussion" },
  { src: "/images/gallery/wabag-3.jpg", caption: "Community meeting with WABAG — participants" },
  { src: "/images/gallery/wabag-4.jpg", caption: "Community meeting with WABAG — wrap-up" },
  { src: "/images/gallery/Gender--training-1.jpg", caption: "Gender training session — introduction" },
  { src: "/images/gallery/Gender-Training-2.jpg", caption: "Gender training — group activity" },
  { src: "/images/gallery/Gender-Training-3.jpg", caption: "Gender training — role play" },
  { src: "/images/gallery/Gender-Training-4.jpg", caption: "Gender training — group discussion" },
  { src: "/images/gallery/Gender-Training-5.jpg", caption: "Gender training — closing" },
  { src: "/images/g-edp.jpg", caption: "Entrepreneurship Development Programme for rural youth" },
  { src: "/images/gallery/shg.gif", caption: "Self Help Group members — SHG concept" },
  { src: "/images/gallery/shg_2.gif", caption: "SHG four-tier management — village level federation" },
  { src: "/images/gallery/gm.gif", caption: "World Women's Day celebration by VIDIVELLI" },
  { src: "/images/gallery/worldaidsday.gif", caption: "World AIDS Day awareness at Rasingapuram" },
  { src: "/images/gallery/ict_2.jpg", caption: "ICT and women's empowerment — e-governance access" },
  { src: "/images/gallery/icd_3.jpg", caption: "ICLIS software demo for government schemes" },
  { src: "/images/gallery/water.gif", caption: "Watershed and natural resource conservation" },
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
