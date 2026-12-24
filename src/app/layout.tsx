import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Shell } from "@/components/layout/Shell";
import { writtenSlugs } from "@/content/registry";
import { navTree, topics } from "@/lib/curriculum";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "cyrillic"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Backend Academy — noldan Senior backend dasturchigacha", template: "%s · Backend Academy" },
  description: "Backend dasturlashni o'zbek tilida, oddiy so'zlar, animatsiyalar va real loyiha misollari bilan o'rganing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="font-sans">
        <Shell tree={navTree} written={writtenSlugs()} total={topics.length}>
          {children}
        </Shell>
      </body>
    </html>
  );
}
