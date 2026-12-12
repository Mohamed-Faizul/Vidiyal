"use client";

import { useCallback, useEffect, useState } from "react";
import SmartImage from "../SmartImage";
import { IconArrow, IconChevron } from "../Icons";

export type GalleryItem = { src: string; caption: string; alt?: string };

/**
 * Photo grid with a click-to-zoom lightbox (arrow keys + buttons).
 */
export default function GalleryGrid({ items, columns = 3 }: { items: GalleryItem[]; columns?: 2 | 3 | 4 }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) => setOpen((i) => (i === null ? null : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <div className={`gallery-grid cols-${columns}`}>
        {items.map((item, i) => (
          <button
            type="button"
            className="gallery-cell"
            key={item.src + i}
            onClick={() => setOpen(i)}
            aria-label={`View photo: ${item.caption}`}
          >
            <span className="gallery-media">
              <SmartImage src={item.src} alt={item.alt ?? item.caption} ratio="4 / 3" className="gallery-frame" />
              <span className="gallery-zoom" aria-hidden="true">
                ＋
              </span>
            </span>
            <span className="gallery-cap">{item.caption}</span>
          </button>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button type="button" className="lb-close" onClick={close} aria-label="Close">
            ×
          </button>
          <button
            type="button"
            className="lb-nav lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photo"
          >
            <IconChevron size={22} style={{ transform: "rotate(90deg)" }} />
          </button>
          <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
            <img src={items[open].src} alt={items[open].alt ?? items[open].caption} />
            <figcaption>
              {items[open].caption}
              <span className="lb-count">
                {open + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lb-nav lb-next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next photo"
          >
            <IconChevron size={22} style={{ transform: "rotate(-90deg)" }} />
          </button>
        </div>
      )}
    </>
  );
}


