import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Oswald,
  Playfair_Display,
} from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Rohith Varadarajan | Pianist & Composer",
    template: "%s | Rohith Varadarajan",
  },
  description:
    "Official website of Rohith Varadarajan — pianist and composer performing classical, jazz and contemporary repertoire.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${cormorant.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full w-full flex-col overflow-x-clip bg-black text-white">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
