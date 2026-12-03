import type { Metadata } from "next";
import InteractiveCaseHero from "../../components/InteractiveCaseHero";
import CaseChapterNav from "../../components/CaseChapterNav";
import JobCardGallery from "../../components/JobCardGallery";
import LightboxVisual from "../../components/LightboxVisual";
import { PageFrame } from "../../components/FormoChrome";
import {
  alertFindings,
  caseCopy,
  caseImages,
  impact,
  marketExperiments,
  metrics,
  nextSteps,
  principles,
  researchFindingImages,
  researchFindings,
  researchObjectives,
  timeoutReasons,
  usabilityCriteria,
} from "./caseStudyContent";
import presentationStyles from "../../components/DefaultAcceptPresentation.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${basePath}${path}`;

export const metadata: Metadata = {
  title: "Default Accept — Driver Experience Case Study",
  description: "How Default Accept changed driver booking acceptance, what research revealed, and how the rollout affected marketplace outcomes.",
  alternates: { canonical: "/work/" },
};

function Visual({ src, alt, className = "", reveal = false }: { src: string; alt: string; className?: string; reveal?: boolean }) {
  return <img className={`study-visual ${className}`} src={asset(src)} alt={alt} loading="lazy" decoding="async" data-scroll-reveal={reveal ? true : undefined} />;
}

function NumberedList({ items }: { items: string[] }) {
  return <ol className="study-numbered-list">{items.map((item, index) => <li key={item}><span aria-hidden="true">{index + 1}</span>{item}</li>)}</ol>;
}

