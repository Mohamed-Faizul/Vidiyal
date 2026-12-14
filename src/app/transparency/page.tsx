import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrow, IconTrophy } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Transparency",
  description: "Annual reports, audit reports and policy documents of VIDIYAL CFSI — trust is built in the open.",
};

const YEARS = ["2025-26", "2024-25", "2023-24", "2017-18", "2016-17"];

export default function TransparencyPage() {
  return (
    <>
      <PageHero
        tag="Transparency"
        title="Reports & policies"
        lead="Audited statements, annual reports and the policies that govern how we work — published for every year, for anyone."
        crumbs={[{ label: "Transparency" }]}
      />

      <div className="container inner-section">
        <div className="trans-grid">
          <Reveal className="trans-card">
            <span className="trans-ic" aria-hidden="true">
              ▤
            </span>
            <h2>Annual Reports</h2>
            <p>Year-by-year accounts of programmes, reach and finances — the last three financial years.</p>
            <div className="trans-years">
              {YEARS.map((y) => (
                <Link href={`/transparency/annual/${y}`} key={y}>
                  {y.replace("-", "–")}
                  <IconArrow size={13} />
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal className="trans-card" delay={80}>
            <span className="trans-ic" aria-hidden="true">
              ▤
            </span>
            <h2>Audit Reports</h2>
            <p>Independent auditor statements for the last three financial years, ready to download.</p>
            <div className="trans-years">
              {YEARS.map((y) => (
                <Link href={`/transparency/audit/${y}`} key={y}>
                  {y.replace("-", "–")}
                  <IconArrow size={13} />
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal className="trans-card" delay={160}>
            <span className="trans-ic" aria-hidden="true">
              §
            </span>
            <h2>CPP &amp; POSH Policy</h2>
            <p>Child protection and prevention of sexual harassment policies — how we keep our people safe.</p>
            <Link href="/transparency/cpp-posh" className="read-more" style={{ marginTop: 8 }}>
              Read the policies <IconArrow size={14} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="ac-stats inner-stats" delay={120}>
          <div>
            <strong>12A &amp; 80G</strong>
            <span>tax exempt</span>
          </div>
          <div>
            <strong>FCRA</strong>
            <span>registered</span>
          </div>
          <div>
            <strong>CSR1</strong>
            <span>registered NGO</span>
          </div>
          <div>
            <strong>Darpan</strong>
            <span>NITI Aayog listed</span>
          </div>
        </Reveal>
      </div>
    </>
  );
}
