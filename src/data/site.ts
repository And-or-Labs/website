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
  title: "And/or Labs | Intelligence products for media, adtech & emerging tech",
  description:
    "We build intelligence products for media, adtech & emerging tech, and run growth sprints with startup teams.",
  // Social platforms cache by URL: give a redesigned card a new filename.
  shareImage: {
    src: "/og-home.png",
    width: 1200,
    height: 630,
    alt: "And/or Labs: Intelligence products for media, adtech & emerging tech. A blue and a pink circle overlap in raspberry.",
  },
};

export const SOCIALS = [
  { id: "email", label: "Email", href: `mailto:${EMAIL}` },
  { id: "github", label: "GitHub", href: "https://github.com/eclecticv" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/jatain/" },
  { id: "x", label: "X", href: "https://x.com/eclecticV" },
] as const;

export const HOME = {
  title: "We build intelligence products for media, adtech & emerging tech",
  emphasis: "build intelligence products",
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
  { id: "mediacontext", name: "MediaContext", href: "https://mediacontext.dev", kind: "Product", tags: ["adtech", "publishers"], lines: ["Data on premium media companies.", "For sales, curation and AI training."] },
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

// The lab notes at /experiments/: what it is, how it works, the tech underneath. Every number comes from the project's
// own records: megafly/README.md, the zero-click-doomsday-clock METHODS.md and NOTES.md, and the babel-1-v5 model card.
// Jev and TimesFM-3 are described from typesafe.ai and Google Research's announcement.
export const EXPERIMENTS_PAGE = {
  title: "Experiments",
  lede: "Things we built to see what would happen.",
};

export interface Experiment {
  id: string; name: string; what: string; how: string;
  img: { src: string; w: number; h: number; alt: string };
  tech: { k: string; v: string }[];
  links: { label: string; href: string }[];
  credit?: string;
}

export const LAB_NOTES: Experiment[] = [
  {
    id: "megafly",
    name: "MegaFly",
    what: "A fruit fly that trades media. It pairs Jev, a decision model, with the mapped wiring of a real fly, and hands them a $10,000 paper ad budget.",
    how: "Ad prices go in as a stimulus and set off the fly's neurons, simulated in your browser. A summary of that activity goes to Jev with the state of the market. Jev picks a channel, and the budget moves.",
    img: { src: "/experiments/megafly.webp", w: 764, h: 430, alt: "A 3D fruit fly typing on a laptop at a small white desk." },
    tech: [
      { k: "Jev", v: "A System One model, from TypeSafe. System One is psychology's name for fast, instinctive judgement. Jev takes a situation and a set of questions, and returns typed answers with probabilities. It writes no text, so there is nothing to parse." },
      { k: "Fly connectome", v: "A map of which neurons connect to which. This is the movement circuit from MaleCNS v1.0: 1,045 neurons and 17,224 connections." },
    ],
    links: [{ label: "Open MegaFly", href: "/megafly/" }, { label: "About Jev", href: "https://typesafe.ai" }],
    credit: "Connectome: MaleCNS collaboration (FlyEM at HHMI Janelia, University of Cambridge, MRC LMB, Google Research), CC BY 4.0, via Denis Shiryaev's DesktopFly.",
  },
  {
    id: "doomsday-clock",
    name: "Zero Click Media Doomsday Clock",
    what: "A forecast of when search stops sending readers to publishers. The middle case never reaches zero. The pessimistic one gets there in 2034, and in 2030 for small publishers.",
    how: "We rebuilt 140 months of search traffic from published figures, filling the gaps between them, and asked a forecasting model for the next 91. The clock replays that one saved run.",
    img: { src: "/experiments/doomsday-clock.webp", w: 1290, h: 707, alt: "Line chart of an index of search traffic to publishers from 2015 to August 2026, then a widening forecast band to 2034." },
    tech: [
      { k: "TimesFM-3", v: "Google Research's forecasting model, 330M parameters. It is zero-shot: it learned from more than 1 trillion data points of other time series, and was never trained on ours." },
      { k: "Forward pass", v: "One trip through the network. History goes in, and all 91 months come out together, instead of one month at a time." },
      { k: "Hardware", v: "One T4 GPU in Google Colab, for a few minutes." },
    ],
    links: [{ label: "Open the clock", href: "https://zeroclick.grok.me" }, { label: "Code and methods", href: "https://github.com/eclecticv/zero-click-doomsday-clock" }],
  },
  {
    id: "babel-1",
    name: "Babel-1",
    what: "A model that tells an AI agent whether a web page is safe to act on. Built for White Circle's Halo competition.",
    how: "It reads evidence already collected about a page: its text, DNS, certificates and archive history. It rates five risks, from prompt injection to scam shops, then says go, caution or no-go. Tuning took its risk score from 0.41 to 0.79, measured against our own labelling rules.",
    img: { src: "/experiments/babel-1.webp", w: 1104, h: 828, alt: "An illustrative scatter of linked web pages, with clusters coloured by risk type." },
    tech: [
      { k: "LoRA", v: "Low-rank adaptation. The original model stays frozen, and a small set of extra weights is trained on top. Here that is 3.4M weights on a 35B model." },
      { k: "Base model", v: "Qwen3.6-35B-A3B." },
      { k: "Training", v: "Halo 1.3.0, 200 steps, 335 seconds on one B200 GPU." },
    ],
    links: [{ label: "Open Babel-1", href: "https://babel-1-halo.lovable.app" }, { label: "Model on Hugging Face", href: "https://huggingface.co/andorlabs/babel-1-v5" }],
  },
];

// ---- December 2026 scroll redesign (wireframes: .scratch/redesign-2026-12/). ----
// Everything below is VJ's earlier copy, restored verbatim from git history; nothing new is written.
// Sources: FOUNDER.bio from 08891d2:src/data/site.ts; EXPERIENCE rows from cc76757:src/data/site.ts;
// CASE_STUDY from 08891d2 (Filament, "GTM Refresh"); MEDIACONTEXT from 08891d2 (product block).
export const FOUNDER = {
  name: "Vishveshwar Jatain",
  role: "Founder",
  bio: "And/or Labs was founded by Vishveshwar Jatain, who previously led marketing and sales operations at two advertising technology startups, Blockthrough (acquired by eyeo in 2022) and AdPushup (acquired by Geniee in 2023).",
  portrait: "/ds/img/portrait-founder-stipple.png",
};

export const EXPERIENCE = [
  { company: "Blockthrough", role: "Director, Marketing & Sales Operations", result: "3× organic traffic", work: "Built and led the marketing and revenue operations team. Ran search experiments, research-led campaigns, and brand modernization." },
  { company: "AdPushup", role: "Product Marketing Manager", result: "Seed to $10M ARR", work: "Built a content engine spanning 150+ articles, email courses, and webinars, alongside CRM and account-based marketing work." },
];

export const CASE_STUDY = {
  client: "Filament",
  url: "https://www.wearefilament.com",
  service: "GTM Refresh",
  title: "A WordPress site rebuilt as a Next.js brand in nine days.",
  after: { src: "/case-studies/filament/after-hero.webp", alt: "Filament's new homepage hero, a dark WebGL prism-light animation behind the headline." },
  metrics: [
    { value: "9 days", label: "Build window" },
    { value: "100", label: "Lighthouse SEO" },
    { value: "1.09s", label: "Largest Contentful Paint" },
  ],
};

export const MEDIACONTEXT = {
  name: "MediaContext",
  body: "Market intelligence for the premium open web.",
  note: "Invite-only. Seven markets.",
  href: "https://mediacontext.dev",
};

// Five picks for "On the record", in PRESS order of weight: earned media first, then a byline and a citation.
export const RECORD_PICKS = [
  PRESS.earnedMedia[0],
  PRESS.earnedMedia[1],
  PRESS.bylines[4],
  PRESS.earnedMedia[7],
  PRESS.citations[3],
];

export const CATEGORY_LABEL: Record<string, string> = { "field-notes": "Field notes", resources: "Resources" };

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
