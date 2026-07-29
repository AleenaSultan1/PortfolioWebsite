// ============================================================================
// EDIT YOUR SITE CONTENT HERE
// ----------------------------------------------------------------------------
// This is the single source of truth for everything on the site. Update the
// values below and the pages will update automatically. Look for "TODO" markers.
// ============================================================================

export const site = {
  name: "Aleena Sultan",
  role: "Computer Science & Engineering", // headline shown above your name
  email: "aleena.sultan@bucknell.edu",
  // Social / professional links. Leave a value empty ("") to hide that link.
  socials: {
    github: "", // TODO: e.g. "https://github.com/yourhandle"
    linkedin: "", // TODO: e.g. "https://linkedin.com/in/yourhandle"
    twitter: "", // TODO: e.g. "https://x.com/yourhandle"
    scholar: "", // TODO: Google Scholar profile, if any
  },
  // Path to your portrait, placed in /public. Leave "" to show a placeholder.
  // To add your photo: drop the file in /public (e.g. public/portrait.jpg)
  // and set this to "/portrait.jpg".
  portrait: "/portrait.jpg",
};

// ---------------------------------------------------------------------------
// HOME / ABOUT
// ---------------------------------------------------------------------------
export const about = {
  // Short line under your name in the hero.
  tagline:
    "Studying algorithmic governance and tech policy — from auditing carceral algorithms to building societally driven LLMs.",
  // Longer bio. Each string is its own paragraph.
  bio: [
    "Hello! I'm Aleena Sultan, a Computer Science and Engineering undergraduate from Pakistan, studying at Bucknell University in PA. I'm interested in studying algorithmic governance and tech policy. This interest is reflected in my work auditing carceral algorithms used in the state of Pennsylvania, and building societally driven LLMs to query policy documentation for the United Nations Economic Commission for Europe.",
    "I currently work as a research intern at Bucknell University as part of the PA Prison Data Collective, “a coalition of researchers and justice-impacted members studying the realities faced by incarcerated people in Pennsylvania.”",
  ],
  // Optional short list of current focuses shown as small tags.
  focus: ["Algorithmic governance", "Tech policy", "Carceral algorithms"],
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
    title:
      "In-Prison Punishment: Institutional Disparities in Misconduct Charges and Outcomes",
    status: "Ongoing",
    period: "",
    context: "Supervised by Prof. Darakhshan Mir, Bucknell University",
    body: [
      "Assessment of prison misconduct and associated disciplinary actions reflects larger institutional policies of punishment, determining the quality of life and mental health of those in correctional facilities as well as post-release outcomes. One specific way in which misconduct charges impact people's in-prison experience — beyond the specific punishment being meted out — is by being fed as input variables to various predictive risk assessment algorithms, such as those that evaluate the risk of an incarcerated person re-offending (also termed recidivism, therefore impacting parole decisions) as well as the level of custody (or housing security) of an incarcerated person.",
      "Predictive risk assessment tools such as the Pennsylvania Additive Classification Tool (previously used at admission for determining the security of housing and access to vocational and mandatory programming in the Pennsylvania Department of Corrections) and STRONG-R (used in PA and other states) are meant to apply uniformly state-wide.",
      "In this research, we examine the institutional variability of misconduct charges and their outcomes in the PA Department of Corrections (PADOC). Such a framing helps us consider an institution itself to be a variable of analysis, rather than only the incarcerated individual.",
    ],
    // Working papers / presentations tied to this project.
    outputs: [
      {
        label:
          "Sultan, A. “In-Prison Punishment: Institutional Disparities in Misconduct Charges and Outcomes.” Susquehanna Valley Undergraduate Research Symposium, 2026. (Accepted)",
        href: "",
      },
      {
        label:
          "Sultan, A. Lightning talk, Brown Conference on Machine Learning and Social Justice, 2026. (Abstract submitted)",
        href: "",
      },
    ],
  },
  {
    title: "Investigating Gender Bias in IMU-based Gait Authentication Systems",
    status: "Ongoing",
    period: "",
    context: "Supervised by Prof. Rajesh Kumar, Bucknell University",
    body: [
      "Advancements in technology have significantly improved user authentication methods, enhancing security in both physical and digital domains. Authentication typically falls into three categories: knowledge-based (e.g., passwords), object-based (e.g., keycards), and biometric-based (e.g., fingerprints, facial recognition, gait). Among these, gait recognition — a behavioral biometric that identifies individuals based on their walking patterns — offers a contactless and unobtrusive solution.",
      "However, its reliability is influenced by intra-personal and environmental variations such as changes in footwear, walking speed, and clothing. This research investigates the accuracy and fairness of gait recognition systems, with a focus on performance across different genders. The goal is to assess whether gait-based authentication can serve as an equitable and dependable biometric solution in real-world applications.",
    ],
    outputs: [],
  },
];

// Optional intro paragraph shown at the top of the Research page.
export const researchIntro =
  "My research sits at the intersection of algorithmic systems and social justice. Below are the two projects I'm actively working on, described in terms of their questions and methods. Publications and working papers are linked under each project as they become available.";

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
