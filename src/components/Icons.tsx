import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function IconChevron({ size = 16, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconArrow({ size = 16, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function IconMail({ size = 15, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function IconPhone({ size = 15, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3a2.5 2.5 0 0 1-2.7 2.5A17.5 17.5 0 0 1 4 5.7 2.5 2.5 0 0 1 6.5 3Z" />
    </svg>
  );
}

export function IconPin({ size = 15, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function IconClock({ size = 15, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconStar({ size = 15, ...p }: P) {
  return (
    <svg {...base(size)} fill="currentColor" stroke="none" {...p}>
      <path d="M12 2.6l2.8 5.7 6.3.9-4.55 4.45 1.08 6.27L12 16.94l-5.63 2.98 1.08-6.27L2.9 9.2l6.3-.9L12 2.6Z" />
    </svg>
  );
}

export function IconTrophy({ size = 22, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4.5a0 0 0 0 0 0 0c0 2.5 1.2 4 3 4.5M17 6h2.5c0 2.5-1.2 4-3 4.5" />
      <path d="M12 14v3" />
      <path d="M8.5 20h7" />
      <path d="M10 17h4l.5 3h-5l.5-3Z" />
    </svg>
  );
}

export function IconMenu({ size = 22, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/* ---------- focus-area icons ---------- */

export function IconWomen({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="7.5" r="3.2" />
      <path d="M6.2 20c.4-3.4 2.7-5.6 5.8-5.6s5.4 2.2 5.8 5.6" />
      <path d="M9.4 15.2 12 12.4l2.6 2.8" />
    </svg>
  );
}

export function IconAgri({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 21V9" />
      <path d="M12 12c-3.5 0-5.5-2-5.5-5.5C10 6.5 12 8.5 12 12Z" />
      <path d="M12 9.5c0-3 1.8-5 4.8-5C16.8 7.5 15 9.5 12 9.5Z" />
      <path d="M12 16c-2.6 0-4.2-1.5-4.2-4 2.6 0 4.2 1.5 4.2 4Z" />
      <path d="M4 21h16" />
    </svg>
  );
}

export function IconEnv({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 21v-5.5" />
      <path d="M12 15.5 7.5 12V8.5L12 5l4.5 3.5V12L12 15.5Z" />
      <path d="M4 21h16" />
      <path d="M8.5 8.5 7 7M15.5 8.5 17 7" />
    </svg>
  );
}

export function IconHealth({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
      <path d="M8.5 11.5h2l1-2 1.5 4 1-2h1.5" />
    </svg>
  );
}

export function IconLegal({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 4v16" />
      <path d="M7 20h10" />
      <path d="M5 8h14" />
      <path d="M5 8 2.5 13h5L5 8Z" />
      <path d="M19 8l-2.5 5h5L19 8Z" />
      <circle cx="12" cy="4.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconEdu({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 7.5C10.5 6 8 5.2 4.5 5.5v12C8 17.2 10.5 18 12 19.5c1.5-1.5 4-2.3 7.5-2v-12C16 5.2 13.5 6 12 7.5Z" />
      <path d="M12 7.5v12" />
      <path d="M7.5 9.5c1.2-.2 2.3-.1 3.2.3M13.3 9.8c.9-.4 2-.5 3.2-.3" />
    </svg>
  );
}

export function IconSocialCap({ size = 28, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <circle cx="12" cy="5.5" r="2.4" />
      <circle cx="5.5" cy="17" r="2.4" />
      <circle cx="18.5" cy="17" r="2.4" />
      <path d="M10.4 7.4 7 14.8M13.6 7.4 17 14.8M7.9 17h8.2" />
    </svg>
  );
}

/* ---------- social ---------- */

export function IconFacebook({ size = 16, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v1.8H8V11h2.5v8H14v-8h2.6l.4-2.5H14Z" />
    </svg>
  );
}

export function IconLinkedin({ size = 16, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M4.5 8.8H7.4V19H4.5V8.8ZM6 3.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4ZM9.5 8.8h2.8v1.4h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7V19h-2.9v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V19H9.5V8.8Z" />
    </svg>
  );
}

export function IconYoutube({ size = 16, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export function IconWhatsapp({ size = 16, ...p }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.2.2-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4 0-.5.1-.7l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.7a12 12 0 0 0 4.6 4.3c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}
