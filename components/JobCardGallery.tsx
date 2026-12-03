"use client";

import { useEffect, useState } from "react";
import { jobCards as cards } from "../app/work/caseStudyContent";

export default function JobCardGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const close = () => setSelected(null);
  const move = (direction: number) => setSelected((current) => current === null ? null : (current + direction + cards.length) % cards.length);

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return <>
    <div className="comparison-scroll" role="region" aria-label="Job card variant comparison" tabIndex={0}>
      <table className="variant-table">
        <thead><tr><th aria-label="Comparison"></th>{cards.map((card, index) => <th key={card.label}>
          <button className="job-card-thumb" type="button" onClick={() => setSelected(index)} aria-label={`Enlarge ${card.label} job card`}>
            <img src={card.src} alt={`${card.label} job card`} />
          </button><span>{card.label.toUpperCase()}</span>
        </th>)}</tr></thead>
        <tbody>
          <tr><th>Expandability</th><td>Full page</td><td>Compact</td><td>Expandable</td></tr>
          <tr><th>Ignore effect</th><td>Auto-reject</td><td>Auto-accept</td><td>Auto-accept</td></tr>
          <tr><th>Reject effect</th><td>Penalty applied</td><td>Free cancel</td><td>Penalty applied</td></tr>
        </tbody>
      </table>
    </div>
    {selected !== null && <div className="job-card-lightbox" role="dialog" aria-modal="true" aria-label={`${cards[selected].label} job card image`} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <button className="job-card-lightbox-close" onClick={close} aria-label="Close image viewer">×</button>
      <button className="job-card-lightbox-prev" onClick={() => move(-1)} aria-label="Previous screenshot">‹</button>
      <figure><img src={cards[selected].src} alt={`${cards[selected].label} job card`} /><figcaption>{cards[selected].label} · {selected + 1} of {cards.length}</figcaption></figure>
      <button className="job-card-lightbox-next" onClick={() => move(1)} aria-label="Next screenshot">›</button>
    </div>}
  </>;
}
