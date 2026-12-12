import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrow, IconMail } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Newsletters",
  description: "Periodic dispatches from the field — stories, milestones and upcoming programmes from VIDIYAL CFSI.",
};

export default function NewslettersPage() {
  return (
    <>
      <PageHero
        tag="Media"
        title="Newsletters"
        lead="Dispatches from Rasingapuram — stories, milestones and upcoming programmes, straight from the field."
        crumbs={[{ label: "Media", href: "/media" }, { label: "Newsletters" }]}
      />
      <div className="container inner-section">
        <Reveal className="newsletter-card">
          <span className="nl-ic" aria-hidden="true">
            <IconMail size={26} />
          </span>
          <span className="pill pill-green">First issue in preparation</span>
          <h2>The VIDIYAL dispatch is coming</h2>
          <p>
            Our first newsletter is being assembled from the field right now — featuring the KVB CSR year in review,
            the TCF consortium’s market successes and voices from VIDIVELLI. Until then, the annual reports carry the
            full story.
          </p>
          <div className="stub-actions">
            <Link href="/transparency/annual/2025-26" className="btn btn-green">
              Read Annual Report 2025–26 <IconArrow size={15} />
            </Link>
            <Link href="/media/news" className="btn btn-outline">
              Browse press coverage <IconArrow size={15} />
            </Link>
          </div>
        </Reveal>

        <Reveal className="ac-stats inner-stats" delay={100}>
          <div>
            <strong>4</strong>
            <span>reports published yearly</span>
          </div>
          <div>
            <strong>10+</strong>
            <span>press clippings archived</span>
          </div>
          <div>
            <strong>1986</strong>
            <span>documenting since day one</span>
          </div>
          <div>
            <strong>Weekly</strong>
            <span>field updates to partners</span>
          </div>
        </Reveal>
      </div>
    </>
  );
}
