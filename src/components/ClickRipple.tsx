"use client";

import { useEffect } from "react";

/**
 * Global click-ripple effect for buttons and interactive cards.
 * Creates a small expanding circle at the exact click point.
 */
export default function ClickRipple() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest(".btn, .focus-card, .m-box, .news-card") as HTMLElement | null;
      if (!el || el.style.position === "fixed") return;

      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2.2;
      const span = document.createElement("span");
      span.className = "ripple";
      span.style.width = `${size}px`;
      span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      el.appendChild(span);
      span.addEventListener("animationend", () => span.remove(), { once: true });
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}
