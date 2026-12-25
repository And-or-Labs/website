// Every piece of copy on the site, in one place.
// Sources: VJ's Homepage v2 note, the October 2026 long-form build (08891d2:src/data/site.ts),
// the Megafly / zero-click READMEs, and CV_VJ_Mozilla_Firefox.md
// for Blockthrough and AdPushup career results. Claims rule: VJ led marketing and
// sales ops at Blockthrough and AdPushup through their acquisitions. He did not found or exit them.

export const BOOKING_URL = "https://cal.com/jatain/book";
export const EMAIL = "vj@andorlabs.ca";

export const book = (placement: string) => `${BOOKING_URL}?utm_source=andorlabs&utm_medium=site&utm_campaign=fdm&utm_content=${encodeURIComponent(placement)}`;

export const SITE = {
  name: "And/or Labs",
  url: "https://andorlabs.ca",
  title: "And/or Labs | We engineer growth for media & adtech companies",
  description:
    "We engineer growth for media & adtech companies. We work inside client teams as a forward deployed marketer, run experiments, and publish what we learn.",
};

export const SOCIALS = [
  { id: "email", label: "Email", href: `mailto:${EMAIL}` },
  { id: "github", label: "GitHub", href: "https://github.com/eclecticv" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jatain/" },
  { id: "x", label: "X", href: "https://x.com/eclecticV" },
] as const;

export const HOME = {
  title: "We engineer growth for media, adtech & emerging tech startups",
  emphasis: "engineer growth",
  founder: "Founded by Vishveshwar Jatain, who led marketing and sales ops at Blockthrough and AdPushup through their acquisitions.",
};

export type Fig = "ripple" | "radar" | "growth" | "flask" | "press" | "notes";
export type Color = "blue" | "coral" | "green" | "lilac" | "butter" | "pink";

export const tone = (c: Color) => `--c: var(--${c}); --ct: var(--${c}-ink)`;

export const MENU: { n: number; href: string; label: string; hint: string; fig: Fig; color: Color }[] = [
  { n: 1, href: "/fdm/", label: "Consulting", hint: "A senior operator inside your team.", fig: "growth", color: "pink" },
  { n: 2, href: "/notes/", label: "Transmissions", hint: "Writing, experiments and podcast episodes.", fig: "flask", color: "blue" },
  { n: 3, href: "/record/", label: "On the record", hint: "Bylines and quotes, earned media, research citations.", fig: "press", color: "pink" },
];

// The home menu (VJ, 2026-12-24): two products and one service, all leaving the site.
// `lines` render one per row, so each has to fit a 390px phone (about 36 characters).
export const OFFERINGS = [
  { id: "mediacontext", name: "MediaContext", href: "https://mediacontext.dev", kind: "Product", tags: ["adtech", "publishers"], lines: ["Publisher intelligence for adtech.", "Who to call next, and the evidence."] },
  { id: "local-bench", name: "The Local Bench", href: "https://thelocalbench.com", kind: "Product", tags: ["local-ai", "open-models"], lines: ["Leaderboards for local AI.", "Open models and what runs them."] },
  { id: "growth-sprints", name: "Growth sprints", href: book("home-growth-sprints"), kind: "Service", tags: ["adtech", "startups"], lines: ["Positioning, content, GTM systems.", "Built with your team. Book a call."] },
  { id: "experiments", name: "Experiments", href: "/experiments/", kind: "Lab", tags: ["jev", "timesfm", "lora"], lines: ["A trading fly, a doomsday clock", "and a web-safety model."] },
];

// Startup programs and grants on the home "Supported by" row (2026-11-18). Logos from each brand's
// own asset page; heights tuned so the wordmarks read at a similar weight.
export const GRANTS = [
  { name: "NVIDIA Inception Program", src: "/partners/nvidia-inception.svg", h: 30 },
  { name: "Claude for Startups", src: "/grants/claude.svg", h: 18 },
  { name: "ElevenLabs", src: "/grants/elevenlabs.svg", h: 14 },
  { name: "Neon", src: "/grants/neon.svg", h: 18 },
  { name: "TinyFish", src: "/grants/tinyfish.svg", h: 22 },
];

export const FDM = {
  title: "A senior marketer, deployed inside your team.",
  lede: "Forward deployed engineers sit with the customer until the software works. I do the same for growth: at least three months inside your team, finding what holds growth back and building the fix.",
  offer: {
    name: "Growth transformation",
    label: "Monthly retainer",
    commitment: "Three-month minimum",
    for: "For a media or adtech company whose product has outgrown its positioning, website and pipeline.",
    cta: "Book a scoping call",
  },
  // The three consulting pillars (VJ, 2026-11-18). Work lines are the existing capability copy.
  pillars: [
    { id: "positioning", name: "Positioning & design", work: "A clear product story and a website that helps buyers take the next step." },
    { id: "content", name: "Content strategy", work: "SEO, AI search visibility, and content built around relevant buyer questions." },
    { id: "gtm-engineering", name: "GTM engineering", work: "Account research, CRM workflows, and AI agents that turn a recurring task into a measurable workflow." },
  ],
  how: [
    { name: "Diagnose", text: "A written diagnosis of your positioning, website, pipeline and tooling." },
    { name: "Agree", text: "The few changes that will move revenue, with scope and price fixed." },
    { name: "Build", text: "I build them inside your stack, one priority at a time." },
  ],
  process: "We'll discuss what needs to change, confirm fit and budget, and identify the first piece of work. If there's a fit, you'll receive a defined scope and next steps.",
};

// Four voices (VJ, 2026-11-18). Each line is one sentence or clause lifted verbatim
// from the source quote; nothing reworded. Sources: Scott, the Filament LinkedIn
// recommendation (3277652); Marty and Trevor, _archive/andorlabs-site-old/content/
// testimonials/*.md; Goswijn, _archive/website-dub-old/src/components/Testimonials.astro.
// Portraits are dithered by scripts/portraits.mts. Scott has no verified photo yet,
// so his card shows a monogram rather than a guessed face.
export const TESTIMONIALS: { line: string; author: string; role: string; img?: string; initials: string }[] = [
  { line: "A much-needed 'been-there-done-that' perspective to many parts of our business.", author: "Scott Konopasek", role: "Co-founder & COO, Filament", initials: "SK" },
  { line: "VJ is the best B2B marketer I've worked with.", author: "Marty Kratky-Katz", role: "Exited tech founder", img: "/testimonials/marty-kratky-katz-duo.png", initials: "MK" },
  { line: "VJ performed every marketing work we needed until we could afford additional help.", author: "Trevor Thomas", role: "ex-OpenX/Experian/AT&T Revenue Exec", img: "/testimonials/trevor-thomas-duo.png", initials: "TT" },
  { line: "He has the great ability to keep his head cool and bring a solutions-first mindset.", author: "Goswijn Thijssen", role: "ex-Google/Microsoft marketing executive", img: "/testimonials/goswijn-thijssen-duo.png", initials: "GT" },
];

// Press data, ported verbatim from the archived site's portfolio.json.
// Bylines that only exist as dead wp-content PDFs are left unlinked on purpose.
export const PRESS = {
  bylines: [
    { title: "Abiogenesis: How life emerged in a non-living world", source: "Digit" },
    { title: "The mysteries of time travel explained", source: "Digit" },
    { title: "Consumer Attitudes Toward Digital Advertising 2021", source: "eMarketer", href: "https://www.emarketer.com/content/consumer-attitudes-toward-digital-advertising-2021" },
    { title: "Chinese investments in Indian startups skyrocket", source: "China-India Dialogue" },
    { title: "'It can be a money-printing machine': The revival of auto-refreshing ads", source: "Digiday", href: "https://digiday.com/media/can-money-printing-machine-incredible-revival-auto-refreshing-ads/" },
    { title: "Facebook's not listening to you, its new ad disclosure feature screams", source: "TNW", href: "https://thenextweb.com/news/facebooks-totally-not-listening-to-you-its-new-ad-disclosure-feature-screams-desperately" },
    { title: "Google Chrome's policy change won't stop targeted ads", source: "ConsumerAffairs", href: "https://www.consumeraffairs.com/news/google-chromes-recent-privacy-policy-change-wont-stop-targeted-ads-030821.html" },
    { title: "10 UX tools marketers need to know about", source: "MarketingProfs", href: "https://www.marketingprofs.com/articles/2015/27842/10-user-experience-testing-tools-marketers-need-to-know-about" },
    { title: "Advertising's Gen Z obsession misses the bigger picture", source: "ExchangeWire", href: "https://www.exchangewire.com/blog/2025/08/13/advertisings-gen-z-obsession-misses-the-bigger-picture/" },
  ],
  earnedMedia: [
    { title: "How CafeMedia recouped millions through adblock recovery", source: "Adweek", href: "https://www.adweek.com/programmatic/how-cafemedia-recouped-millions-through-ad-block-recovery/" },
    { title: "How AccuWeather shored up revenue with ad-blocking audience", source: "AdExchanger", href: "https://www.adexchanger.com/online-advertising/how-accuweather-shored-up-revenue-by-monetizing-its-ad-blocking-audience/" },
    { title: "Publishers forecast to lose $54B in revenue from ad-blocking", source: "MediaPost", href: "https://www.mediapost.com/publications/article/391246/publishers-forecast-to-lose-54b-in-revenue-from-a.html" },
    { title: "Desktop Ad-Blocking Creeps Up, PageFair Reports", source: "MediaPost", href: "https://www.mediapost.com/publications/article/375795/desktop-ad-blocking-creeps-up-pagefair-reports.html" },
    { title: "Blockthrough co-founder looks at the future of ad blocking", source: "MediaPost", href: "https://www.mediapost.com/publications/article/379540/blockthrough-co-founder-looks-at-the-future-of-ad.html" },
    { title: "Why ad block users are not all 'militant ad haters'", source: "The Media Leader", href: "https://the-media-leader.com/why-ad-block-users-are-not-all-militant-ad-haters/" },
    { title: "Ad blocking surges as millions more seek privacy, less annoyance", source: "TechCrunch / CNET", href: "https://www.cnet.com/news/privacy/ad-blocking-surges-as-millions-more-seek-privacy-security-and-less-annoyance/" },
    { title: "Working with web publishers, this startup has notched up $10M ARR", source: "YourStory", href: "https://yourstory.com/2020/01/startup-adtech-saas-ad-pushup-web-publishers" },
  ],
  citations: [
    { title: "Consumer privacy choices and (un) targeted advertising along the purchase journey", source: "Journal of Marketing Research", year: "2023", href: "https://doi.org/10.1177/00222437221140052" },
    { title: "The Antitrust Assault on Ad Tech: A Law & Economics Critique", source: "ICLE White Paper", year: "2022", href: "https://laweconcenter.org/icle-white-paper-critiques-the-antitrust-assault-on-ad-tech/" },
    { title: "'Times They Are a Changin' — Can the Ad Tech Industry Survive in a Privacy Conscious World?", source: "Catholic University Journal of Law & Technology", year: "2021", href: "https://scholarship.law.edu/jlt/vol30/iss1/7" },
    { title: "A Longitudinal Analysis of the ads.txt Standard", source: "Internet Measurement Conference Proceedings", year: "2019", href: "https://dl.acm.org/doi/10.1145/3355369.3355603" },
    { title: "Eluding ml-based adblockers with actionable adversarial examples", source: "37th Annual Computer Security Applications Conference", year: "2021", href: "https://dl.acm.org/doi/10.1145/3485832.3488008" },
    { title: "Fake news: The commoditization of internet speech", source: "California Western International Law Journal", year: "2017", href: "https://scholarlycommons.law.cwsl.edu/cwilj/vol48/iss1/5" },
    { title: "Development of an Asynchronous Mobile game", source: "Master's thesis, Universidade de Coimbra", year: "", href: "https://hdl.handle.net/10316/92555" },
  ],
  authorArchives: [
    { name: "Forbes Communications Council", href: "https://www.forbes.com/councils/forbescommunicationscouncil/people/vishveshwarjatain/" },
    { name: "Digital Content Next", href: "https://digitalcontentnext.org/blog/author/vishveshwar/" },
    { name: "Blockthrough", href: "https://blockthrough.com/blog/author/vjblockthrough-com/" },
  ],
  reports: [
    { name: "PageFair Adblock Reports", role: "Editor & Researcher", body: "Editor (20/21/22/24), researcher & publisher of the industry-standard annual report on ad blocking trends.", href: "https://blockthrough.com/blog/category/reports/" },
  ],
  podcast: [
    { name: "Slice of AdTech Podcast", role: "Host & Producer", body: "Host & producer of a podcast exploring the ad tech ecosystem.", href: "https://sliceofadtech.buzzsprout.com/2043731/episodes" },
  ],
  investments: [
    { name: "The Fort Distillery", location: "SK", description: "A craft spirits company producing premium gin, vodka, and whisky in Fort Qu'Appelle, Saskatchewan.", href: "https://thefortdistillery.com/" },
    { name: "VoltSafe", location: "BC", description: "A magnetic electrical connection technology company replacing traditional prong-based plugs with safer, smarter alternatives.", href: "https://voltsafe.com/" },
  ],
};

export const RECORD = {
  title: "Bylines, coverage and reports.",
  lede: "Bylines and quotes in the trade press, earned media, research citations, reports, a podcast and investments.",
};

// The lab notes at /experiments/. Every number comes from the project's own records: megafly/README.md,
// the zero-click-doomsday-clock METHODS.md and NOTES.md, and the babel-1-v5 model card. Jev and TimesFM-3 are
// described from typesafe.ai and Google Research's announcement. `made` says which parts are invented.
export const EXPERIMENTS_PAGE = {
  title: "Experiments",
  lede: "Things we built to see what would happen. Each note covers how it works, what came out, and which parts we made up.",
};

export interface Experiment {
  id: string; name: string; question: string;
  img: { src: string; w: number; h: number; alt: string; caption: string };
  facts: { k: string; v: string }[];
  how: string[];
  explain: { q: string; a: string[] };
  result: { h: string; p: string[] };
  made: string;
  links: { label: string; href: string }[];
  credit?: string;
}

export const LAB_NOTES: Experiment[] = [
  {
    id: "megafly",
    name: "MegaFly",
    question: "Can a fruit fly run a media budget?",
    img: { src: "/experiments/megafly.webp", w: 1290, h: 574, alt: "A 3D fruit fly typing on a laptop at a small white desk.", caption: "The trader, at the desk." },
    facts: [
      { k: "Brain", v: "1,045 neurons, 17,224 connections" },
      { k: "Decisions", v: "Jev, a System One model" },
      { k: "Budget", v: "$10,000, on paper" },
      { k: "Runs on", v: "Your browser, plus one Jev call" },
    ],
    how: [
      "MegaFly joins two things that had no reason to meet: the wiring of a real fly and a model built to make decisions.",
      "The wiring comes from MaleCNS v1.0, a published connectome of a male fruit fly. A connectome is a map of which neurons connect to which, and how strongly. We use the part that handles movement. Your browser simulates each neuron as a leaky bucket: charge comes in, some drains away, and the neuron fires when the bucket fills. It computes 12 seconds of fly time and plays them back over a minute.",
      "Press Call Jev and a summary of that activity goes to Jev, along with the state of a small ad market. Jev answers four questions: what to do, which channel gets the money, how clear the call is, and whether the display ads are wearing out. If it picks video, $480 moves over from display.",
    ],
    explain: {
      q: "What is a System One model?",
      a: [
        "Psychologists call fast, instinctive judgement System One, and slow, deliberate reasoning System Two. A chat model answers by writing, one piece of a word at a time, and your software then has to dig the decision out of the prose.",
        "Jev, made by TypeSafe, skips the writing. You send it a situation and a set of questions with fixed answer types. It answers them all at once, with a probability on each option and no text. That suits small decisions made often, like where the next $480 goes.",
      ],
    },
    result: { h: "What came out", p: ["A working loop: neurons fire, Jev decides, the budget moves, and every request and response is on screen. If Jev can't be reached, no trade happens. We don't show a canned answer in its place."] },
    made: "The wiring is measured. The neuron physics is simplified and uncalibrated, and we invented the link between ad prices and neurons. The typing is choreography. No orders are sent, and the fly is not licensed to trade.",
    links: [{ label: "Open MegaFly", href: "/megafly/" }, { label: "About Jev", href: "https://typesafe.ai" }],
    credit: "Connectome: the MaleCNS collaboration (FlyEM at HHMI Janelia, University of Cambridge, MRC LMB, Google Research), CC BY 4.0, via Denis Shiryaev's DesktopFly.",
  },
  {
    id: "doomsday-clock",
    name: "Zero Click Media Doomsday Clock",
    question: "When does search traffic to publishers hit zero?",
    img: { src: "/experiments/doomsday-clock.webp", w: 1290, h: 707, alt: "Line chart of an index of search traffic to publishers from 2015 to August 2026, then a widening forecast band to 2034.", caption: "The line is history. The fan is the forecast." },
    facts: [
      { k: "Model", v: "TimesFM-3, 330M parameters" },
      { k: "Hardware", v: "One Tesla T4 in Google Colab" },
      { k: "Input", v: "140 months, 2015 to Aug 2026" },
      { k: "Output", v: "91 months, to Mar 2034" },
    ],
    how: [
      "AI answers keep people on the search page, so fewer of them click through to publishers. The clock asks a forecasting model how far that goes.",
      "Google doesn't publish how many visits it sends to publishers, so we rebuilt the history as an index where 100 is roughly the 2018 peak. It is pinned to published figures from Jumpshot, SparkToro, Similarweb and Chartbeat, with the months in between filled in. Alongside it went signals such as AI Overviews coverage and chatbot use.",
      "The forecast came off a T4, an ordinary data-center GPU, in Google Colab. It took a few minutes on 2 September 2026. We froze the output and fingerprinted the file. The site replays that file, and refuses to draw the chart if the fingerprint doesn't match.",
    ],
    explain: {
      q: "What is a zero-shot, single-pass forecast?",
      a: [
        "The usual way to forecast is to fit a model to your own data first. TimesFM-3, from Google Research, learned from more than 1 trillion data points of time series in general. We handed it our history and asked what comes next, with no training on our numbers. That is zero-shot.",
        "A forward pass is one trip through the network. Many models forecast a step at a time, feeding each guess into the next. TimesFM-3 fills in all 91 months in one pass, and gives nine versions of each, from the pessimistic 10th percentile to the optimistic 90th.",
      ],
    },
    result: { h: "What came out", p: ["Probably not doomsday. The middle forecast goes from 61 to 51 by March 2034 and never drops below 44. For small publishers it rises, from 35 to 49. Zero turns up only at the 10th percentile, the pessimistic edge. There, small publishers run out in August 2030 and publishers overall in early 2034."] },
    made: "The history is the weak spot: it is our reconstruction, not a measurement. The model only scored news and magazine sites. The other categories on the clock rescale that same result, and the dollar figures are arithmetic on top.",
    links: [{ label: "Open the clock", href: "https://zeroclick.grok.me" }, { label: "Code and methods", href: "https://github.com/eclecticv/zero-click-doomsday-clock" }, { label: "About TimesFM-3", href: "https://research.google/blog/timesfm-3-a-zero-shot-foundation-model-for-multivariate-forecasting/" }],
  },
  {
    id: "babel-1",
    name: "Babel-1",
    question: "Is this web page safe for an AI agent to touch?",
    img: { src: "/experiments/babel-1.webp", w: 1104, h: 828, alt: "A scatter of linked web pages, with clusters coloured by risk type.", caption: "How risky pages cluster. Illustrative data." },
    facts: [
      { k: "Base model", v: "Qwen3.6-35B-A3B" },
      { k: "Added", v: "3.4M parameters, as a LoRA" },
      { k: "Training", v: "335 seconds on one B200" },
      { k: "Built for", v: "White Circle's Halo competition" },
    ],
    how: [
      "Agents now browse the web for people, and some pages are written to trick them. Babel-1 is a second opinion before the agent acts.",
      "It never opens the page. It reads a packet of evidence already collected about it: the page's text, its DNS and certificate records, its history in the Wayback Machine, and who it says sells its ads. It rates five risks: prompt injection, influence networks, phishing, action lures (pages that talk you into running something) and scam shops. Then it cites its evidence and says go, caution or no-go.",
      "We trained it with Halo, White Circle's training framework, for 200 steps. That covered about 9% of the 17,805 examples we had prepared.",
    ],
    explain: {
      q: "What is a LoRA?",
      a: [
        "Retraining all 35 billion parameters of a model is slow and expensive. LoRA, short for low-rank adaptation, freezes the original and trains a small set of extra weights that sit on top and nudge its answers.",
        "Babel-1's extra weights come to about 0.01% of the model. That keeps training short, under six minutes here, and it makes the download a small attachment to Qwen rather than a whole new model.",
      ],
    },
    result: { h: "What came out", p: [
      "It got much better at naming the risk. On 33 packets set aside before any model saw them, its score went from 0.41 to 0.79. The score is macro-F1: 1 is perfect, and all five risks count equally.",
      "It barely got better at deciding. Go, caution or no-go was right 74.7% of the time, up from 73.7%, and 12 of 99 calls still said go when they shouldn't have. It also backed up its answers less often: 18% of the time, down from 42%.",
    ] },
    made: "We wrote the rules that produced the right answers, for training and for the test. So the score shows it learned our rules, not that it catches real fraud. Don't let it be the only thing between an agent and your credit card.",
    links: [{ label: "Open Babel-1", href: "https://babel-1-halo.lovable.app" }, { label: "Model on Hugging Face", href: "https://huggingface.co/andorlabs/babel-1-v5" }, { label: "Code", href: "https://github.com/eclecticv/halo/tree/babel-1" }],
  },
];

// Short cards for the December redesign's homepage.
export const EXPERIMENTS = [
  {
    name: "Megafly",
    file: "MEGAFLY.EXE",
    body: "A Three.js fly at a laptop, driven by a computed replay of 1,045 real neurons from the MaleCNS connectome. It moves a paper ad budget between display, video and native. No returns are fabricated.",
    cta: "Open Megafly",
    href: "/megafly/",
    external: false,
  },
  {
    name: "Zero-click doomsday clock",
    file: "DOOMSDAY.CLK",
    body: "A TimesFM forecast of search-referral decay to publishers, 2015 to 2034, across all 29 IAB categories. A frozen artifact, not a curve fit.",
    cta: "Open the clock",
    href: "https://zeroclick.grok.me",
    external: true,
  },
];
