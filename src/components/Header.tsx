"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import {
  IconChevron,
  IconStar,
  IconMail,
  IconPhone,
  IconPin,
  IconArrow,
  IconFacebook,
  IconLinkedin,
  IconYoutube,
  IconWhatsapp,
} from "./Icons";

type Sub = { label: string; href: string };
type Group = { title: string; items: Sub[] };
type NavItem = { label: string; href: string; items?: Sub[]; groups?: Group[]; mega?: boolean };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    items: [
      { label: "VIDIYAL Profile", href: "/about/profile" },
      { label: "Vision & Mission", href: "/about/vision" },
      { label: "Programme Strategies", href: "/about/strategies" },
      { label: "Our Belief", href: "/about/belief" },
      { label: "Our Team & Governing Board", href: "/about/team" },
      { label: "Legal Registrations", href: "/about/registrations" },
    ],
  },
  { label: "Our Work", href: "/work", mega: true },
  {
    label: "Awards",
    href: "/awards",
    items: [
      { label: "Awards", href: "/awards" },
      { label: "Achievements", href: "/awards/achievements" },
      { label: "Study & Reports", href: "/awards/studies" },
      { label: "Case Studies", href: "/awards/case-studies" },
    ],
  },
  {
    label: "Transparency",
    href: "/transparency",
    groups: [
      {
        title: "Annual Reports",
        items: [
          { label: "2025–26", href: "/transparency/annual/2025-26" },
          { label: "2024–25", href: "/transparency/annual/2024-25" },
          { label: "2023–24", href: "/transparency/annual/2023-24" },
        ],
      },
      {
        title: "Audit Reports",
        items: [
          { label: "2025–26", href: "/transparency/audit/2025-26" },
          { label: "2024–25", href: "/transparency/audit/2024-25" },
          { label: "2023–24", href: "/transparency/audit/2023-24" },
        ],
      },
    ],
  },
  {
    label: "Media",
    href: "/media",
    items: [
      { label: "Photo Gallery", href: "/media/gallery" },
      { label: "Video Gallery", href: "/media/videos" },
      { label: "In the News", href: "/media/news" },
      { label: "Visitors", href: "/media/visitors" },
      { label: "Newsletters", href: "/media/newsletters" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const MEGA: { title: string; links: Sub[] }[] = [
  {
    title: "Community Institutions",
    links: [
      { label: "Women SHGs – VIDIVELLI Federation", href: "/work/vidivelli" },
      { label: "VANAVIL Federation", href: "/work/vanavil" },
      { label: "Rural Community Development", href: "/work/rural-community" },
      { label: "Women Legal Conciliation Centre", href: "/work/legal-centre" },
      { label: "Youth & Skill Development", href: "/work/youth" },
    ],
  },
  {
    title: "Farmer Producer Companies",
    links: [
      { label: "Theni District Farmers Goat PC", href: "/work/goat-fpc" },
      { label: "Salamalai Horticulture Dev. FPCL", href: "/work/salamalai" },
      { label: "Mazhaithuli Livestock FPCL", href: "/work/mal-fpc" },
      { label: "Theni Consortium of FPCs (TCF)", href: "/work/tcf" },
    ],
  },
  {
    title: "Climate & Environment",
    links: [
      { label: "UNDP-GEF SGP Climate-Resilient Project", href: "/work/undp-sgp" },
      { label: "KVB CSR Dryland Agriculture", href: "/work/kvb-csr" },
      { label: "NABARD Watershed Programme", href: "/work/watershed" },
      { label: "Community Water Purification Plants", href: "/work/water" },
      { label: "Seed Production & Seed Bank", href: "/work/seed" },
    ],
  },
  {
    title: "Digital Learning",
    links: [
      { label: "Lifelong Learning for Farmers (L3F)", href: "/work/l3f" },
      { label: "MobiMOOC Courses", href: "/work/mobimoc" },
      { label: "BCA Capacity Building (NIBM)", href: "/work/nibm" },
      { label: "Open Educational Resources", href: "/work/oer" },
      { label: "ICT Kiosk & e-Governance", href: "/work/ict" },
    ],
  },
];

const SOCIALS = [
  { href: "https://facebook.com/vidiyalngdo.theni", label: "Facebook", Icon: IconFacebook },
  { href: "https://www.linkedin.com/in/vidiyal-cfsi", label: "LinkedIn", Icon: IconLinkedin },
  { href: "https://www.youtube.com/@vidiyal386CFSI", label: "YouTube", Icon: IconYoutube },
  { href: "https://wa.me/919442996278", label: "WhatsApp", Icon: IconWhatsapp },
];

export default function Header() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accIdx, setAccIdx] = useState(-1);
  const [lang, setLang] = useState<"en" | "ta">("en");
  const [dropClosed, setDropClosed] = useState(false);
  // close dropdown after selecting an option: blur removes :focus-within (which would re-open it)
  const closeDrop = (e: MouseEvent<HTMLAnchorElement>) => {
    setDropClosed(true);
    e.currentTarget.blur();
  };

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAccIdx(-1);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", mobileOpen);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("nav-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  const close = () => {
    setMobileOpen(false);
    setAccIdx(-1);
  };

  const onBrandClick = (e: MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      close();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ---------------- top contact bar ---------------- */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="tb-left">
            <a href="mailto:vidiyalcso@gmail.com" className="tb-item">
              <IconMail /> vidiyalcso@gmail.com
            </a>
            <a href="tel:+919442996278" className="tb-item tb-phone">
              <IconPhone /> +91 94429 96278
            </a>
            <span className="tb-item tb-addr">
              <IconPin /> Rasingapuram, Theni District, Tamil Nadu
            </span>
          </div>
          <div className="tb-right">
            <div className="tb-social" aria-label="Social links">
              {SOCIALS.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
            <div className="lang-switch" role="group" aria-label="Language">
              <button type="button" className={lang === "en" ? "active" : ""} onClick={() => setLang("en")}>
                English
              </button>
              <span className="lang-sep" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                lang="ta"
                className={lang === "ta" ? "active" : ""}
                onClick={() => setLang("ta")}
                title="தமிழ் பதிப்பு விரைவில்"
              >
                தமிழ்
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- main header ---------------- */}
      <header className={`site-header ${stuck ? "is-stuck" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="container header-inner">
          <Link href="/" className="brand" onClick={onBrandClick} aria-label="VIDIYAL CFSI — home">
            <img src="/images/logo.png" alt="" className="brand-logo" width={54} height={54} />
            <span className="brand-text">
              <strong>VIDIYAL CFSI</strong>
              <small>Centre for Social Interaction · Est. 1986</small>
              <span className="brand-ta" lang="ta">
                விடியல்
              </span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <ul className="nav-list">
              {NAV.map((item) => {
                const hasDrop = Boolean(item.items || item.groups);
                const hasMega = Boolean(item.mega);
                return (
                  <li
                    key={item.label}
                    className={`nav-item ${hasMega ? "has-mega" : hasDrop ? "has-drop" : ""} ${
                      isActive(item.href) ? "active" : ""
                    } ${dropClosed ? "drop-closed" : ""}`}
                    onMouseLeave={() => setDropClosed(false)}
                    onMouseEnter={() => setDropClosed(false)}
                  >
                    <Link href={item.href} className="nav-link" onClick={closeDrop}>
                      {item.label}
                      {(hasDrop || hasMega) && <IconChevron className="caret" size={13} />}
                    </Link>

                    {item.items && !item.mega && (
                      <div className="dropdown">
                        {item.items.map((s, i) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            className="dd-item"
                            onClick={closeDrop}
                            style={{ ["--i" as string]: i } as CSSProperties}
                          >
                            <span className="dd-dot" aria-hidden="true" />
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    )}

                    {item.groups && (
                      <div className="dropdown dd-groups">
                        {item.groups.map((g) => (
                          <div className="dd-group" key={g.title}>
                            <span className="dd-label">{g.title}</span>
                            {g.items.map((s, i) => (
                              <Link
                                key={s.href}
                                href={s.href}
                                className="dd-item"
                                onClick={closeDrop}
                                style={{ ["--i" as string]: i } as CSSProperties}
                              >
                                <span className="dd-dot" aria-hidden="true" />
                                {s.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                        <Link
                          href="/transparency/cpp-posh"
                          className="dd-item dd-sep"
                          onClick={closeDrop}
                          style={{ ["--i" as string]: 2 } as CSSProperties}
                        >
                          <span className="dd-dot" aria-hidden="true" />
                          CPP &amp; POSH Policy
                        </Link>
                      </div>
                    )}

                    {item.mega && (
                      <div className="mega">
                        <div className="mega-grid">
                          {MEGA.map((col, ci) => (
                            <div className="mega-col" key={col.title}>
                              <span className="mega-label">{col.title}</span>
                              {col.links.map((l, i) => (
                                <Link
                                  key={l.href}
                                  href={l.href}
                                  className="mega-item"
                                  onClick={closeDrop}
                                  style={{ ["--i" as string]: i + ci * 2 } as CSSProperties}
                                >
                                  <span className="dd-dot" aria-hidden="true" />
                                  {l.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                          <Link href="/work/undp-sgp" className="mega-feature" onClick={closeDrop}>
                            <span className="img-frame mf-frame">
                              <img
                                src="/images/prog-undp.jpg"
                                alt="UNDP–GEF SGP soil erosion mitigation work in Virudhunagar"
                                loading="lazy"
                              />
                            </span>
                            <span className="mf-kicker">Featured project</span>
                            <strong className="mf-title">UNDP–GEF SGP</strong>
                            <span className="mf-meta">1,315 farmers · 2,218.9 ha</span>
                            <span className="mf-link">
                              View project <IconArrow size={14} />
                            </span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <Link href="/donate" className="btn btn-gold btn-donate">
              <IconStar size={14} />
              <span>Donate Now</span>
            </Link>
            <button
              type="button"
              className={`burger ${mobileOpen ? "is-open" : ""}`}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* ---------------- mobile menu ---------------- */}
        <div className={`mobile-nav ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
          <div className="mobile-nav-inner">
            {NAV.map((item, idx) => {
              const hasChildren = Boolean(item.items || item.groups || item.mega);
              const isOpen = accIdx === idx;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`mn-link ${isActive(item.href) ? "active" : ""}`}
                    onClick={close}
                    tabIndex={mobileOpen ? 0 : -1}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div className={`mn-group ${isOpen ? "open" : ""}`} key={item.label}>
                  <button
                    type="button"
                    className="mn-head"
                    aria-expanded={isOpen}
                    onClick={() => setAccIdx(isOpen ? -1 : idx)}
                    tabIndex={mobileOpen ? 0 : -1}
                  >
                    {item.label}
                    <IconChevron className="mn-caret" size={16} />
                  </button>
                  <div className="mn-body">
                    <div className="mn-body-inner">
                      <Link href={item.href} className="mn-sub-link mn-overview" onClick={close} tabIndex={isOpen ? 0 : -1}>
                        Overview <IconArrow size={13} />
                      </Link>

                      {item.items?.map((s) => (
                        <Link key={s.href} href={s.href} className="mn-sub-link" onClick={close} tabIndex={isOpen ? 0 : -1}>
                          {s.label}
                        </Link>
                      ))}

                      {item.groups?.map((g) => (
                        <div className="mn-label-block" key={g.title}>
                          <span className="dd-label">{g.title}</span>
                          {g.items.map((s) => (
                            <Link key={s.href} href={s.href} className="mn-sub-link" onClick={close} tabIndex={isOpen ? 0 : -1}>
                              {s.label}
                            </Link>
                          ))}
                        </div>
                      ))}

                      {item.mega &&
                        MEGA.map((col) => (
                          <div className="mn-label-block" key={col.title}>
                            <span className="dd-label">{col.title}</span>
                            {col.links.map((l) => (
                              <Link key={l.href} href={l.href} className="mn-sub-link" onClick={close} tabIndex={isOpen ? 0 : -1}>
                                {l.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              );
            })}

            <Link href="/donate" className="btn btn-gold mn-donate" onClick={close}>
              <IconStar size={14} /> Donate Now
            </Link>
            <div className="mn-meta">
              vidiyalcso@gmail.com · +91 94429 96278
              <br />
              Rasingapuram, Theni District, Tamil Nadu
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
