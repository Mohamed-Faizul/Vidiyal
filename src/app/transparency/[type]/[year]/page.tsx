import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";

type Params = { type: string; year: string };

const REPORTS: Record<string, Record<string, { title: string; url: string; size: string }>> = {
  annual: {
    "2025-26": {
      title: "VIDIYAL Annual Report 2025–26",
      url: "https://drive.google.com/file/d/1VlN2dKTZ4rAokTzZ6K2XQ67S9toUCWun/view",
      size: "PDF",
    },
    "2024-25": {
      title: "Annual Report 2024–25",
      url: "https://drive.google.com/file/d/1V4N6myKRe57DUIfATPxu8r0O_tg28l5F/view",
      size: "PDF",
    },
    "2023-24": {
      title: "2023–24 Vidiyal Annual Report",
      url: "https://drive.google.com/file/d/1y60EYUS82PwiJbmHVVwlFWZ6PMIWk2k0/view",
      size: "PDF",
    },
    "2017-18": {
      title: "Annual Report on 2017–2018",
      url: "https://vidiyalngdo.org/download/Anuual%20Report%202017-18.pdf",
      size: "PDF",
    },
    "2016-17": {
      title: "Annual Report on 2016–2017",
      url: "https://vidiyalngdo.org/download/Anuual%20Report%202016%20-17.pdf",
      size: "PDF",
    },
  },
  audit: {
    "2025-26": {
      title: "VIDIYAL Auditor Report 2025–26",
      url: "https://drive.google.com/file/d/1SulLzBHDSTZY6zwKUldSz1vAd2GE7VqW/view",
      size: "PDF",
    },
    "2024-25": {
      title: "VIDIYAL Audit Report 2024–25",
      url: "https://drive.google.com/file/d/1h5T6cwy0v7RaHObjxVyajoM7ZGKfx7zG/view",
      size: "PDF",
    },
    "2023-24": {
      title: "2023–24 Vidiyal Audit Report",
      url: "https://drive.google.com/file/d/1UvvI8KrP3ciLC82TdYx0ZFFBcaGtiuwE/view",
      size: "PDF",
    },
    "2017-18": {
      title: "Auditors statement on 2017–18",
      url: "https://vidiyalngdo.org/download/Auditor%20statement%202017-18.pdf",
      size: "PDF",
    },
    "2016-17": {
      title: "Auditors statement on 2016–17",
      url: "https://vidiyalngdo.org/download/Auditor%20statement%202016-17.pdf",
      size: "PDF",
    },
  },
};

export function generateStaticParams() {
  return (["annual", "audit"] as const).flatMap((type) =>
    Object.keys(REPORTS[type]).map((year) => ({ type, year }))
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { type, year } = await params;
  const label = type === "annual" ? "Annual Report" : "Audit Report";
  return { title: `${label} ${year?.replace("-", "–")}` };
}

export default async function ReportPage({ params }: { params: Promise<Params> }) {
  const { type, year } = await params;
  const group = REPORTS[type];
  if (!group || !group[year]) notFound();
  const report = group[year];
  const label = type === "annual" ? "Annual Reports" : "Audit Reports";
  const years = Object.keys(group);

  return (
    <>
      <PageHero
        tag="Transparency"
        title={`${label} ${year.replace("-", "–")}`}
        lead={`Download the ${label.toLowerCase()} for ${year.replace("-", "–")} — published in full, for anyone to read.`}
        crumbs={[{ label: "Transparency", href: "/transparency" }, { label, href: `/transparency/${type}/${years[years.length - 1]}` }, { label: year }]}
      />

      <div className="container inner-section">
        <div className="report-layout">
          <Reveal className="report-card">
            <span className="report-ic" aria-hidden="true">
              ▤
            </span>
            <div>
              <span className="pill pill-green">{report.size}</span>
              <h2>{report.title}</h2>
              <p>
                Published by VIDIYAL CFSI · Centre for Social Interaction, Rasingapuram, Theni District. Opens in a
                new tab.
              </p>
              <a href={report.url} target="_blank" rel="noopener noreferrer" className="btn btn-green">
                Open / download report <IconArrow size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal className="report-side" delay={80}>
            <h4>Other years</h4>
            <ul>
              {years.map((y) => (
                <li key={y}>
                  <Link href={`/transparency/${type}/${y}`} className={y === year ? "active" : ""}>
                    {y.replace("-", "–")}
                    <IconArrow size={13} />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/transparency" className="read-more" style={{ marginTop: 14 }}>
              ← All transparency reports
            </Link>
          </Reveal>
        </div>
      </div>
    </>
  );
}
