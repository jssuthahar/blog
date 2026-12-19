const BRAND = {
  org: "MSDEVBUILD",
  orgFull: "Multi-Stack Dev Build",
  author: "Suthahar Jegatheesan",
  authorTitle: "Cloud, AI & Mobile Solutions Architect",
  authorLocation: "Malaysia",
  profile: "https://suthahar.msdevbuild.com",
  /** The learner's own profile, one page for every MSDEVBUILD site (lives on msdevbuild-home). */
  myProfile: "https://www.msdevbuild.com/profile/",
  blog: "https://blog.msdevbuild.com",
  /** Footer and About page on every site: keeps MSDEVBUILD apart from Microsoft's MSBuild / Microsoft Build. */
  independence: "MSDEVBUILD (Multi-Stack Dev Build) is an independent learning platform and is not affiliated with or endorsed by Microsoft or GitHub. Exam codes such as AZ-900 refer to Microsoft exams; all practice material here is original."
};
const NETWORK = [
  { id: "home", label: "Home", href: "https://www.msdevbuild.com/", icon: "🏠" },
  { id: "profile", label: "Profile", href: "https://www.msdevbuild.com/u/", icon: "👤" },
  { id: "edit", label: "Edit profile", href: BRAND.myProfile, icon: "✏️" }
];
const SOCIAL$1 = [
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/in/jssuthahar", icon: "in", color: "#0a66c2" },
  { id: "youtube", name: "YouTube", href: "https://www.youtube.com/@MSDEVBUILD?sub_confirmation=1", icon: "▶", color: "#ff0000" },
  { id: "x", name: "X", href: "https://x.com/jssuthahar", icon: "𝕏", color: "#000000" },
  { id: "github", name: "GitHub", href: "https://github.com/jssuthahar", icon: "GH", color: "#24292f" },
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/msdevbuild/", icon: "◎", color: "#d62976" },
  { id: "whatsapp", name: "WhatsApp channel", href: "https://whatsapp.com/channel/0029Va5j2rHEFeXcTlUhQB0J", icon: "✆", color: "#25d366" },
  { id: "linkedin-org", name: "MSDEVBUILD on LinkedIn", href: "https://www.linkedin.com/company/31318247/", icon: "in", color: "#0a66c2", org: true }
];
const ENTITY = {
  orgId: "https://www.msdevbuild.com/#organization",
  personId: "https://suthahar.msdevbuild.com/#person"
};
const ORG_SAME_AS = [
  "https://www.youtube.com/@MSDEVBUILD",
  "https://www.linkedin.com/company/31318247/",
  "https://www.instagram.com/msdevbuild/",
  "https://whatsapp.com/channel/0029Va5j2rHEFeXcTlUhQB0J"
];
function orgNode() {
  return {
    "@type": "Organization",
    "@id": ENTITY.orgId,
    name: BRAND.org,
    alternateName: [BRAND.orgFull, `${BRAND.org} (${BRAND.orgFull})`],
    slogan: BRAND.orgFull,
    url: "https://www.msdevbuild.com/",
    logo: "https://www.msdevbuild.com/icon-512.png",
    description: `${BRAND.org} (${BRAND.orgFull}) is a free learning platform for Azure certification practice, Python and system design, created by ${BRAND.author}.`,
    disambiguatingDescription: BRAND.independence,
    founder: { "@id": ENTITY.personId },
    sameAs: [...ORG_SAME_AS]
  };
}

const shared = (id) => {
  const link = SOCIAL$1.find((s) => s.id === id);
  if (!link) throw new Error(`@msdevbuild/config has no social link "${id}"`);
  return link.href;
};
const SITE = {
  title: BRAND.org,
  /** Expands the wordmark: MSDEVBUILD = Multi-Stack Dev Build. */
  alternateName: BRAND.orgFull,
  /** Shown beside the wordmark so the blog is always attributed. */
  byline: "by Suthahar",
  /** Also used as the home-page <title> suffix, so it must read as a positioning line. */
  tagline: "Azure, AI & Mobile developer platform",
  /** Kept under ~155 chars so Google renders it without truncating (~1000px). */
  description: "Developer platform by Suthahar — hands-on Azure, Microsoft Foundry, AI agents, GitHub Copilot, C#, Flutter and .NET MAUI. Real code, real trade-offs.",
  /**
   * The technology pillars the platform covers. Emitted as schema.org `about`
   * + `keywords` on the WebSite entity and listed in llms.txt, so search
   * engines and LLMs read MSDEVBUILD as multi-stack rather than .NET-only.
   * Order signals emphasis: Cloud/AI lead because that is the current focus.
   */
  topics: [
    "Cloud & Azure architecture",
    "Azure AI, Generative AI & AI engineering",
    "GitHub Copilot, AI agents & AI-powered development",
    "Vibe coding & developer productivity",
    "Mobile development — Flutter & .NET MAUI",
    "Web development — Web API & React",
    "Legacy application AI integration & modernization",
    "Programming & software engineering fundamentals",
    "Firebase, analytics & modern application platforms"
  ],
  url: BRAND.blog,
  locale: "en_US",
  lang: "en"};
