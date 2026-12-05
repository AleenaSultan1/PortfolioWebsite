import ProjectsPage from "@/components/pages/ProjectsPage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("ur");
const s = t("ur");

export const metadata = pageMetadata("ur", "/projects", {
  title: s.titles.projects,
  description: s.intros.projects,
});

export default function Page() {
  return <ProjectsPage lang="ur" />;
}
