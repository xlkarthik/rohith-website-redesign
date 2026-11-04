
import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import SiteHeader from "@/components/site-header";
import "./globals.css";
import SiteFooter from "@/components/site-footer";


const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Rohit Varadarajan | Official Website",
    template: "%s | Rohit Varadarajan",
  },
  description:
    "Explore the music, performances, biography and official updates of Rohit Varadarajan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oswald.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
       <SiteHeader />
{children}
<SiteFooter />
      </body>
    </html>
  );
}