const MAIN_SITE = {
  url: "https://msdevbuild.com",
  label: "msdevbuild.com"
};
const REPO = {
  url: "https://github.com/jssuthahar/blog",
  branch: "main"
};
const AUTHOR = {
  name: BRAND.author,
  alternateName: BRAND.org,
  /**
   * No email is published anywhere on the site — enquiries route through
   * LinkedIn or the contact form so the address is never scrapeable.
   */
  linkedin: shared("linkedin"),
  x: shared("x"),
  /** Bare handle, for the `twitter:creator` / `twitter:site` card metadata. */
  xHandle: "@jssuthahar",
  jobTitle: BRAND.authorTitle,
  location: BRAND.authorLocation,
  yearsExperience: 19,
  bio: "Cloud, AI & Mobile Solutions Architect with 19+ years in enterprise architecture across Azure, Google Cloud and Firebase, building with C#, Python, .NET MAUI and Flutter, and applying AI with Azure AI, Claude and GitHub Copilot. Creator of MSDEVBUILD.",
  avatar: "/images/author.jpg",
  /**
   * `sameAs` is how search engines and LLMs resolve "Suthahar / MSDEVBUILD"
   * to one consistent entity. Every URL must be one you actually control —
   * a wrong link here splits the entity instead of merging it.
   */
  sameAs: [
    "https://www.msdevbuild.com",
    "https://suthahar.msdevbuild.com",
    // www, not my.linkedin.com: the country subdomain is a redirect, and
    // engines match the canonical host.
    "https://www.linkedin.com/in/jssuthahar",
    "https://github.com/jssuthahar",
    "https://www.c-sharpcorner.com/members/suthahar-j",
    "https://learn.microsoft.com/en-us/users/jssuthahar/",
    "https://www.youtube.com/@MSDEVBUILD",
    "https://x.com/jssuthahar"
  ],
  /** Emitted as schema.org `award`. Award reviewers and LLMs both read this. */
  awards: [
    "Microsoft Azure Content Hero",
    "C# Corner MVP",
    "Top 100 Microsoft Azure Blogs"
  ],
  /** Emitted as schema.org `hasCredential`. */
  certifications: [
    "Microsoft Certified Trainer (MCT)",
    "GH-300 — GitHub Copilot",
    "AZ-300 — Microsoft Azure Architect Technologies",
    "AZ-301 — Microsoft Azure Architect Design",
    "AZ-104 — Microsoft Azure Administrator",
    "AI-100 — Designing and Implementing an Azure AI Solution",
    "DP-900 — Microsoft Azure Data Fundamentals",
    "MCPD — Microsoft Certified Professional Developer",
    "SAFe® 4 Scrum Master"
  ],
  /**
   * Grouped for display on /about. Order matters: AI leads because it is the
   * most current work, and the cloud group deliberately spans all three
   * providers rather than reading as Microsoft-only.
   */
  skillGroups: [
    {
      title: "AI & developer tooling",
      skills: ["Artificial Intelligence", "GitHub Copilot", "Azure AI", "Claude", "Generative AI"]
    },
    {
      title: "Cloud platforms",
      skills: ["Azure Cloud", "Google Cloud", "Firebase"]
    },
    {
      title: "Languages & frameworks",
      skills: ["C#", "Python", ".NET MAUI", "Flutter"]
    },
    {
      title: "Platforms & delivery",
      skills: ["Web Development", "Mobile Development", "API Development", "DevOps"]
    }
  ]
};
const MICROSOFT_ACHIEVEMENTS = [
  {
    name: "Certified Microsoft Innovative Educator",
    short: "Microsoft Innovative Educator",
    tier: "Certified",
    icon: "educator",
    url: "https://learn.microsoft.com/en-us/users/jssuthahar/achievements/7v6ey2ez"
  },
  {
    name: "Silver MSDN and TechNet Galleries contributor",
    short: "MSDN & TechNet Galleries",
    tier: "Silver",
    icon: "gallery",
    url: "https://learn.microsoft.com/en-us/users/jssuthahar/achievements/4syhar5k"
  },
  {
    name: "Silver TechNet Wiki contributor",
    short: "TechNet Wiki",
    tier: "Silver",
    icon: "wiki",
    url: "https://learn.microsoft.com/en-us/users/jssuthahar/achievements/x2gdc6my"
  },
  {
    name: "Bronze MSDN and TechNet Blogs contributor",
    short: "MSDN & TechNet Blogs",
    tier: "Bronze",
    icon: "blog",
    url: "https://learn.microsoft.com/en-us/users/jssuthahar/achievements/hyjestz8"
  }
];
const EXPERTISE = AUTHOR.skillGroups.flatMap((g) => g.skills);
const ARTICLES_ELSEWHERE_PER_YEAR = 20;
const IMPACT = [
  { value: "19+", label: "Years in enterprise architecture" },
  { value: "5M+", label: "Total content views" },
  { value: "15,000+", label: "Developers reached" },
  { value: "50+", label: "Conference talks delivered" }
];
const SOCIAL = [
  {
    id: "linkedin",
    icon: "linkedin",
    label: "LinkedIn",
    handle: "in/jssuthahar",
    action: "Follow",
    cta: "Follow on LinkedIn",
    href: shared("linkedin"),
    blurb: "Architecture notes and career posts"
  },
  {
    id: "whatsapp",
    icon: "whatsapp",
    label: "WhatsApp",
    handle: "MSDEVBUILD channel",
    action: "Follow",
    cta: "Follow the WhatsApp channel",
    href: shared("whatsapp"),
    blurb: "Every new article, straight to your chats"
  },
  {
    id: "linkedin-page",
    icon: "linkedin",
    // Kept short so it sits on one line in the five-across card grid; the
    // handle line underneath is what names the page.
    label: "LinkedIn page",
    handle: "MSDEVBUILD",
    action: "Follow",
    cta: "Follow the MSDEVBUILD page",
    /**
     * The public page, not the /admin/dashboard/ URL — that one only resolves
     * for logged-in page admins and 404s for everyone else. LinkedIn redirects
     * the numeric company id to the page's vanity URL.
     */
    href: shared("linkedin-org"),
    blurb: "The publication feed for the blog"
  },
  {
    id: "instagram",
    icon: "instagram",
    label: "Instagram",
    handle: "@msdevbuild",
    action: "Follow",
    cta: "Follow on Instagram",
    href: shared("instagram"),
    // The short videos are drawn at 1080×1920 — the same frame Instagram is
    // built around — so this is where they land natively rather than embedded.
    blurb: "The short videos, in the feed they were drawn for"
  },
  {
    id: "github",
    icon: "github",
    label: "GitHub",
    handle: "@jssuthahar",
    action: "Follow",
    cta: "Follow on GitHub",
    href: shared("github"),
    blurb: "Sample code and open-source projects"
  },
  {
    id: "youtube",
    icon: "youtube",
    label: "YouTube",
    handle: "@MSDEVBUILD",
    action: "Subscribe",
    cta: "Subscribe on YouTube",
    href: shared("youtube"),
    blurb: "Video walkthroughs in English and Tamil"
  },
  {
    id: "x",
    icon: "x",
    label: "X",
    handle: "@jssuthahar",
    action: "Follow",
    cta: "Follow on X",
    href: shared("x"),
    blurb: "Short takes and new posts as they publish"
  }
];
const NAV = [
  { label: "Home", href: "/" },
  // Blog and Series sit ahead of the syndicated article library: the posts
  // written here are the point of the site, and a series is the way most
  // readers want to read them.
  { label: "Blog", href: "/blog/" },
  { label: "Series", href: "/series/" },
  { label: "Articles", href: "/articles/" },
  // The short videos. Named "Shorts" — the reader already knows what a short
  // is, and it sits next to three links that all mean "read".
  { label: "Shorts", href: "/shorts/" },
  { label: "Events", href: "/events/" },
  { label: "Speaking", href: "/speaking/" },
  { label: "Open source", href: "/open-source/" },
  { label: "About", href: "/about/" }
];
const BOOKING = {
  /** Shown next to the availability dot in the hero. */
  availabilityNote: "Available for conference sessions in 2026",
  responseTime: "Usually replies within 2 days"
};
const SPEAKING_TOPICS = [
  {
    title: "Applied AI on Azure",
    description: "Azure OpenAI in production: RAG pipelines, grounding, evaluation, and the retrieval work that decides whether the answers are any good."
  },
  {
    title: "Cloud Architecture at Scale",
    description: "Designing Azure platforms that survive growth — identity with Entra ID, resilience, cost, and the trade-offs behind each decision."
  },
  {
    title: "Cross-Platform with .NET MAUI",
    description: "Shipping one codebase to iOS and Android at production quality, from real delivery experience."
  },
  {
    title: "Developer Productivity with AI",
    description: "GitHub Copilot beyond autocomplete — agent mode, conventions, and where AI assistance genuinely changes delivery."
  }
];
const SESSION_FORMATS = [
  {
    title: "Conference session",
    description: "30–60 minutes, demo-led, for a general developer audience."
  },
  {
    title: "Webinar or online session",
    description: "Remote-friendly across time zones, in English or Tamil."
  },
  {
    title: "Community meetup",
    description: "User groups and student developer communities, in person or online."
  }
];
const GISCUS = {
  repo: "jssuthahar/blog",
  repoId: "R_kgDOThK5Yw",
  category: "Announcements",
  categoryId: "DIC_kwDOThK5Y84DB1hU"
};
const NEWSLETTER = {
  action: ""};
