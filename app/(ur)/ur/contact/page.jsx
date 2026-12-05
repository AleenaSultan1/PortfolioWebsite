import ContactPage from "@/components/pages/ContactPage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("ur");
const s = t("ur");

export const metadata = pageMetadata("ur", "/contact", {
  title: s.titles.contact,
  description: c.contact.intro,
});

export default function Page() {
  return <ContactPage lang="ur" />;
}
