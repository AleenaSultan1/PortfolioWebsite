import { getContent, t } from "@/lib/i18n";
import SocialLinks from "./SocialLinks";

const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_UR = ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];

// "November 2026" -> "نومبر 2026" on Urdu pages.
function localizeDate(lang, text = "") {
  if (lang !== "ur") return text;
  return MONTHS_EN.reduce((out, m, i) => out.replace(m, MONTHS_UR[i]), text);
}

export default function Footer({ lang = "en" }) {
  const { lastUpdated, site } = getContent(lang);
  const s = t(lang);
  return (
    <footer className="mt-6 border-t border-border">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-6 py-4 sm:px-10 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="meta">
          © {new Date().getFullYear()} {site.name}. {s.lastUpdated}{" "}
          {localizeDate(lang, lastUpdated)}.
        </p>
        <SocialLinks className="text-sm" lang={lang} />
      </div>
    </footer>
  );
}
