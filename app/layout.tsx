import type { Metadata } from "next";
import { League_Gothic, Newsreader } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";

// Tall condensed gothic for names, titles and labels.
const leagueGothic = League_Gothic({
  variable: "--font-league",
  subsets: ["latin"],
});

// Text face for everything that is read rather than announced.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: {
    default: "Rohith Varadarajan",
    template: "%s | Rohith Varadarajan",
  },
  description:
    "Official website of pianist and composer Rohith Varadarajan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${leagueGothic.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="tone-ebony flex min-h-full w-full flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
