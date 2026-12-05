import ProjectsPage from "@/components/pages/ProjectsPage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("en");
const s = t("en");

export const metadata = pageMetadata("en", "/projects", {
  title: s.titles.projects,
  description: s.intros.projects,
});

export default function Page() {
  return <ProjectsPage lang="en" />;
}
