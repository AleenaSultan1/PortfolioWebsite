import ContactPage from "@/components/pages/ContactPage";
import { getContent, pageMetadata, t } from "@/lib/i18n";

const c = getContent("en");
const s = t("en");

export const metadata = pageMetadata("en", "/contact", {
  title: s.titles.contact,
  description: c.contact.intro,
});

export default function Page() {
  return <ContactPage lang="en" />;
}
