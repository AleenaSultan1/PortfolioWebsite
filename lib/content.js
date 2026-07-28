// ============================================================================
// EDIT YOUR SITE CONTENT HERE
// ----------------------------------------------------------------------------
// This is the single source of truth for everything on the site. Update the
// values below and the pages will update automatically. Look for "TODO" markers.
// ============================================================================

export const site = {
  name: "Aleena Sultan", // TODO: confirm your name / how you want it shown
  role: "Researcher & Developer", // TODO: your headline / title
  email: "26100179@lums.edu.pk", // TODO: the email you want public
  // Social / professional links. Leave a value empty ("") to hide that link.
  socials: {
    github: "", // TODO: e.g. "https://github.com/yourhandle"
    linkedin: "", // TODO: e.g. "https://linkedin.com/in/yourhandle"
    twitter: "", // TODO: e.g. "https://x.com/yourhandle"
    scholar: "", // TODO: Google Scholar profile, if any
  },
  // Path to your portrait, placed in /public. Leave "" to hide the hero image.
  portrait: "", // TODO: e.g. "/portrait.jpg" (drop the file in /public)
};

// ---------------------------------------------------------------------------
// HOME / ABOUT
// ---------------------------------------------------------------------------
export const about = {
  // Short line under your name in the hero.
  tagline:
    "I work at the intersection of research and software — building tools and studying the questions behind them.", // TODO
  // Longer bio. Each string is its own paragraph.
  bio: [
    "TODO: Write a paragraph about who you are, what you study or build, and what drives your work. Keep it warm and specific — a few sentences is plenty.",
    "TODO: A second paragraph about your current focus, affiliation (e.g. your university/lab), and where you're headed next.",
  ],
  // Optional short list of current focuses shown as small tags.
  focus: ["TODO: interest one", "TODO: interest two", "TODO: interest three"],
};

// ---------------------------------------------------------------------------
// CODING PROJECTS
// ---------------------------------------------------------------------------
export const projects = [
  {
    title: "TODO: Project name",
    year: "2026",
    // One-to-two sentence description of what it is and what you built.
    description:
      "TODO: What does it do, what problem does it solve, and what was your role? Mention the stack briefly.",
    tags: ["TODO: e.g. Python", "React", "ML"],
    links: [
      // { label: "GitHub", href: "https://github.com/..." },
      // { label: "Live demo", href: "https://..." },
    ],
    image: "", // TODO: optional "/projects/name.png" placed in /public/projects
  },
  {
    title: "TODO: Second project",
    year: "2025",
    description: "TODO: Description of the second project.",
    tags: ["TODO"],
    links: [],
    image: "",
  },
];

// ---------------------------------------------------------------------------
// RESEARCH  (includes working papers / in-preparation work)
// ---------------------------------------------------------------------------
// Each project is written as a short case study. Use the `status` field to be
// honest about stage without publicising unfinished results.
export const research = [
  {
    title: "TODO: Research project one",
    status: "Ongoing", // e.g. "Ongoing", "Data collection", "In preparation"
    period: "2025 – present",
    // Where it lives — lab, course, advisor, institution.
    context: "TODO: e.g. Supervised by Prof. X, LUMS",
    // Each string is a paragraph. Frame the *question* and *method*, not results.
    body: [
      "TODO: What is the research question and why does it matter? Set up the motivation.",
      "TODO: What is your approach / method, and what is your role? Describe the process (this is what signals rigour).",
      "TODO: What stage is it at and what comes next? You can describe aims without disclosing unpublished findings.",
    ],
    // Optional: working papers or outputs tied to this project.
    outputs: [
      // { label: "Working paper (in preparation)", href: "" },
    ],
  },
  {
    title: "TODO: Research project two",
    status: "In preparation",
    period: "2024 – present",
    context: "TODO: context",
    body: [
      "TODO: Motivation and question.",
      "TODO: Method and your contribution.",
      "TODO: Status and next steps.",
    ],
    outputs: [],
  },
];

// Optional intro paragraph shown at the top of the Research page.
export const researchIntro =
  "My research is currently in progress. Below are the two projects I'm actively working on, described in terms of their questions and methods. Publications and working papers will be linked here as they become available."; // TODO

// ---------------------------------------------------------------------------
// WRITING
// ---------------------------------------------------------------------------
export const writing = [
  {
    title: "TODO: Piece title",
    date: "2026",
    // Where it was published, or "Personal essay" / "Blog".
    outlet: "TODO: outlet or self-published",
    blurb: "TODO: One or two sentences describing the piece.",
    href: "", // TODO: link to the piece, if online
  },
  {
    title: "TODO: Second piece",
    date: "2025",
    outlet: "TODO",
    blurb: "TODO: description.",
    href: "",
  },
];
