// Copy and imagery shared by the full case study and its interview presentation.
export const caseImages = {
  initialDesign: "/work-assets/initial-design.webp",
  participants: "/work-assets/participants.gif",
  impactChart: "/work-assets/impact-chart.png",
  timeoutAccept: "/work-assets/timeout-accept.png",
  alertTimer: "/work-assets/alert-timer.png",
  alertConcept: "/work-assets/alert-concept.webp",
  variants: "/work-assets/default-accept-variants.webp",
  whatsNext: "/work-assets/whats-next.gif",
};

export const jobCards = [
  { src: "/work-assets/manual-card.png", label: "Manual" },
  { src: "/work-assets/compact-card.png", label: "Auto-Accept" },
  { src: "/work-assets/default-card.png", label: "Default Accept" },
];

export const caseCopy = {
  existingOffer: "Before Default Accept, drivers already had 3+ modes. Each had its own job card design and rules for what happened when the timer ran out and whether declining affected driver performance.",
  reusableBlocks: "Adding another mode meant asking drivers to learn another set of rules. We therefore designed the job card in reusable blocks.",
  earlierExperiment: "Before this initiative, we ran experiments in the Philippines, Malaysia, and Singapore. Evidence across these markets supported replacing Manual Accept, which auto-rejects, with Default Accept. Enforcing Auto-Accept improved business metrics, while re-allowing Manual Accept had a negative impact.",
  goal: "Create a Default Accept experience that improves marketplace behaviour, keeps Turbo desirable, and reduces Manual Accept-led cherry-picking.",
  solution: "Designed Default Accept to gradually replace Manual Accept and standardise the job card across the modes.",
  modular: "We had multiple job-card variants. To reduce drivers’ cognitive load and simplify the underlying architecture, we standardised the job card as a modular block with configurable elements. Default Accept follows the latest Auto-Accept pattern.",
  impactIntro: "Default Accept replaced Manual Accept in Palembang, Semarang, and Mataram, Indonesia, on 11 August 2026.",
  postLaunchObjective: "After Default Accept launched in Palembang, Semarang, and Mataram on 11 August 2026, EAR improved but driver post-acceptance cancellation rates increased by 2–5pp. DIPC also doubled as a share of passenger post-allocation cancellations. This research explored driver sentiment and the factors behind the increase in cancellations.",
  rebot: "Provided an early signal of driver awareness of Default Accept, reported accidental acceptance, alert and timer experience, and behavioural adaptation.",
  focusGroups: "Explained the behaviours behind the Rebot patterns and the increase in post-allocation cancellation rates. Drivers were grouped by their use of Turbo or Manual Accept.",
  sentiment: "Most drivers in the Manual Accept-heavy focus groups recognised Default Accept as auto-accept. Majority of them used only one app and did not express an intention to start using multiple apps.",
  timeout: "In both cities, 14% of offers are timed out. After a timeout acceptance, most drivers continued the booking; some cancelled when the pickup was more than 2–3 km away.",
  alertDesign: "Under Manual Accept, doing nothing meant the offer expired. With Default Accept, it meant accepting the ride. The incoming offer therefore had to be hard to miss, so we revisited the alert experience and gave the job card priority over other in-app activities.",
  turboDesign: "To make Auto-Accept and Default Accept easier to distinguish, we also refined the existing Auto-Accept experience: changed the button colour to show that declining is penalty-free, replaced “Cancel” with “Skip,” and added a visual treatment to bookings eligible for Cashback.",
  nextLead: "Default Accept showed that acceptance could increase without broad driver withdrawal: EAR improved in Semarang and Palembang, and drivers generally understood the auto-accept model.",
  nextContext: "However, timeout-accepted jobs were more likely to result in cancellations or DIPC. The next phase focused on turning passive timeout acceptance into informed acceptance:",
};

export const marketExperiments = [
  { flag: "/work-assets/dal/flag-philippines.svg", country: "Philippines", title: "Enforced Auto-Accept as the single acceptance mode for Manila drivers", detail: "Rides increased, fulfilment improved, and time to pickup decreased by about 24%." },
  { flag: "/work-assets/dal/flag-malaysia.svg", country: "Malaysia", title: "Re-allowed Manual Accept in Klang Valley after enforcing Auto-Accept", detail: "Fulfilment fell by 1pp, and pickup distance increased by 13%." },
  { flag: "/work-assets/dal/flag-singapore.svg", country: "Singapore", title: "Re-allowed Manual Accept after enforcing Auto-Accept", detail: "EAR fell by 15pp among active PHV drivers." },
];

