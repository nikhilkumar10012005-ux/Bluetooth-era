import "./globals.css";
import { Anton, Inter } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
  <head>
    <meta
      name="google-site-verification"
      content="TR5RVeO36Hzo96o4fsBzGKvFSODk_xEqCNEC2vEBl8Y"
    />
  </head>
  <body>{children}</body>
</html>
  );
}
