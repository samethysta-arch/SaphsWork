import { PageFrame } from "../components/FormoChrome";

const projects = [
  {title:"Default Accept",subtitle:"Driver app",year:"2026",href:"/work",image:"/project-covers/allocation-job-card.webp",alt:"Default Accept driver booking interface"},
  {title:"Prototype Masterfile in Code",subtitle:"AI Fluency",year:"2026",href:"/work/dax-design-library/",image:"/project-covers/dax-design-library.webp",alt:"Dax Design Library project cover"},
];

export default function Home() {
  return <PageFrame><main className="formo-page home-page">
    <section className="home-hero" data-scroll-reveal>
      <p className="eyebrow">✳ Based in Singapore, available for reallocation</p>
      <div className="home-intro"><h1>Product Design Lead with 8+ years experiences for mobility and delivery platforms, in Southeast Asia.</h1><p>Owns Grab&apos;s end-to-end booking experience: lifted job acceptance by +8.20pp and contributed to a ~0.23pp reduction in late orders. Prototypes in code, is piloting an PRD-to-handover loop, previously as Design Manager of Gojek&apos;s Driver Platform team</p><a href="/about">About me ↗</a></div>
    </section>
    <section className="selected-work" data-scroll-reveal><header><h2>Selected Work</h2><span>The work I’m proud of</span></header><div className="portfolio-grid">{projects.map((p)=><a className="portfolio-card" href={p.href} key={p.title}><div className="listing-project-meta"><h3>{p.title}</h3><span>{p.subtitle} <i aria-hidden="true">＋</i> {p.year}</span></div><div className="listing-project-media"><img src={p.image} alt={p.alt}/></div></a>)}</div></section>
    <section className="tools-section" data-scroll-reveal><header><h2>Tools</h2><span>My daily kits</span></header><div className="tools-grid">{[["figma.png","Figma"],["codex.png","Codex"],["maze.png","Maze"],["codex.png","Cursor"],["codex.png","ChatGPT"]].map(([img,label])=><div key={label}><img src={`/profile-assets/${img}`} alt=""/><span>{label}</span></div>)}</div></section>
  </main></PageFrame>;
}
