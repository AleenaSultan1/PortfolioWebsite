import { t } from "@/lib/i18n";
import Nav from "./Nav";
import Footer from "./Footer";

// Runs before paint to apply the saved theme and avoid a flash of light mode.
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (t === 'dark' || (!t && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

// The <html>/<body> shell shared by the English and Urdu root layouts.
export default function SiteShell({ lang, className = "", children }) {
  const s = t(lang);
  return (
    <html lang={lang} dir={s.dir} className={className} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-50 focus:bg-background focus:px-3 focus:py-1 focus:outline-2 focus:outline-highlight"
        >
          {s.skip}
        </a>
        <Nav lang={lang} />
        <main id="main" className="flex-1 w-full">
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
