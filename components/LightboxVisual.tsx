"use client";

import { useEffect, useState } from "react";

type Props = { src: string; alt: string; className?: string };

export default function LightboxVisual({ src, alt, className = "" }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return <>
    <button className={`lightbox-visual-trigger ${className}`} type="button" onClick={() => setOpen(true)} aria-label={`Enlarge ${alt}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </button>
    {open && <div className="job-card-lightbox participant-lightbox" role="dialog" aria-modal="true" aria-label={`${alt} enlarged`} onClick={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <button className="job-card-lightbox-close" type="button" onClick={() => setOpen(false)} aria-label="Close image viewer">×</button>
      <figure><img src={src} alt={alt} /><figcaption>{alt}</figcaption></figure>
    </div>}
  </>;
}