export default function WorkPage() {
  return <PageFrame showHeader={false}><main className="work-html">
    <CaseChapterNav />
    <a className={presentationStyles.presentButton} href={`${basePath}/work/present/`}>Present <span aria-hidden="true">↗</span></a>
    <InteractiveCaseHero />

    <article className="study-content">
      <section className="study-section overview-section" id="overview">
        <h2 data-scroll-reveal>Overview</h2>
        <p className="overview-lead" data-scroll-reveal>A job card is the offer a Grab driver sees when a booking comes in. In Manual Accept, the offer expired if the driver didn’t respond. In Auto-Accept, the booking was accepted when the countdown ended. In H2 2026, we explored a third option that combined automatic acceptance with the ability to decline. We called it Default Accept.</p>
        <div className="overview-rows" aria-label="Case study overview">
          <div className="overview-row" data-scroll-reveal>
            <strong>Problem statement</strong>
            <NumberedList items={[
              "Job Card worked differently across modes.",
              "Manual Accept encouraged cherry-picking, weakening marketplace fulfilment. Less attractive bookings were more likely to pass to drivers using Auto-Accept, and passengers could wait longer for pickup.",
              "An earlier positive city-level experiment gave us evidence to explore shifting from Manual Accept.",
            ]} />
          </div>
          <div className="overview-row" data-scroll-reveal>
            <strong>Solution</strong>
            <p>{caseCopy.solution}</p>
          </div>
          <div className="overview-row" data-scroll-reveal>
            <strong>How we tested it</strong>
            <NumberedList items={["On-road usability testing.", "AI-assisted post-evaluation survey."]} />
          </div>
          <div className="overview-row" data-scroll-reveal>
            <strong>Result</strong>
            <p>Released in nine cities, and graded strong everywhere. Across the eight-week Indonesia pilots in Semarang, Palembang, and Mataram, Manual Accept effective acceptance rate rose by about 13 percentage points while marketplace fulfilment remained stable. The eight-week pilots in Chiang Mai and Chonburi showed consistent week-on-week improvement in fulfilment.</p>
          </div>
          <div className="overview-row" data-scroll-reveal>
            <strong>Role</strong>
            <p>Lead designer and researcher: defined the experience, led on-road prototype testing, and used AI-assisted research workflows to analyse findings and guide design decisions.</p>
          </div>
        </div>
      </section>

      <section className="study-section" id="why-default-accept">
        <h2 data-scroll-reveal>Why shifting to Default Accept?</h2>
        <h3 data-scroll-reveal className="numbered-heading"><span>01</span> The existing offer experience</h3>
        <div className="background-feature" data-scroll-reveal>
          <Visual src={caseImages.initialDesign} alt="Manual and Auto-Accept job cards for a multi-stop booking" className="initial-design-visual" />
          <div className="background-copy">
            <p>{caseCopy.existingOffer}</p>
            <p>{caseCopy.reusableBlocks}</p>
          </div>
        </div>

        <h3 data-scroll-reveal className="subsection-title">What we saw in the marketplace</h3>
        <p data-scroll-reveal>Drivers using Turbo with New Auto-Accept were more productive, with higher trips per online hour. In H1 2026, Turbo users accounted for 57% of online hours and 67% of rides.</p>
        <p data-scroll-reveal>Manual Accept created a different pattern. When drivers accepted selectively, less attractive offers were more likely to reach drivers on Auto-Accept. That could leave Auto-Accept drivers with a less desirable mix of bookings and increase the time passengers waited for pickup.</p>

        <h3 data-scroll-reveal className="numbered-heading"><span>02</span> An earlier Auto-Accept experiment</h3>
        <p data-scroll-reveal>{caseCopy.earlierExperiment}</p>
        <div className="market-list" data-scroll-reveal>
          {marketExperiments.map(({ flag, country, title, detail }) => <div key={country}><img src={asset(flag)} alt={country} /><span><b>{title}</b><small>{detail}</small></span></div>)}
        </div>
      </section>

      <section className="study-section goal-section" id="goal">
        <div className="goal-copy" data-scroll-reveal>
          <h2><span aria-hidden="true">＋</span> Goal</h2>
          <p className="goal-statement">{caseCopy.goal}</p>
        </div>
        <div className="metric-grid" data-scroll-reveal>{metrics.map(([title, text], i) => <div className="metric-item" key={title}><i>{i + 1}</i><span><b>{title}</b><small>{text}</small></span></div>)}</div>
      </section>

      <section className="study-section" id="concept">
        <h2 data-scroll-reveal>Concept</h2>
        <h3 data-scroll-reveal className="numbered-heading"><span>01</span> Design principles</h3>
        <p data-scroll-reveal>Drivers need enough information and control to make safe, informed decisions, especially while driving. However, Manual Accept makes it easier to cherry-pick jobs, which harms fulfilment and marketplace health. The challenge was to introduce automatic acceptance without making drivers feel that control had been removed unfairly.</p>
        <div data-scroll-reveal><NumberedList items={principles} /></div>

        <h3 data-scroll-reveal className="numbered-heading"><span>02</span> Modularization for Job Card</h3>
        <p data-scroll-reveal>{caseCopy.modular}</p>
        <JobCardGallery />
      </section>

      <section className="study-section" id="research">
        <h2 data-scroll-reveal>Research</h2>
        <div className="research-layout">
          <div className="research-row" data-scroll-reveal>
            <div className="research-row-title" role="heading" aria-level={3}><span>01</span> Objective</div>
            <NumberedList items={researchObjectives} />
          </div>
          <div className="research-row" data-scroll-reveal>
            <div className="research-row-title" role="heading" aria-level={3}><span>02</span> Usability</div>
            <NumberedList items={usabilityCriteria} />
          </div>
          <div className="research-row" data-scroll-reveal>
            <div className="research-row-title" role="heading" aria-level={3}><span>03</span> Success signals</div>
            <p>Drivers can explain auto-accept behaviour without help, distinguish Turbo benefits from Default Accept limitations, identify policy consequences and recovery states, and see tangible earnings or operational benefits in keeping Turbo.</p>
          </div>
          <div className="research-row" data-scroll-reveal>
            <div className="research-row-title" role="heading" aria-level={3}><span>04</span> Participants</div>
            <LightboxVisual src={asset(caseImages.participants)} alt="Research participants" className="participants-visual" />
          </div>
        </div>
        <h3 className="subsection-title" data-scroll-reveal>Key findings</h3>
        <div className="finding-grid">{researchFindings.map(([title, text], i) => <div data-scroll-reveal key={title}><img src={asset(researchFindingImages[i])} alt=""/><h4>{title}</h4><p>{text}</p></div>)}</div>
      </section>

      <section className="study-section" id="impact">
        <div className="impact-overview" data-scroll-reveal>
          <div className="impact-copy">
            <h2 className="impact-kicker"><span aria-hidden="true">＋</span> First Experiment Impact</h2>
            <p className="impact-intro">{caseCopy.impactIntro}</p>
          </div>
          <div className="impact-list">{impact.map(([, title, text], i) => <div key={title}><i>{i + 1}</i><span><b>{title}</b><small>{text}</small></span></div>)}</div>
        </div>
        <Visual src={caseImages.impactChart} alt="Default Accept post-release impact chart" className="impact-chart" reveal />
      </section>

      <section className="study-section evaluative-section" id="evaluative-research">
        <h2 data-scroll-reveal>Post-experiment Evaluative Research</h2>
        <h3 className="numbered-heading"><span>01</span> Objective</h3>
        <p>{caseCopy.postLaunchObjective}</p>
        <h3 className="numbered-heading"><span>02</span> Participants</h3>
        <div className="participant-gallery">
          {[["/work-assets/eval-palembang-turbo.png","Palembang, Turbo"],["/work-assets/eval-semarang-turbo.png","Semarang, Turbo"],["/work-assets/eval-palembang-manual.png","Palembang, Manual Accept"],["/work-assets/eval-semarang-manual.png","Semarang, Manual Accept"]].map(([src,label])=><figure key={label}><img src={asset(src)} alt={`${label} research focus group`} loading="lazy"/><figcaption>{label}</figcaption></figure>)}
        </div>
        <h3 className="numbered-heading"><span>03</span> Methods</h3>
        <div className="research-methods" data-scroll-reveal>
          <div><img src={asset("/work-assets/rebot-agent.png")} alt="Rebot research assistant"/><span><b>Rebot (AI-Robo-Call)</b><p>{caseCopy.rebot}</p><small>Palembang: 178 · Semarang: 56</small></span></div>
          <div><img src={asset("/work-assets/microphone.png")} alt=""/><span><b>Focus group discussions (FGD)</b><p>{caseCopy.focusGroups}</p><small>Palembang: 6 · Semarang: 6</small></span></div>
        </div>

        <h3 className="subsection-title" data-scroll-reveal>Key insights</h3>
        <h4 data-scroll-reveal className="numbered-heading"><span>01</span> Overall sentiment</h4>
        <div className="insight-card sentiment-insight" data-scroll-reveal>
          <b>{caseCopy.sentiment}</b>
          <div className="insight-supporting-copy">
            <p>In Semarang, drivers responded positively because Default Accept prevented account timeouts caused by missed bookings.</p>
            <p>In Palembang, sentiment was more neutral: drivers felt they had to stay alert to decline a booking.</p>
          </div>
        </div>

        <h4 data-scroll-reveal className="numbered-heading"><span>02</span> What contributed to post-acceptance cancellations and DIPC?</h4>
          <Visual src={caseImages.timeoutAccept} alt="Timeout acceptance" className="insight-visual timeout-chart" reveal />
        <div className="timeout-insight-copy" data-scroll-reveal>
          <b>{caseCopy.timeout}</b>
          <p>Main reasons for timeout acceptance mostly something out of our control:</p>
          <NumberedList items={timeoutReasons} />
        </div>

        <h4 data-scroll-reveal className="numbered-heading"><span>03</span> Drivers who felt negatively about Default Accept mainly described missing bookings because they were not alerted in time.</h4>
        <Visual src={caseImages.alertTimer} alt="Default Accept alert and timer" className="insight-visual alert-timer-visual" reveal />
        <div className="finding-grid numbered-findings" data-scroll-reveal>
          {alertFindings.map(({ title, detail }, i) => <div key={title}><i>{i + 1}</i><h4>{title}</h4><p>{detail}</p></div>)}
        </div>

        <h4 data-scroll-reveal className="numbered-heading"><span>04</span> Usability</h4>
        <Visual src="/work-assets/usability-buttons.png" alt="Button usability comparison" className="usability-visual" reveal />
        <div className="insight-card usability-insight" data-scroll-reveal>
          <b>Drivers relied on muscle memory and did not initially notice the button change.</b>
          <div className="insight-supporting-copy">
            <p>As in the Singapore research, they relied mainly on button position: left meant cancel or reject, and right meant accept.</p>
            <p>Once noticed, the change did not feel significant; drivers were neutral about it. Their understanding largely came from prior education through Inbox or official communications.</p>
          </div>
        </div>
      </section>

      <section className="study-section" id="design">
        <h2 data-scroll-reveal>Design</h2>
        <h3 data-scroll-reveal className="numbered-heading"><span>01</span> Alert concept</h3>
        <p data-scroll-reveal>{caseCopy.alertDesign}</p>
        <p data-scroll-reveal>On Android, when drivers are online, an incoming booking can appear over other activities, even when the Grab Driver app is in the background. On iOS, operating system limits meant we could only send a push notification when a booking arrived and was auto-accepted. We matched its ringtone to the one used for job cards and gave drivers the option to personalise their ringtones.</p>
        <Visual src={caseImages.alertConcept} alt="Default Accept alert behavior on Android and iOS" className="alert-concept-visual" reveal />
        <h3 data-scroll-reveal className="numbered-heading"><span>02</span> Design changes for Auto-Accept (Turbo)</h3>
        <p data-scroll-reveal>{caseCopy.turboDesign}</p>
        <Visual src={caseImages.variants} alt="Default Accept designs for non-Turbo and Turbo drivers" className="design-comparison-visual" reveal />
      </section>

      <section className="study-section next-section" id="whats-next">
        <h2 data-scroll-reveal>What’s next</h2>
        <Visual src={caseImages.whatsNext} alt="Default Accept next phase" className="whats-next" reveal />
        <p className="next-lead" data-scroll-reveal>{caseCopy.nextLead}</p>
        <p data-scroll-reveal>{caseCopy.nextContext}</p>
        <div data-scroll-reveal><NumberedList items={nextSteps} /></div>
      </section>
    </article>
  </main></PageFrame>;
}
