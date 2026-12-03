"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  alertFindings,
  caseCopy,
  caseImages,
  impact,
  jobCards,
  marketExperiments,
  nextSteps,
  researchFindingImages,
  researchFindings,
  researchObjectives,
  timeoutReasons,
  usabilityCriteria,
} from "../app/work/caseStudyContent";
import styles from "./DefaultAcceptPresentation.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${basePath}${path}`;

const slides = [
  { id: "problem", chapter: "Problem and goal", title: "Why shifting to Default Accept?" },
  { id: "goal", chapter: "Problem and goal", title: "Goal" },
  { id: "solution", chapter: "Solution and modular card", title: "Modularization for Job Card" },
  { id: "pre-launch-research", chapter: "Pre-launch research", title: "Research" },
  { id: "pre-launch-findings", chapter: "Pre-launch research", title: "Key findings" },
  { id: "experiment-impact", chapter: "Experiment impact", title: "First Experiment Impact" },
  { id: "post-launch-research", chapter: "Post-launch findings", title: "Post-experiment Evaluative Research" },
  { id: "timeout", chapter: "Post-launch findings", title: "What contributed to post-acceptance cancellations and DIPC?" },
  { id: "alert-timer", chapter: "Post-launch findings", title: "Key insights" },
  { id: "alert-design", chapter: "Design changes", title: "Alert concept" },
  { id: "turbo-design", chapter: "Design changes", title: "Design changes for Auto-Accept (Turbo)" },
  { id: "whats-next", chapter: "What’s next", title: "What’s next" },
] as const;

type SlideId = (typeof slides)[number]["id"];

