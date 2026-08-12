import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const siteUrl = process.env.URL || "https://bluetootheraa.netlify.app";
const title = "Bluetooth Era | The 2010s Bollywood Nostalgia Music Player";
const description =
  "Relive the 2010s Indian youth era with Bluetooth Era — a nostalgic music player streaming Yo Yo Honey Singh, Badshah, and Bollywood party hits from the Bluetooth-and-aux-cable generation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Bluetooth Era",
  },
  description,
  keywords: [
    "Bluetooth Era",
    "2010s Bollywood music",
    "Yo Yo Honey Singh songs",
    "old Bollywood party songs",
    "desi nostalgia",
    "2010s Indian youth",
    "retro Bollywood playlist",
    "aux cable era music",
  ],
  authors: [{ name: "Bluetooth Era" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Bluetooth Era",
    title,
    description,
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bluetooth Era — The Soundtrack of Our Youth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1536",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Bluetooth Era",
              url: siteUrl,
              description,
              inLanguage: "en",
            }),
          }}
        />
      </body>
    </html>
  );
}