export const metrics = [
  ["Effective Acceptance Rate (EAR)", "The share of dispatched jobs that are ultimately accepted. This is the clearest signal that Default Accept reduces cherry-picking."],
  ["Fulfilment Rate (FR)", "The share of bookings that successfully convert into completed rides."],
  ["Guardrail — Driver cancellation rate (CR)", "Default Accept should not cause a sharp increase in cancellations after auto-accept."],
  ["Guardrail — Driver retention and online time", "Ensure drivers do not disengage, shorten sessions, or leave Turbo (or Grab) because they feel they have lost too much control."],
];

export const principles = [
  "Clearly alert drivers that a job will auto-accept when the timer expires.",
  "Clarify what “Continue,” “Skip,” reject, cancel, and ignore actions mean.",
  "Position Turbo as the preferred driving mode.",
  "Reduce timeout-based acceptance and the risk of cancellations with a clear alert.",
];

export const researchObjectives = [
  "Evaluated how drivers interpreted and responded to Default Accept, and how it affected their view of Turbo as the preferred driving mode.",
  "Before rollout, we need to learn whether drivers saw Turbo as clearly more valuable than Default Accept, understood which actions triggered penalties, and considered the downgrade experience fair and meaningful.",
];

export const usabilityCriteria = [
  "Drivers understand that a job auto-accepts after timeout and can quickly scan the trip information.",
  "They understand the consequences of declining, ignoring, or cancelling, and consider the downgrade and recovery path fair.",
];

export const researchFindings = [
  ["Turbo remains the preferred experience", "“Greater earnings” and “Flexibility” are the main pulls of Turbo."],
  ["Auto-accept behavior is familiar in SG, so Default Accept comprehension looks strong", "Drivers understand do nothing until timer ends means job proceeds."],
  ["Drivers relied heavily on muscle memories, they didn’t initially notice the change in button", "However, once they noticed, they agreed the proposed design clearer in communicating free-cancel."],
  ["They generally preferred a screen takeover over push notification", "Because it allow them to make an intentional choice before the job auto-accepts."],
];

export const researchFindingImages = [
  "/work-assets/research-turbo-incentive.png",
  "/work-assets/research-hourglass.png",
  "/work-assets/research-hand.png",
  "/work-assets/research-notification.png",
];

export const impact = [
  ["↑", "Effective Acceptance Rate (EAR)", "Default Accept improved EAR by +8.20pp in Semarang and +3.43pp in Palembang."],
  ["↓", "Fulfilment Rate (FR)", "FR declined across all three markets, from −0.38pp to −1.55pp. The decline was small in Semarang and Palembang, and more material in Mataram."],
  ["↑", "Guardrail — Driver cancellation rate (CR)", "Jobs accepted by timeout were cancelled by drivers roughly 2–3× more often than jobs drivers explicitly accepted."],
  ["✓", "Guardrail — Driver retention and online time", "There is no broad driver-withdrawal signal in the early two-week data. Turbo online-hour was stable or increased."],
];

export const timeoutReasons = [
  "Driving in traffic or rain;",
  "Taking a break, praying, refuelling, or using the restroom;",
  "Finishing another trip or receiving a stacked booking;",
  "Low booking volume, a missed ringtone, weak signal, or a slow device.",
];

export const alertFindings = [
  { title: "Drivers were accustomed to their own alert tones.", detail: "Some perceived the tone as too soft, inaudible, or absent. A production bug also prevented drivers from setting a custom ringtone." },
  { title: "Drivers perceived the timer as 10 seconds, although it lasted 15 seconds.", detail: "Across Semarang and Palembang, the middle 80% of drivers had only 9–13 seconds to notice, assess, and act. Mataram was similar at 9–14 seconds." },
];

export const nextSteps = [
  "Test an 18-second timer to improve the decision moment.",
  "Make alerts more noticeable and customisable.",
  "Expand to delivery bookings.",
];
