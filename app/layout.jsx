import "./globals.css";
import localFont from "next/font/local";
import { profile } from "@/lib/profile";
import Motion from "@/components/Motion";

const inter = localFont({ src: "./fonts/Inter.ttf", variable: "--font-inter", display: "swap" });
const spaceGrotesk = localFont({ src: "./fonts/SpaceGrotesk.ttf", variable: "--font-display", display: "swap" });

const siteUrl = "https://edward1503.github.io/portfolio/";
const title = "Nguyễn Đôn Đức (Edward) | Python Automation & AI Research";
const description = "Explore freelance Python automation, document search and AWS data engineering by Nguyễn Đôn Đức, alongside AI retrieval benchmarks and published research on financial forecasting.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    title,
    description,
    type: "website",
    url: siteUrl,
    siteName: "Edward Portfolio",
    locale: "en_US",
    images: [{ url: `${siteUrl}portrait.jpg`, alt: `Portrait of ${profile.name}` }],
  },
  twitter: { card: "summary", title, description, images: [`${siteUrl}portrait.jpg`] },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#202126",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.name,
              alternateName: profile.alias,
              url: siteUrl,
              image: `${siteUrl}portrait.jpg`,
              jobTitle: "AI Researcher & Engineer",
              sameAs: [profile.github, profile.linkedin, profile.huggingFace],
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Motion />
      </body>
    </html>
  );
}
