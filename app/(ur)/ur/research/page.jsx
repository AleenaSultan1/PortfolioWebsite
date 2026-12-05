import ResearchPage from "@/components/pages/ResearchPage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("ur");
const s = t("ur");

export const metadata = pageMetadata("ur", "/research", {
  title: s.titles.research,
  description: c.researchIntro,
});

export default function Page() {
  return <ResearchPage lang="ur" />;
}
