import { PageFrame } from "../../components/FormoChrome";

export const metadata = { title: "About", description: "About Saphira Amethysta, Product Design Lead in Singapore." };

const experience = [
  { company: "Grab", mark: "grab.png", dates: "2024 – Current", title: "Product Designer Lead", details: [
    "Designed Default Accept, rethinking how drivers accept jobs, and standardised several job-card variants into one modular block system; tested comprehension with Singapore drivers before launch in Indonesia, where acceptance rate rose +8.20pp in Semarang and +3.43pp in Palembang.",
    "Piloting an AI-assisted, agentic ‘L3’ design loop that takes a PRD to Figma flows to engineering handover specs, with human review at each step to keep output consistent and design quality intact.",
    "Built a reusable prototyping library for AI-assisted prototyping (Cursor, Codex), so new prototypes start from consistent, shared building blocks rather than from scratch.",
  ] },
  { company: "Gojek", mark: "gojek.png", dates: "2023–2024", title: "Design Manager", details: [
    "Led the Design Driver Platform team, including the Supply, Benefits and Quality groups, and Fulfilment.",
    "Managed 4 Product Designers, ensuring they had the resources and support to execute their tasks.",
    "Worked with cross-functional stakeholders to facilitate OKR planning workshops and develop a design and research roadmap aligned with company strategy.",
  ] },
  { company: "Gojek", mark: "gojek.png", dates: "2018–2023", title: "UX Designer Lead", details: [
    "Led the Driver Quality stream within the Driver Platform team.",
    "Designed and delivered financial products for drivers, contributing to a 5.5% MTU improvement for the Benefits program in Apr ’22.",
    "Spearheaded a designer-driven redesign of the Driver App homescreen and wayfinding. Released in Nov ’21 in Indonesia and Jan ’22 in Singapore; satisfaction improved 20% in Singapore and 4% in Indonesia.",
  ] },
  { company: "Tokopedia", mark: "", dates: "2016–2018", title: "UX Designer", details: [
    "Collaborated with the research team to conduct user research, and created wireframes and visual designs for the Logistics and Transaction teams.",
  ] },
];

const awards = [
  ["Contributed UI design for an ML-assisted image validation system for deliveries", "Invention approved by Grab’s Patent Office for patent filing · 2026"],
  ["Best Design Experience, Adobe Creative Jam", "Issued by Adobe × GOJEK · 2024"],
  ["Silver Award, International Student Joint Capstone Design (I-CAPS)", "Issued by Chonbuk University in collaboration with Universiti Kebangsaan Malaysia · 2014"],
  ["Exhibitor, IFEX", "Issued by Indonesia International Furniture Expo · 2014"],
];

export default function AboutPage() {
  return <PageFrame><main className="formo-page info-page about-page">
    <header className="about-intro" data-scroll-reveal>
      <p>Saphira Z Amethysta</p><span>Product Designer Lead</span>
      <h1>Product Design Lead with 8+ years designing experiences for mobility and delivery platforms at Grab and Gojek</h1>
      <p className="about-summary">Currently owns Grab’s end-to-end booking experience: lifted job acceptance by +8.20pp and contributed to a ~0.23pp reduction in late orders. Prototypes in code, is piloting a PRD-to-handover loop, previously as Design Manager of Gojek’s Driver Platform team.</p>
    </header>
    <section className="about-section" data-scroll-reveal>
      <header className="about-section-label"><h2>＋ Work Experience</h2><p>What I do</p></header>
      <div className="about-experience-grid">{experience.map((job) => <article className="about-job" data-scroll-reveal key={`${job.company}-${job.title}`}>
        <header>{job.mark ? <img src={`/profile-assets/${job.mark}`} alt=""/> : <span className="about-job-mark-placeholder" aria-hidden="true"/>}<span>{job.dates}</span><b>{job.company}</b><strong>{job.title}</strong></header>
        <ul>{job.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
      </article>)}</div>
    </section>
    <section className="about-section about-education" data-scroll-reveal>
      <header className="about-section-label"><h2>＋ Education</h2><p>Where I&apos;ve been</p></header>
      <div className="about-education-rows"><article><div><b>M.Eng Design Science</b><span>Chiba University (千葉大学), Japan</span></div><time>2014 – 2016</time></article><article><div><b>Industrial Design Major</b><span>Institute of Technology Bandung</span></div><time>2010 – 2014</time></article></div>
    </section>
    <section className="about-section about-awards" data-scroll-reveal>
      <header className="about-section-label"><h2>＋ Awards</h2><p>Recognition</p></header>
      <div className="about-awards-grid">{awards.map(([title, detail]) => <article key={title}><b>{title}</b><span>{detail}</span></article>)}</div>
    </section>
  </main></PageFrame>;
}
