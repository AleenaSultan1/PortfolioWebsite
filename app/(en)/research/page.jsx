import ResearchPage from "@/components/pages/ResearchPage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("en");
const s = t("en");

export const metadata = pageMetadata("en", "/research", {
  title: s.titles.research,
  description: c.researchIntro,
});

export default function Page() {
  return <ResearchPage lang="en" />;
}
