import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import SmartImage from "@/components/SmartImage";
import GalleryGrid from "@/components/page/GalleryGrid";
import { PROGRAMMES, getProgramme } from "@/data/programmes";
import { IconArrow, IconStar } from "@/components/Icons";

type Params = { slug: string };

export function generateStaticParams() {
  return PROGRAMMES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) return { title: "Programme not found" };
  return { title: programme.title, description: programme.summary };
}

export default async function ProgrammePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();

  const related = PROGRAMMES.filter((r) => r.category === p.category && r.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageHero
        tag={p.tag}
        title={p.title}
        lead={p.summary}
        crumbs={[{ label: "Our Work", href: "/work" }, { label: p.title }]}
      />

      {/* hero photo — shown in full with caption */}
      <div className="container pd-hero">
        <Reveal>
          <figure className="pd-hero-figure">
            <SmartImage src={p.hero} alt={p.heroCaption} ratio="16 / 9" priority />
            <figcaption>{p.heroCaption}</figcaption>
          </figure>
        </Reveal>
      </div>

      {p.stats && (
        <div className="container">
          <Reveal className="pd-stats" delay={60}>
            {p.stats.map((s) => (
              <div className="pd-stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      )}

      <div className="container pd-grid">
        <article className="pd-main">
          <Reveal className="pd-intro">
            <p className="pd-lead">{p.intro}</p>
          </Reveal>

          {p.sections.map((sec, i) => (
            <Reveal className="pd-section" delay={i * 60} key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.body.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
              {sec.list && (
                <ul className="pd-list">
                  {sec.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}

          {p.gallery && p.gallery.length > 0 && (
            <Reveal className="pd-gallery">
              <h2>Photo gallery</h2>
              <GalleryGrid items={p.gallery} columns={3} />
            </Reveal>
          )}
        </article>

        <aside className="pd-side">
          {p.logo && (
            <div className="pd-logo-card">
              <img src={p.logo} alt={`${p.title} logo`} />
            </div>
          )}

          <div className="pd-facts">
            <h4>Quick facts</h4>
            <ul>
              {p.facts?.map((f) => (
                <li key={f.k}>
                  <span className="pf-k">{f.k}</span>
                  <span className="pf-v">{f.v}</span>
                </li>
              ))}
            </ul>
          </div>

          {p.partners && p.partners.length > 0 && (
            <div className="pd-facts pd-partners">
              <h4>Partners</h4>
              <div className="pd-chips">
                {p.partners.map((pt) => (
                  <span key={pt}>{pt}</span>
                ))}
              </div>
            </div>
          )}

          <div className="pd-cta">
            <h4>Support this work</h4>
            <p>Your contribution keeps these institutions owned by the communities they serve.</p>
            <Link href="/donate" className="btn btn-gold">
              <IconStar size={14} /> Donate Now
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Partner with us <IconArrow size={14} />
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="pd-related">
          <div className="container">
            <Reveal className="sec-head">
              <span className="sec-tag">More in {p.category}</span>
              <h2>Related programmes</h2>
            </Reveal>
            <div className="work-grid">
              {related.map((r, i) => (
                <Reveal className="work-card" delay={i * 90} key={r.slug}>
                  <Link href={`/work/${r.slug}`} className="work-card-link">
                    <SmartImage src={r.hero} alt={r.heroCaption} ratio="16 / 10" />
                    <div className="work-card-body">
                      <span className="pill pill-green">{r.tag}</span>
                      <h3>{r.title}</h3>
                      <p>{r.summary}</p>
                      <span className="read-more">
                        Read more <IconArrow size={14} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
