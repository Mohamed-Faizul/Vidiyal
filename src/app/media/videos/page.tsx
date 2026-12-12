import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import { IconArrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Video Gallery",
  description: "Documentaries and TV features on VIDIYAL’s work — goat rearing, livelihoods and mobile learning.",
};

const VIDEOS = [
  {
    title: "The evolution of traditional women goat rearers into a Corporate Company",
    src: "https://youtu.be/mwefPBPpz94",
    desc: "The role of mobile-based ODL and lifelong learning in building the Theni District Farmers Goat Producer Company.",
    img: "/images/mobi.jpg",
    meta: "Case study film",
  },
  {
    title: "Women’s livelihood enhancement in livestock management",
    src: "https://youtu.be/N7cuC26itSA",
    desc: "Successful case studies demonstrating the profitability of goat rearing — presented on Pothigai TV.",
    img: "/images/banner-3.jpg",
    meta: "TV feature · Pothigai TV",
  },
  {
    title: "VIDIYAL CFSI on YouTube",
    src: "https://www.youtube.com/@vidiyal386CFSI",
    desc: "Field events, training sessions and programme highlights from our official channel.",
    img: "/images/g-l3f.jpg",
    meta: "Channel",
  },
];

export default function VideosPage() {
  return (
    <>
      <PageHero
        tag="Media"
        title="Video Gallery"
        lead="Stories from the field — on television, in documentaries and on our channel."
        crumbs={[{ label: "Media", href: "/media" }, { label: "Video Gallery" }]}
      />
      <div className="container inner-section">
        <div className="video-grid">
          {VIDEOS.map((v, i) => (
            <Reveal className="video-card" delay={(i % 3) * 90} key={v.title}>
              <a href={v.src} target="_blank" rel="noopener noreferrer">
                <div className="video-media">
                  <SmartImage src={v.img} alt={v.title} ratio="16 / 9" />
                  <span className="play-btn" aria-hidden="true">
                    ▶
                  </span>
                  <span className="video-meta">{v.meta}</span>
                </div>
                <div className="video-body">
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                  <span className="read-more">
                    Watch video <IconArrow size={14} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
