"use client";

import { useEffect, useRef, useState } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const layers = [
  { src: "hero-navigation.png", alt: "Navigation screen", className: "h1", depth: 11 },
  { src: "hero-manual.png", alt: "Manual accept screen", className: "h2", depth: 18 },
  { src: "hero-rider.png", alt: "Driver partner", className: "h3", depth: 9 },
  { src: "hero-drivers.png", alt: "Drivers beside a motorcycle", className: "h4", depth: 15 },
  { src: "hero-rear.png", alt: "Driver on the road", className: "h5", depth: 12 },
  { src: "hero-car.png", alt: "Job card in a car", className: "h6", depth: 20 },
  { src: "hero-dashboard.png", alt: "Driver app dashboard", className: "h7", depth: 14 },
];

export default function InteractiveCaseHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") setSelected((current) => current === null ? null : (current + layers.length - 1) % layers.length);
      if (event.key === "ArrowRight") setSelected((current) => current === null ? null : (current + 1) % layers.length);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const items = Array.from(hero.querySelectorAll<HTMLElement>("[data-parallax-depth]"));
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };
    let frame = 0;
    let active = true;

    const render = () => {
      if (active) {
        velocity.x = (velocity.x + (target.x - current.x) * 0.055) * 0.78;
        velocity.y = (velocity.y + (target.y - current.y) * 0.055) * 0.78;
        current.x += velocity.x;
        current.y += velocity.y;
        items.forEach((item) => {
          const depth = Number(item.dataset.parallaxDepth ?? 0);
          item.style.transform = `translate3d(${current.x * depth}px, ${current.y * depth}px, 0)`;
        });
      }
      frame = active ? window.requestAnimationFrame(render) : 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const onPointerLeave = () => { target.x = 0; target.y = 0; };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      hero.classList.toggle("motion-paused", !active);
      if (active && !frame) frame = window.requestAnimationFrame(render);
    }, { threshold: 0.01 });

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    observer.observe(hero);
    frame = window.requestAnimationFrame(render);

    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <section ref={heroRef} className="study-hero" aria-labelledby="case-title">
    <div className="hero-collage">
      {layers.map(({ src, alt, className, depth }, index) => <div key={src} className={`hero-layer ${className}`} data-parallax-depth={depth}>
        <button className="hero-image-button" type="button" onClick={() => setSelected(index)} aria-label={`Enlarge ${alt}`}>
          <img src={`${basePath}/work-assets/hero/${src}`} alt={alt} />
        </button>
      </div>)}
    </div>
    <h1 id="case-title">Default Accept</h1>
    <a className="hero-category" href="/#top">B O O K I N G&nbsp; EXPERIENCE&nbsp; REDESIGN</a>
    {selected !== null && <div className="job-card-lightbox hero-lightbox" role="dialog" aria-modal="true" aria-label={`${layers[selected].alt} image`} onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
      <button className="job-card-lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Close image viewer">×</button>
      <button className="job-card-lightbox-prev" type="button" onClick={() => setSelected((selected + layers.length - 1) % layers.length)} aria-label="Previous image">‹</button>
      <figure><img src={`${basePath}/work-assets/hero/${layers[selected].src}`} alt={layers[selected].alt} /><figcaption>{layers[selected].alt} · {selected + 1} of {layers.length}</figcaption></figure>
      <button className="job-card-lightbox-next" type="button" onClick={() => setSelected((selected + 1) % layers.length)} aria-label="Next image">›</button>
    </div>}
  </section>;
}
