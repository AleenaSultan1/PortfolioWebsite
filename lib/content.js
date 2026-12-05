// ============================================================================
// EDIT YOUR SITE CONTENT HERE
// ----------------------------------------------------------------------------
// This is the single source of truth for everything on the site. Update the
// values below and the pages will update automatically. Look for "TODO" markers.
// ============================================================================

// Shown in the footer as "Last updated <this>". Change it when you edit the site.
export const lastUpdated = "November 2026";

export const site = {
  name: "Aleena Sultan",
  // How your name appears in citations; it is bolded in author lists.
  citationName: "Sultan, A.",
  role: "Computer Science & Engineering", // headline shown above your name
  email: "aleena.sultan@bucknell.edu",
  // Social / professional links. Leave a value empty ("") to hide that link.
  socials: {
    github: "", // TODO: e.g. "https://github.com/yourhandle"
    linkedin: "", // TODO: e.g. "https://linkedin.com/in/yourhandle"
    twitter: "", // TODO: e.g. "https://x.com/yourhandle"
    scholar: "", // TODO: Google Scholar profile, if any
  },
  // Path to your portrait in /public. Leave "" to show a placeholder.
  portrait: "/portrait.jpg",
};

// ---------------------------------------------------------------------------
// HOME / ABOUT
// ---------------------------------------------------------------------------
export const about = {
  // Optional short line under your name. "" hides it.
  tagline: "",
  // Description used by search engines and link previews.
  metaDescription:
    "Aleena Sultan, an undergraduate student from Pakistan studying Computer Science and Engineering at Bucknell University.",
  // Longer bio. Each string is its own paragraph.
  bio: [
    "Hello! I'm Aleena Sultan, an undergraduate student from Pakistan studying Computer Science and Engineering at Bucknell University. I'm passionate about tech policy, algorithmic governance, fairness, and inclusion. These interests are reflected in my work auditing carceral algorithms used in the state of Pennsylvania, and building societally driven LLMs to query policy documentation for the United Nations Economic Commission for Europe.",
    "I currently work as an undergraduate researcher at Bucknell University as part of the PA Prison Data Collective, “a coalition of researchers and justice-impacted members studying the realities faced by incarcerated people in Pennsylvania.”",
    "Outside of my academic passions, I love to travel, try new foods, and cook my way through Instagram recipes. My current new favourite is peanut chili oil noodles! 🍜",
  ],
  // Shown before the first bio paragraph. "" to remove.
  greetingEmoji: "👋",
  // Current focuses, shown as one inline line (also on the Contact page).
  // Change or clear any emoji freely.
  focus: [
    { emoji: "⚖️", label: "Algorithmic governance" },
    { emoji: "🏛️", label: "Tech policy" },
    { emoji: "🔍", label: "Carceral algorithms" },
  ],
};

// ---------------------------------------------------------------------------
// NEWS (optional). Shown on the home page as dated one-liners, newest first.
// Leave empty to hide the section. Date format: "YYYY-MM".
// ---------------------------------------------------------------------------
export const news = [
  // TODO: add news items, e.g.
  // { date: "2026-03", text: "Paper accepted at ...", href: "" },
];

