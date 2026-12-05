import ExperiencePage from "@/components/pages/ExperiencePage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("ur");
const s = t("ur");

export const metadata = pageMetadata("ur", "/experience", {
  title: s.titles.experienceShort,
  description: s.intros.experience,
});

export default function Page() {
  return <ExperiencePage lang="ur" />;
}