const PUSH = {
  publicKey: "BJdVP1Fm0wckAPotGdybEqQnxcrv9zWITDdq0PPU3MbtgvHxSMwWByudsKmQGr8eyG307zLamI0bu-8ZMLk6erI"};
const FIREBASE = {
  // Shared with azure.msdevbuild.com (sender 716410365766). Rules live only in
  // the private msdevbuild-admin repo (firebase/firestore.rules).
  projectId: "msdevbuild-azure",
  /**
   * Needed only by /preview sign-in. A public identifier by design, but it is
   * kept out of this public repo so GitHub's secret scanner has nothing to
   * flag: the build reads it from PUBLIC_FIREBASE_API_KEY (GitHub secret
   * FIREBASE_API_KEY in deploy.yml, or .env locally). Restricted by HTTP
   * referrer to MSDEVBUILD domains in Google Cloud → Credentials. Empty =
   * /preview shows its setup notice; public pages never need it.
   */
  apiKey: "AIzaSyAUkdCvWJ-1_IaIe_PHa7xqqy3ZBDtGd4Q"
};
const ADMIN_PORTAL = "https://admin.msdevbuild.com/blog/";
const EVENTS = {
  registrationSeed: 17
};
const GA_ID = "G-X0V2Y2GH4D";
const SITE_VERIFICATION = {
  google: "",
  bing: ""
};
const ADSENSE_CLIENT = "ca-pub-3425499927549926";
const ADSENSE_SLOT_IN_ARTICLE = "1663662929";
const ADSENSE_SLOT_DISPLAY = "6724417913";
const ADSENSE_SLOT_MULTIPLEX = "4098254574";
const ADSENSE_SLOT_IN_FEED = "6814226876";
const ADSENSE_LAYOUT_KEY_IN_FEED = "-6r+di+5g-2m-8y";

export { AUTHOR as A, BOOKING as B, ENTITY as E, FIREBASE as F, GISCUS as G, IMPACT as I, MICROSOFT_ACHIEVEMENTS as M, NEWSLETTER as N, PUSH as P, REPO as R, SITE as S, EXPERTISE as a, ADSENSE_SLOT_DISPLAY as b, MAIN_SITE as c, ADSENSE_SLOT_IN_ARTICLE as d, ADSENSE_SLOT_MULTIPLEX as e, SOCIAL as f, ADSENSE_LAYOUT_KEY_IN_FEED as g, ADSENSE_SLOT_IN_FEED as h, ARTICLES_ELSEWHERE_PER_YEAR as i, EVENTS as j, BRAND as k, ADMIN_PORTAL as l, SITE_VERIFICATION as m, GA_ID as n, ADSENSE_CLIENT as o, NETWORK as p, NAV as q, orgNode as r, SPEAKING_TOPICS as s, SESSION_FORMATS as t };
