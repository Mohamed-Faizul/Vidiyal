import Link from "next/link";
import {
  IconMail,
  IconPhone,
  IconPin,
  IconClock,
  IconFacebook,
  IconLinkedin,
  IconYoutube,
  IconWhatsapp,
} from "./Icons";

const QUICK = [
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Awards & Achievements", href: "/awards" },
  { label: "Study & Reports", href: "/awards/studies" },
  { label: "News & Visitors", href: "/media" },
  { label: "Contact", href: "/contact" },
];

const TRANSPARENCY = [
  { label: "Annual Reports", href: "/transparency/annual/2025-26" },
  { label: "Audit Reports", href: "/transparency/audit/2025-26" },
  { label: "CPP & POSH Policy", href: "/transparency/cpp-posh" },
  { label: "Legal Registrations", href: "/about/registrations" },
  { label: "Donate / CSR", href: "/donate" },
];

const SOCIALS = [
  { href: "https://facebook.com/vidiyalngdo.theni", label: "Facebook", Icon: IconFacebook },
  { href: "https://www.linkedin.com/in/vidiyal-cfsi", label: "LinkedIn", Icon: IconLinkedin },
  { href: "https://www.youtube.com/@vidiyal386CFSI", label: "YouTube", Icon: IconYoutube },
  { href: "https://wa.me/919442996276", label: "WhatsApp", Icon: IconWhatsapp },
];

const BADGES = ["Reg. No. 3/86", "12A & 80G", "FCRA", "CSR00023095", "NGO Darpan"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container f-grid">
        <div className="f-brand">
          <div className="f-logo-row">
            <img src="/images/logo.png" alt="VIDIYAL CFSI logo" className="f-logo" width={58} height={58} />
            <div>
              <strong className="f-name">VIDIYAL CFSI</strong>
              <span className="f-sub">Centre for Social Interaction · Est. 1986</span>
            </div>
          </div>
          <p className="f-blurb">
            Mobilising poor and marginalised rural communities of Theni District since 1986 — through women&apos;s
            self-help groups, farmer producer companies, lifelong learning and climate-resilient agriculture.
          </p>
          <div className="f-social" aria-label="Social links">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="f-col">
          <h5>Quick Links</h5>
          <ul>
            {QUICK.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="f-col">
          <h5>Transparency</h5>
          <ul>
            {TRANSPARENCY.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="f-col f-contact">
          <h5>Get in Touch</h5>
          <ul className="f-contact-list">
            <li>
              <IconPin />
              <span>
                VIDIYAL CFSI (Centre for Social Interaction)
                <br />
                Rasingapuram (PO) – 625 528, Theni District, Tamil Nadu, India
              </span>
            </li>
            <li>
              <IconPhone />
              <span>
                <a href="tel:+919442996276">+91 94429 96276</a> ·{" "}
                <a href="tel:+919442996278">+91 94429 96278</a>
              </span>
            </li>
            <li>
              <IconMail />
              <span>
                <a href="mailto:vidiyalcso@gmail.com">vidiyalcso@gmail.com</a>
                <br />
                <a href="mailto:vidiyal386@gmail.com">vidiyal386@gmail.com</a>
              </span>
            </li>
            <li>
              <IconClock />
              <span>Office hours: 9:00 AM – 5:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container f-badges" aria-label="Registrations">
        {BADGES.map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>

      <div className="f-bottom">
        <div className="container f-bottom-inner">
          <span>© 2026 VIDIYAL CFSI · Centre for Social Interaction. All rights reserved.</span>
          <span className="f-bottom-links">
            <Link href="/contact">Privacy</Link>
            <Link href="/contact">Terms</Link>
            <a href="https://vidiyalngdo.org" target="_blank" rel="noopener noreferrer">
              Old site
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
