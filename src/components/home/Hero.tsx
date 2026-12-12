import Link from "next/link";
import type { CSSProperties } from "react";
import SmartImage from "../SmartImage";
import { IconArrow, IconStar } from "../Icons";

const anim = (ad: number) => ({ ["--ad" as string]: `${ad}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="hero">
      <span className="hero-sweep" aria-hidden="true" />
      <span className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-tag" data-anim={true} style={anim(1.55)}>
            <span className="tag-dot" aria-hidden="true" />
            Since 1986 · Rasingapuram, Theni
          </span>
          <h1 data-anim={true} style={anim(1.68)}>
            Empowering Rural Communities for{" "}
            <span className="hl">Sustainable Livelihoods</span> and Environmental Resilience
          </h1>
          <p className="hero-quote" data-anim={true} style={anim(1.82)}>
            “Helping people help themselves.”
          </p>
          <div className="hero-cta" data-anim={true} style={anim(1.95)}>
            <Link href="/donate" className="btn btn-gold btn-lg">
              <IconStar size={15} /> Donate Now
            </Link>
            <Link href="/work" className="btn btn-ghost btn-lg">
              Explore Our Work <IconArrow size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-media" data-anim={true} style={anim(2.08)}>
          <figure className="hero-figure">
            <SmartImage
              src="/images/banner-2.jpg"
              alt="Women of the VIDIVELLI SHG federation gathered in a village meeting in Theni District"
              ratio="16 / 10"
              priority
            />
          </figure>
          <div className="hero-card" aria-label="Impact highlight">
            <span className="hc-badge">
              <IconStar size={17} />
            </span>
            <span className="hc-text">
              <small>Governance for Impact · 2024</small>
              <strong>6,000+ women across 250 SHGs</strong>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
