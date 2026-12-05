import ExperiencePage from "@/components/pages/ExperiencePage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("en");
const s = t("en");

export const metadata = pageMetadata("en", "/experience", {
  title: s.titles.experienceShort,
  description: s.intros.experience,
});

export default function Page() {
  return <ExperiencePage lang="en" />;
}