function Picture({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img className={`${styles.picture} ${className}`} src={asset(src)} alt={alt} loading="eager" decoding="async" />;
}

function ScreenContent({ id }: { id: SlideId }) {
  switch (id) {
    case "problem":
      return <div className={styles.split}>
        <div className={styles.copyStack}><p className={styles.lead}>{caseCopy.existingOffer}</p><p>{caseCopy.reusableBlocks}</p></div>
        <Picture src={caseImages.initialDesign} alt="Manual and Auto-Accept job cards for a multi-stop booking" className={styles.portrait} />
      </div>;
    case "goal":
      return <div className={styles.goalLayout}>
        <p className={styles.goalStatement}>{caseCopy.goal}</p>
        <p>{caseCopy.earlierExperiment}</p>
        <div className={styles.marketGrid}>{marketExperiments.map(({ flag, country, title, detail }) => <article className={styles.marketCard} key={country}>
          <img src={asset(flag)} alt={country} /><strong>{title}</strong><small>{detail}</small>
        </article>)}</div>
      </div>;
    case "solution":
      return <div className={styles.solutionLayout}>
        <div className={styles.solutionCopy}><p className={styles.lead}>{caseCopy.solution}</p><p>{caseCopy.modular}</p></div>
        <div className={styles.jobCards}>{jobCards.map(({ src, label }) => <figure key={label}><Picture src={src} alt={`${label} job card`} /><figcaption>{label}</figcaption></figure>)}</div>
      </div>;
    case "pre-launch-research":
      return <div className={styles.split}>
        <div className={styles.researchCopy}>
          <div><h2>Objective</h2><p>{researchObjectives[0]}</p></div>
          <div><h2>Usability</h2><ul>{usabilityCriteria.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <Picture src={caseImages.participants} alt="Research participants" className={styles.researchImage} />
      </div>;
    case "pre-launch-findings":
      return <div className={styles.findingGrid}>{researchFindings.map(([title, detail], index) => <article className={styles.findingCard} key={title}>
        <Picture src={researchFindingImages[index]} alt="" className={styles.findingIcon} /><h2>{title}</h2><p>{detail}</p>
      </article>)}</div>;
    case "experiment-impact":
      return <div className={styles.impactLayout}>
        <p className={styles.impactIntro}>{caseCopy.impactIntro}</p>
        <div className={styles.impactGrid}>{impact.map(([symbol, title, detail]) => <article className={styles.impactCard} key={title}>
          <span aria-hidden="true">{symbol}</span><div><h2>{title}</h2><p>{detail}</p></div>
        </article>)}</div>
        <Picture src={caseImages.impactChart} alt="Default Accept post-release impact chart" className={styles.impactChart} />
      </div>;
    case "post-launch-research":
      return <div className={styles.postResearchLayout}>
        <p className={styles.postResearchIntro}>{caseCopy.postLaunchObjective}</p>
        <div className={styles.methodGrid}>
          <article><img src={asset("/work-assets/rebot-agent.png")} alt="Rebot research assistant" /><div><h2>Rebot (AI-Robo-Call)</h2><p>{caseCopy.rebot}</p><small>Palembang: 178 · Semarang: 56</small></div></article>
          <article><img src={asset("/work-assets/microphone.png")} alt="" /><div><h2>Focus group discussions (FGD)</h2><p>{caseCopy.focusGroups}</p><small>Palembang: 6 · Semarang: 6</small></div></article>
        </div>
        <p className={styles.sentiment}>{caseCopy.sentiment}</p>
      </div>;
    case "timeout":
      return <div className={styles.timeoutLayout}>
        <p className={styles.lead}>{caseCopy.timeout}</p>
        <Picture src={caseImages.timeoutAccept} alt="Timeout acceptance" className={styles.wideChart} />
        <div><h2>Main reasons for timeout acceptance mostly something out of our control:</h2><ul className={styles.reasonGrid}>{timeoutReasons.map((reason) => <li key={reason}>{reason}</li>)}</ul></div>
      </div>;
    case "alert-timer":
      return <div className={styles.alertLayout}>
        <Picture src={caseImages.alertTimer} alt="Default Accept alert and timer" className={styles.wideChart} />
        <div className={styles.alertGrid}>{alertFindings.map(({ title, detail }) => <article key={title}><h2>{title}</h2><p>{detail}</p></article>)}</div>
      </div>;
    case "alert-design":
      return <div className={styles.split}>
        <p className={styles.lead}>{caseCopy.alertDesign}</p>
        <Picture src={caseImages.alertConcept} alt="Default Accept alert behavior on Android and iOS" className={styles.portrait} />
      </div>;
    case "turbo-design":
      return <div className={styles.turboLayout}>
        <p className={styles.lead}>{caseCopy.turboDesign}</p>
        <Picture src={caseImages.variants} alt="Default Accept designs for non-Turbo and Turbo drivers" className={styles.turboImage} />
      </div>;
    case "whats-next":
      return <div className={styles.split}>
        <Picture src={caseImages.whatsNext} alt="Default Accept next phase" className={styles.nextImage} />
        <div className={styles.nextCopy}><p className={styles.lead}>{caseCopy.nextLead}</p><p>{caseCopy.nextContext}</p><ol>{nextSteps.map((step) => <li key={step}>{step}</li>)}</ol></div>
      </div>;
  }
}

function indexFromHash() {
  const id = window.location.hash.slice(1);
  return slides.findIndex((slide) => slide.id === id);
}

export default function DefaultAcceptPresentation() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const slide = slides[active];

  const goTo = useCallback((index: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    setActive(next);
    window.history.replaceState(null, "", `#${slides[next].id}`);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const index = indexFromHash();
      setActive(index < 0 ? 0 : index);
    };
    syncFromHash();
    setReady(true);
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return;
      if (event.key === "ArrowRight") { event.preventDefault(); goTo(active + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); goTo(active - 1); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, goTo]);

  useEffect(() => { if (stageRef.current) stageRef.current.scrollTop = 0; }, [active]);

  return <main className={styles.shell} data-ready={ready}>
    <header className={styles.topbar}>
      <span>Default Accept</span>
      <a href={`${basePath}/work/`}>Back to full case study <span aria-hidden="true">↗</span></a>
    </header>
    <div className={styles.stage} ref={stageRef}>
      <section className={styles.slide} key={slide.id} aria-labelledby="presentation-slide-title">
        <div className={styles.slideHeader}>{slide.chapter !== slide.title && <span>{slide.chapter}</span>}<h1 id="presentation-slide-title">{slide.title}</h1></div>
        <div className={styles.slideBody}><ScreenContent id={slide.id} /></div>
      </section>
    </div>
    <nav className={styles.controls} aria-label="Presentation navigation">
      <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0}>← <span>Previous</span></button>
      <span className={styles.counter} aria-label={`Screen ${active + 1} of ${slides.length}`}>{String(active + 1).padStart(2, "0")} <i aria-hidden="true" /> {String(slides.length).padStart(2, "0")}</span>
      <button type="button" onClick={() => goTo(active + 1)} disabled={active === slides.length - 1}><span>Next</span> →</button>
    </nav>
    {ready && <span className={styles.screenReaderStatus} role="status" aria-live="polite">Screen {active + 1} of {slides.length}: {slide.title}</span>}
  </main>;
}
