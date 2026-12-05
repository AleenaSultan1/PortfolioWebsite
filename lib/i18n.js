// ============================================================================
// LANGUAGE SUPPORT (English + Urdu)
// ----------------------------------------------------------------------------
// English content lives in lib/content.js. Urdu translations live in
// lib/content.ur.js and are layered on top: anything not translated there
// falls back to English, so a missing translation never breaks a page.
// The interface wording (nav, headings, labels) is in `ui` below.
// ============================================================================

import * as en from "./content";
import ur from "./content.ur";
import { slugify } from "./slug";

export const LANGS = ["en", "ur"];

// Labels used by the page templates themselves.
export const ui = {
  en: {
    dir: "ltr",
    nav: {
      about: "about",
      research: "research",
      projects: "projects",
      experience: "experience",
      contact: "contact",
    },
    switchTo: "اردو", // shown on English pages, links to the Urdu version
    switchToLang: "ur",
    themeDark: "dark",
    themeLight: "light",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    skip: "Skip to content",
    focus: "Focus:",
    news: "News",
    lastUpdated: "Last updated",
    opensNewTab: "(opens in a new tab)",
    imageSoon: "Image coming soon",
    playVideo: "Play video",
    videoNote: "Loads the video from Loom.",
    titles: {
      research: "Research",
      projects: "Projects",
      experience: "Professional Experience",
      experienceShort: "Experience",
      contact: "Contact",
    },
    intros: {
      projects:
        "Selected things I've designed and built: tools, experiments, and applications.",
      experience: "Roles and professional work I've done outside the classroom.",
    },
    contactRows: {
      askMe: "ask me about",
      workingOn: "working on",
      elsewhere: "elsewhere",
    },
    copy: "copy",
    copied: "copied",
    // Link labels and citation fields are shown as written in content.js.
    labels: {},
  },
  ur: {
    dir: "rtl",
    nav: {
      about: "تعارف",
      research: "تحقیق",
      projects: "پروجیکٹس",
      experience: "تجربہ",
      contact: "رابطہ",
    },
    switchTo: "English",
    switchToLang: "en",
    themeDark: "ڈارک",
    themeLight: "لائٹ",
    themeToDark: "ڈارک موڈ پر جائیں",
    themeToLight: "لائٹ موڈ پر جائیں",
    skip: "مواد پر جائیں",
    focus: "توجہ:",
    news: "خبریں",
    lastUpdated: "آخری تبدیلی",
    opensNewTab: "(نئے ٹیب میں کھلتا ہے)",
    imageSoon: "تصویر جلد آئے گی",
    playVideo: "ویڈیو چلائیں",
    videoNote: "ویڈیو Loom سے لوڈ ہوتی ہے۔",
    titles: {
      research: "تحقیق",
      projects: "پروجیکٹس",
      experience: "پیشہ ورانہ تجربہ",
      experienceShort: "تجربہ",
      contact: "رابطہ",
    },
    intros: {
      projects:
        "میرے بنائے اور ڈیزائن کیے ہوئے چند کام: ٹولز، تجربات اور ایپلیکیشنز۔",
      experience: "کلاس روم سے باہر میرے عہدے اور پیشہ ورانہ کام۔",
    },
    contactRows: {
      askMe: "مجھ سے پوچھیں",
      workingOn: "زیرِ کام",
      elsewhere: "دیگر جگہیں",
    },
    copy: "کاپی",
    copied: "کاپی ہو گیا",
    // Translations for link labels, citation types and statuses. Anything not
    // listed here is shown in English.
    labels: {
      GitHub: "گٹ ہب",
      "Live site": "ویب سائٹ",
      Poster: "پوسٹر",
      "Technical report": "تکنیکی رپورٹ",
      "UNICC feature": "UNICC کی رپورٹ",
      Email: "ای میل",
      pdf: "پی ڈی ایف",
      slides: "سلائیڈز",
      code: "کوڈ",
      abstract: "خلاصہ",
      preprint: "پری پرنٹ",
      "Peer-reviewed Paper": "مقالہ (ہم منصب جائزہ)",
      "Peer-reviewed Poster": "پوسٹر (ہم منصب جائزہ)",
      "Peer-reviewed Lightning Talk": "مختصر گفتگو (ہم منصب جائزہ)",
      Presentation: "پریزنٹیشن",
      "Under Review": "زیرِ جائزہ",
      Accepted: "منظور شدہ",
      Ongoing: "جاری",
    },
  },
};

export const t = (lang) => ui[lang] || ui.en;
export const label = (lang, text) => t(lang).labels[text] || text;

// Pages that exist in both languages. Everything else under /public (PDFs,
// images, Digital Himmat) is shared and keeps its path.
const PAGES = ["research", "projects", "experience", "contact"];

// Turns an English internal link into the right one for `lang`.
//   "/projects#x" -> "/ur/projects#x"; "/digital-himmat" -> "/digital-himmat#ur"
export function localizeHref(lang, href = "") {
  if (lang !== "ur" || !href.startsWith("/")) return href;
  if (href === "/digital-himmat") return "/digital-himmat#ur";
  const [path, hash] = href.split("#");
  const first = path.split("/")[1] || "";
  if (path !== "/" && !PAGES.includes(first)) return href;
  return `/ur${path === "/" ? "" : path}${hash ? `#${hash}` : ""}`;
}

// "/ur/projects" <-> "/projects"
export function counterpartPath(lang, pathname = "/") {
  if (lang === "ur") return pathname.replace(/^\/ur(?=\/|$)/, "") || "/";
  return pathname === "/" ? "/ur" : `/ur${pathname}`;
}

// --- content merge ----------------------------------------------------------

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// Lists of entries (projects, research, ...) are translated by English title
// (or `heading` / `label` where an entry has no title),
// so reordering content.js never mismatches translations. Every entry gets a
// `slug` from its English title, used for #anchors in both languages.
function mergeList(list, tr) {
  return list.map((item) => {
    if (!isObj(item)) return item;
    const slug = item.title ? slugify(item.title) : undefined;
    const key = item.title ?? item.heading ?? item.label;
    const override = key && isObj(tr) ? tr[key] : undefined;
    return { ...merge(item, override), slug };
  });
}

function merge(base, tr) {
  if (Array.isArray(base)) {
    if (base.some(isObj)) return mergeList(base, tr);
    return Array.isArray(tr) && tr.length ? tr : base;
  }
  if (isObj(base)) {
    const out = {};
    for (const k of Object.keys(base)) out[k] = merge(base[k], isObj(tr) ? tr[k] : undefined);
    return out;
  }
  return tr === undefined || tr === "" ? base : tr;
}

export function getContent(lang = "en") {
  const keys = Object.keys(en);
  const out = {};
  for (const k of keys) out[k] = merge(en[k], lang === "ur" ? ur[k] : undefined);
  return out;
}

// Page <title>/<description>, plus links telling search engines that the
// English and Urdu versions are translations of each other.
export function pageMetadata(lang, path, { title, description } = {}) {
  const en = path;
  const urPath = path === "/" ? "/ur" : `/ur${path}`;
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: lang === "ur" ? urPath : en,
      languages: { en, ur: urPath },
    },
  };
}
