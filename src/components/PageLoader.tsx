"use client";

import { useEffect, useRef, useState } from "react";

const MIN_MS = 1650; // minimum time the loader stays visible
const MAX_MS = 5000; // safety cap so slow image loads never trap the loader

/**
 * Brand intro / loading screen: warm cream backdrop, the VIDIYAL lamp
 * breathing with soft light rings, wordmark, and a filling progress bar.
 * Fades away once the page is ready (or after MAX_MS).
 */
export default function PageLoader() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.classList.add("is-loading");

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      const elapsed = Date.now() - startRef.current;
      const wait = reduce ? 150 : Math.max(0, MIN_MS - elapsed);

      window.setTimeout(() => {
        setPhase("hide");
        document.body.classList.remove("is-loading");
        document.body.classList.add("site-loaded");
        window.setTimeout(() => setPhase("gone"), 750);
      }, wait);
    };

    const safety = window.setTimeout(finish, MAX_MS);

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(safety);
      document.body.classList.remove("is-loading");
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`page-loader ${phase === "hide" ? "is-hiding" : ""}`}
      role="status"
      aria-label="Loading VIDIYAL website"
    >
      <div className="pl-glow" aria-hidden="true" />
      <div className="pl-badge">
        <span className="pl-ring r1" aria-hidden="true" />
        <span className="pl-ring r2" aria-hidden="true" />
        <img src="/images/logo.png" alt="" className="pl-logo" />
      </div>
      <div className="pl-word">
        <span className="pl-title">VIDIYAL CFSI</span>
        <span className="pl-sub">Centre for Social Interaction · Est. 1986</span>
        <span className="pl-ta" lang="ta">
          விடியல் · உதவி செய்ய உதவுவோம்
        </span>
      </div>
      <div className="pl-bar" aria-hidden="true">
        <span className="pl-bar-fill" />
      </div>
    </div>
  );
}
