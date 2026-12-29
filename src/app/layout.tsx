import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { CookieConsent } from "@/components/cookies/CookieConsent";
import { COOKIES_ENABLED } from "@/components/cookies/consent";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const title = "Dołącz do Dolnośląskiego Laboratorium Nowych Technologii";
const description =
  "Eksperymentuj z AI i danymi dla Dolnego Śląska. Dolnośląskie Laboratorium Nowych Technologii to stowarzyszenie z Wrocławia: projekty IT, AI, otwarte dane i działania społeczne w regionie.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pl_PL",
    siteName: "Dolnośląskie Laboratorium Nowych Technologii",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={geist.variable}>
      <body>
        {children}
        {COOKIES_ENABLED && <CookieConsent />}
      </body>
    </html>
  );
}
