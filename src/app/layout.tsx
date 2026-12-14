import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { translations } from "@/i18n/translations";
import { asset } from "@/lib/asset";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-nunito",
});

const kk = translations.kk.meta;
/**
 * Абсолютный адрес сайта для Open Graph.
 * GitHub Actions передаёт его автоматически, на Vercel берётся домен проекта.
 * Для собственного домена задайте NEXT_PUBLIC_SITE_URL=https://ваш-домен.
 */
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
).replace(/\/$/, "");
const ogImages = siteUrl ? [{ url: asset("/images/og-image.jpg"), width: 1200, height: 630, alt: "НҰР-АЙ2030" }] : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: kk.title,
  description: kk.description,
  applicationName: "НҰР-АЙ2030",
  openGraph: {
    type: "website",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    title: kk.title,
    description: kk.description,
    siteName: "НҰР-АЙ2030",
    images: ogImages,
  },
  twitter: {
    card: "summary_large_image",
    title: kk.title,
    description: kk.description,
    images: ogImages,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F8F5FF",
  colorScheme: "only light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" className={nunito.variable} style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        {/* Скрываем страницу на мгновение, если сохранён не язык по умолчанию — без мигания казахского текста */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem("nur-ai2030-lang");if(l&&l!=="kk"){var d=document.documentElement;d.classList.add("lang-pending");setTimeout(function(){d.classList.remove("lang-pending")},1500)}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