// ---------------------------------------------------------------------------
// ABOUT PAGE CARD ROWS. Each row has a heading and a list of clickable cards.
// Add rows or cards freely. Rows with more than 4 cards scroll sideways.
//   title:    short title shown on the card
//   label:    one-line label under the title
//   href:     where the card links (cards with an empty href are not shown).
//             Links to other sites open in a new tab.
//   image:    path in /public (a missing file shows a placeholder)
//   imageFit: optional; "contain" for logos, otherwise the image fills the card
//   video:    optional Loom /embed/ URL. The card then plays the video in place
//             (the image is shown until play is pressed) and the title links
//             to href.
// ---------------------------------------------------------------------------
export const bannerRows = [
  {
    heading: "Work Experience",
    cards: [
      {
        title: "Punjab Safe Cities Authority",
        label: "Data Policy Architect",
        href: "/experience#data-policy-architect",
        image: "/experience/psca-logo.png",
        imageFit: "contain",
      },
      {
        title: "UNECE Policy Search",
        label: "Break Through Tech AI Studio, with UNICC",
        href: "/experience#unece-policy-search",
        image: "/banner/unece-policy-search.jpg",
      },
    ],
  },
  {
    heading: "Language technology", // TODO: rename this row if you like
    cards: [
      {
        title: "Prosodic Commons",
        label: "Match speech to its closest-sounding languages",
        href: "https://prosodic-commons.netlify.app",
        image: "/banner/prosodic-commons.jpg",
      },
      {
        title: "Pakistan Linguistic Memory Archive",
        label: "Punjabi, Sindhi and Kashmiri cultural memory",
        // TODO: switch to the live Netlify URL once it is deployed.
        href: "https://github.com/AleenaSultan1/PakistanLinguisticMemory",
        image: "/banner/linguistic-memory.jpg",
      },
      {
        title: "Lingua Lens",
        label: "Learn vocabulary from your own photos",
        href: "/projects#lingua-lens",
        image: "/banner/lingua-lens.jpg",
      },
    ],
  },
  {
    heading: "Research",
    cards: [
      {
        title: "Examining Facility-Level Biases and Harms Through Misconduct Data",
        label: "Paper on arXiv",
        href: "https://arxiv.org/abs/2612.00094",
        image: "/banner/arxiv-2612.00094.jpg",
      },
      {
        title: "Inverting the Risk Score",
        label: "Abstract, ACM EAAMO 2026",
        href: "/projects/acm-eeamo.pdf",
        image: "/banner/acm-eaamo-abstract.jpg",
      },
      {
        title: "In-Prison Punishment",
        label: "Poster at the Susquehanna Valley Undergraduate Research Symposium",
        href: "/projects/susquehanna-poster.pdf",
        image: "/banner/susquehanna-poster.jpg",
      },
    ],
  },
  {
    heading: "Personal Projects",
    cards: [
      {
        title: "Digital Himmat",
        label: "Digital rights resources in five languages",
        href: "/digital-himmat",
        image: "/banner/digital-himmat.jpg",
      },
      {
        title: "Seekers of Justice",
        label: "Code on GitHub",
        href: "https://github.com/AleenaSultan1/SeekersOfJustice",
        image: "/banner/seekers-of-justice.png",
        imageFit: "contain",
      },
      {
        title: "205 simulation game",
        label: "Code on GitHub",
        href: "https://github.com/AleenaSultan1/Simulation-Game",
        image: "/banner/205-simulation-game.jpg",
        video: "https://www.loom.com/embed/1bb2f74a12474038b498b5b672981e9e",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// PROJECTS
// ---------------------------------------------------------------------------
// Fields:
//   year:          a string, e.g. "2026" or "2025–present"
//   summary:       short one-line version for cards/previews ("" if none yet)
//   description:   the full write-up; each string is its own paragraph
//   collaborators: optional credit line shown under the description
//   tags, links, image: as before ("" image shows a placeholder)
//   logo:          optional small square icon shown beside the title
//   imageCaption:  optional caption shown under the image
//   draft:         true hides the entry from the site until it is filled in
export const projects = [
  {
    title: "Seekers of Justice",
    year: "2026",
    // Summary and description are taken from the GitHub repo description and README.
    summary:
      "Mobile application that can be used in Pakistan to record the experiential history of criminal victims both during investigations and during court hearings and trials.",
    description: [
      "This repository contains a working Android prototype: voice memos are organized by FIR-numbered case and transcribed fully offline, on-device in Urdu or English, with an English translation for Urdu memos and five automatically extracted key points per memo. No account, no server, no network needed after setup.", // TODO: README wording; rewrite for the site if you like
    ],
    collaborators: "",
    tags: ["Kotlin", "Jetpack Compose", "Room", "WorkManager", "whisper.cpp"],
    links: [
      { label: "GitHub", href: "https://github.com/AleenaSultan1/SeekersOfJustice" },
    ],
    image: "",
    logo: "/projects/seekers-of-justice.png",
  },
  {
    title: "Prosodic Commons",
    year: "2026",
    summary:
      "A tool that matches recorded speech to the languages it sounds closest to, so speech technology for low-resource languages can learn from its true acoustic neighbors.",
    description: [
      "Prosodic Commons is a tool for speech technology in low-resource languages. You can upload an audio dataset, or speak and record your own voice. The tool listens to the intonation, accent and rhythm of that speech and matches it with its closest language neighbor.",
      "Transfer learning for under-resourced languages usually defaults to languages that are lexically or geographically close. Prosodic Commons does something different. It identifies the languages that sound the closest, and draws on them to train speech technology for lower-resource language datasets.",
      "I made it as a project for the Brown University Justice Hackathon. It is now being used by the Computational Linguistics Lab at Indiana University to build a Kashmiri corpus, in collaboration with the Mozilla Data Collective and the Common Voice Foundation.",
    ],
    collaborators: "",
    tags: [],
    links: [{ label: "Live site", href: "https://prosodic-commons.netlify.app" }],
    image: "/projects/prosodic-commons.jpg",
    imageCaption: "Brown University Machine Learning and Justice Conference",
  },
  {
    title: "Lingua Lens",
    year: "2026",
    summary:
      "A deep learning app that circles the objects in your photos and names them in the language you're learning, so you learn vocabulary from your own surroundings.",
    description: [
      "Lingua Lens is an application for language learners, built as my deep learning project. You take a picture, or upload one from your phone. It identifies and circles the objects in that picture and labels them in the language you are trying to learn.",
      "Language learning tools such as Duolingo teach you very specific phrases. They assume you will be in a very particular environment. Lingua Lens is catered to your environment instead. You pick up words from the world around you, so the vocabulary you learn is important and useful to your specific context.",
      "The first version labels scenes and writes captions in Hungarian.",
    ],
    collaborators: "With Ngoc Linh Le (Mount Holyoke)",
    tags: [
      "Python",
      "PyTorch",
      "YOLOv8",
      "ResNet-18 + LSTM attention",
      "MarianMT",
      "COCO",
    ],
    links: [
      { label: "Poster", href: "/projects/lingua-lens-poster.pdf" },
      { label: "Technical report", href: "/projects/lingua-lens-report.pdf" },
    ],
    image: "/projects/lingua-lens.png",
  },
  {
    title: "Digital Himmat",
    year: "2025",
    summary:
      "A multilingual repository of digital rights and digital policing resources, available in Urdu, Sindhi, Balochi, Pashto and Punjabi, so that language is no longer a barrier to public support.",
    description: [
      "Most digital reporting and digital policing resources in Pakistan exist only in English, or mostly in Urdu, which many people are not fluent in or have not received formal education in. Digital Himmat is my attempt to change that. It is a small repository that brings together the digital rights and digital policing material available to people, all in one place. Visitors can navigate it in Urdu, and in Sindhi, Balochi, Pashto and Punjabi, the four major provincial languages of Pakistan. I built it to be inclusive. People should be able to receive and make use of the resources of public institutions. They should not be hindered by language barriers.",
    ],
    collaborators: "",
    tags: [],
    links: [{ label: "Live site", href: "/digital-himmat" }],
    image: "/projects/digital-himmat.png",
  },
  {
    title: "Pakistan Linguistic Memory Archive",
    year: "2025–present",
    summary:
      "An archive of oral and digital histories in Punjabi, Sindhi and Kashmiri, building the first Kashmiri corpus from my granddad's recordings and those of other speakers.",
    description: [
      "Pakistan's linguistic diversity is poorly represented in digital systems. The Pakistan Linguistic Memory Archive is an archival website that preserves oral and digital histories for under-resourced languages, starting with Punjabi, Sindhi and Kashmiri. It is a way to preserve the history of Pakistan and of Pakistani culture, especially that of marginalized communities, so that their language, history and culture are not lost or forgotten.",
      "The project is personal. It grew out of my own Kashmiri Punjabi heritage, and I began it as a way to connect with my granddad. It is still in the works. Right now I am building a Kashmiri corpus, the first of its kind, from my granddad's recordings and from recordings by other Kashmiri speakers. I am doing this in collaboration with people at Indiana University, the Mozilla Data Collective and the Common Voice Foundation.",
      "The archive asks a question. Can computational infrastructure, such as corpora, embeddings and retrieval, improve access to culturally grounded knowledge in low-resource languages? It then uses that same infrastructure to measure where AI systems serve these languages unevenly. The work draws on scholarship in decoloniality, science and technology studies, and low-resource NLP. It does not claim that a prototype settles any of those debates.",
    ],
    collaborators: "",
    tags: [],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/AleenaSultan1/PakistanLinguisticMemory",
      },
    ],
    image: "/projects/linguistic-memory.png",
  },
];

// ---------------------------------------------------------------------------
// PROFESSIONAL EXPERIENCE
// ---------------------------------------------------------------------------
// Fields:
//   title:         the role / project name (also used for the #anchor link)
//   org:           organisation(s)
//   period:        e.g. "Jun 2024 – Aug 2024"
//   logo:          optional small square logo shown beside the title
//   summary, description, collaborators, links, image: as in PROJECTS
export const experience = [
  {
    title: "Data Policy Architect",
    org: "Punjab Safe Cities Authority",
    period: "2025–present",
    logo: "/experience/psca-logo.png",
    summary:
      "Linked more than 100,000 police records across five stations so that people scattered across police, court and prison databases could be recognized as the same person.",
    description: [
      "At Anarkali Police Station, I was first asked to train an XLM-RoBERTa model to pull structured fields (parties, offense types, locations, dates) out of First Information Reports written in Urdu, Roman Urdu and English. The model stalled at around 63% F1. When I compared the digital records against the paper originals, the reason was clear: the same person showed up differently across police, court and prison records, with names spelled differently, ID numbers mis-scanned and parentage entered inconsistently.",
      "So I cleaned and standardized more than 100,000 FIRs across five stations and built a system that could tell when two records referred to the same person, even with spelling variations and scanning errors. On a hand-checked sample it reached 92.3% precision and 87% recall. Linked records matter: without them, someone can wait in prison for years because their case never reached a court record, and a lost child can go unmatched because a name was written differently at another station.",
      "I also built an offline Android app that transcribes Urdu and Shahmukhi Punjabi on the device, so that accounts from women in prison and victims' families could become part of the record without sending sensitive audio to the cloud, and I audited data handling across the five stations.",
    ],
    links: [],
  },
  {
    title: "UNECE Policy Search",
    org: "Break Through Tech AI Studio, in partnership with UNICC",
    period: "2024",
    summary:
      "A multilingual LLM search tool for UNECE policy documents. I built the frontend and the multilingual retrieval pipeline.",
    description: [
      "A societally driven LLM tool that lets people query policy documentation from the United Nations Economic Commission for Europe. I built the frontend. I also tokenized the policy passages to make them searchable, and used multilingual embeddings to train the model so it can retrieve across languages.",
    ],
    collaborators:
      "Built with Lucy King, Sadia Sharmin, Chinmayi Ranade and Hailey Victoria Manuel.",
    links: [
      { label: "GitHub", href: "https://github.com/lucyking140/ai-studio-unicc" },
      {
        label: "UNICC feature",
        href: "https://www.unicc.org/news/2025/01/29/transformative-ai-solutions-through-academic-partnerships/",
      },
    ],
    image: "/experience/unicc.png",
  },
];

// ---------------------------------------------------------------------------
// RESEARCH  (includes working papers / in-preparation work)
// ---------------------------------------------------------------------------
// Each project is written as a short case study. Use the `status` field to be
// honest about stage without publicising unfinished results.
export const research = [
  {
    title:
      "In-Prison Punishment: Institutional Disparities in Misconduct Charges and Outcomes",
    status: "Ongoing",
    period: "",
    context: "Supervised by Prof. Darakhshan Mir, Bucknell University",
    body: [
      "Assessment of prison misconduct and associated disciplinary actions reflects larger institutional policies of punishment, determining the quality of life and mental health of those in correctional facilities as well as post-release outcomes. One specific way in which misconduct charges impact people's in-prison experience (beyond the specific punishment being meted out) is by being fed as input variables to various predictive risk assessment algorithms, such as those that evaluate the risk of an incarcerated person re-offending (also termed recidivism, therefore impacting parole decisions) as well as the level of custody (or housing security) of an incarcerated person.",
      "Predictive risk assessment tools such as the Pennsylvania Additive Classification Tool (previously used at admission for determining the security of housing and access to vocational and mandatory programming in the Pennsylvania Department of Corrections) and STRONG-R (used in PA and other states) are meant to apply uniformly state-wide.",
      "In this research, we examine the institutional variability of misconduct charges and their outcomes in the PA Department of Corrections (PADOC). Such a framing helps us consider an institution itself to be a variable of analysis, rather than only the incarcerated individual.",
    ],
    // Working papers / presentations tied to this project.
    // Publications, posters and talks. Shown as citation rows.
    // Links: fill in any of pdf / slides / code; empty ones are hidden.
    outputs: [
      {
        authors: "Sultan, A., et al.",
        type: "Peer-reviewed Paper",
        title:
          "One Algorithm, Two Dozen Prison Cultures: Unpacking Facility-Level Biases and Harms contained in Inputs to Carceral Algorithms",
        venue: "ACM FAccT",
        year: "2026",
        status: "Under Review",
        links: { preprint: "https://arxiv.org/abs/2612.00094" },
      },
      {
        authors: "Sultan, A., et al.",
        type: "Peer-reviewed Poster",
        title:
          "Inverting the Risk Score: Measuring Institutional Harm to Incarcerated Individuals",
        venue: "ACM EAAMO",
        year: "2026",
        status: "Accepted",
        links: { abstract: "/projects/acm-eeamo.pdf" },
      },
      {
        authors: "Upadhya, S., et al., incl. Sultan, A.",
        type: "Peer-reviewed Lightning Talk",
        title:
          "Using Machine Learning to Examine Justice in a Carceral Algorithm Used in Pennsylvania Prisons: The Case of STRONG-R",
        venue: "Brown Conference on Machine Learning and Social Justice",
        year: "2026",
        status: "Accepted",
        links: {
          abstract: "/projects/brown-mlsj-abstract.pdf",
          slides: "/projects/lightning-talk-brown.pdf",
        },
      },
      {
        authors: "Sultan, A., et al.",
        type: "Poster",
        title:
          "In-Prison Punishment: Institutional Disparities in Misconduct Charges and Outcomes",
        venue: "Susquehanna Valley Undergraduate Research Symposium",
        year: "2026",
        status: "Accepted",
        links: { pdf: "/projects/susquehanna-poster.pdf" },
      },
    ],
  },
  {
    title: "Investigating Gender Bias in IMU-based Gait Authentication Systems",
    status: "Ongoing",
    period: "",
    context: "Supervised by Prof. Rajesh Kumar, Bucknell University",
    body: [
      "Advancements in technology have significantly improved user authentication methods, enhancing security in both physical and digital domains. Authentication typically falls into three categories: knowledge-based (e.g., passwords), object-based (e.g., keycards), and biometric-based (e.g., fingerprints, facial recognition, gait). Among these, gait recognition (a behavioral biometric that identifies individuals based on their walking patterns) offers a contactless and unobtrusive solution.",
      "However, its reliability is influenced by intra-personal and environmental variations such as changes in footwear, walking speed, and clothing. This research investigates the accuracy and fairness of gait recognition systems, with a focus on performance across different genders. The goal is to assess whether gait-based authentication can serve as an equitable and dependable biometric solution in real-world applications.",
    ],
    outputs: [
      {
        authors: "Sultan, A.",
        type: "Presentation",
        title: "Investigating Gender Bias in IMU-based Gait Recognition Systems",
        venue: "Bucknell Program for Undergraduate Research (PUR)", // TODO: confirm event name (file was named "PUR")
        year: "", // TODO: add the year you presented
        status: "",
        links: { slides: "/projects/imu-gait-pur-presentation.pdf" },
      },
    ],
  },
];

// Optional intro paragraph shown at the top of the Research page.
export const researchIntro =
  "My research sits between algorithmic systems and social justice. Below are the two projects I'm actively working on, described in terms of their questions and methods. Publications and working papers are linked under each project as they become available.";

// ---------------------------------------------------------------------------
// CONTACT PAGE
// ---------------------------------------------------------------------------
export const contact = {
  // TODO: default wording, replace with your own if you like.
  intro:
    "The best way to reach me is by email. I'm happy to talk about research, collaborations, or projects.",
  // Short facts shown as labelled rows. Taken from your bio; edit freely.
  details: [
    { label: "based at", text: "Bucknell University, PA" },
    { label: "currently", text: "Undergraduate researcher, PA Prison Data Collective" },
  ],
};
