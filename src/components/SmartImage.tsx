"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ratio?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Image with a soft blur-to-sharp fade-in once loaded (shimmer placeholder
 * while loading). Parent cards can add their own hover-zoom rules.
 */
export default function SmartImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  ratio,
  caption,
  priority = false,
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);

  const frame = (
    <div
      className={`img-frame ${loaded ? "is-loaded" : ""} ${className}`}
      style={ratio ? ({ aspectRatio: ratio } as CSSProperties) : undefined}
    >
      <span className="img-shimmer" aria-hidden="true" />
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={imgClassName}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );

  if (caption) {
    return (
      <figure className="img-figure">
        {frame}
        <figcaption>{caption}</figcaption>
      </figure>
    );
  }

  return frame;
}
