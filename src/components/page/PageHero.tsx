import Link from "next/link";
import type { ReactNode } from "react";
import { IconChevron } from "../Icons";

type Crumb = { label: string; href?: string };

export default function PageHero({
  tag,
  title,
  lead,
  crumbs,
  children,
}: {
  tag: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <span className="ph-sweep" aria-hidden="true" />
      <span className="ph-glow" aria-hidden="true" />
      <div className="container ph-inner">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c, i) => (
            <span key={c.label + i} className="bc-item">
              <IconChevron size={13} style={{ transform: "rotate(-90deg)" }} />
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <span className="ph-tag">{tag}</span>
        <h1>{title}</h1>
        {lead && <p className="ph-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
