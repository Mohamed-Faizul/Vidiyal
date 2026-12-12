import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";

export const metadata: Metadata = {
  title: "CPP & POSH Policy",
  description: "Child Protection Policy and Prevention of Sexual Harassment policy of VIDIYAL CFSI.",
};

export default function CppPoshPage() {
  return (
    <>
      <PageHero
        tag="Transparency"
        title="CPP &amp; POSH Policy"
        lead="Child Protection Policy and the Prevention of Sexual Harassment at Workplace policy — the commitments that govern how VIDIYAL treats the people it works with and for."
        crumbs={[{ label: "Transparency", href: "/transparency" }, { label: "CPP & POSH Policy" }]}
      />

      <div className="container inner-section policy-content">
        <Reveal className="ac-block">
          <span className="pill pill-green">Child Protection Policy</span>
          <h2>Keeping every child safe</h2>
          <p>
            VIDIYAL CFSI is committed to a zero-tolerance approach to child abuse. Our Child Protection Policy
            applies to all staff, board members, volunteers and partners who interact with children through our
            programmes — schools, eco-clubs, adolescent health workshops and Village Knowledge Centres.
          </p>
          <ul className="ac-list">
            <li>No child is employed, exploited or exposed to harm in any VIDIYAL activity</li>
            <li>Clear reporting channels and mandatory investigation of every complaint</li>
            <li>Background checks and code of conduct for all adults working with children</li>
            <li>Children’s participation in decisions that affect them</li>
          </ul>
        </Reveal>

        <Reveal className="ac-block" delay={80}>
          <span className="pill pill-gold">POSH — Prevention of Sexual Harassment</span>
          <h2>A safe workplace for all</h2>
          <p>
            In line with the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act,
            2013, VIDIYAL maintains an Internal Complaints Committee (ICC) and a written policy covering staff,
            field workers, volunteers and programme participants.
          </p>
          <ul className="ac-list">
            <li>Internal Complaints Committee constituted as required by the POSH Act</li>
            <li>Written policy displayed and briefed to every new team member</li>
            <li>Confidential, time-bound inquiry process with protection against retaliation</li>
            <li>Annual awareness sessions across all three field blocks</li>
          </ul>
        </Reveal>

        <Reveal className="ac-block" delay={120}>
          <h2>Complaints &amp; contact</h2>
          <p>
            Any concern can be raised directly with the Secretary &amp; Chief Functionary or through the Internal
            Complaints Committee. We treat every complaint seriously and confidentially.
          </p>
          <div className="stub-actions" style={{ marginTop: 16 }}>
            <Link href="/contact" className="btn btn-green">
              Contact us <IconArrow size={15} />
            </Link>
            <Link href="/transparency" className="btn btn-outline">
              All transparency reports <IconArrow size={15} />
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
