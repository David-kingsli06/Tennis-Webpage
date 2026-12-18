import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

// Inter for all text (matches the design's letter widths); Inter Tight only for the
// big hero / footer wordmarks, whose letter boxes are fitted to its glyph shapes.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARVION Athletic Club — Where Movement Becomes Performance",
  description:
    "A modern sports destination built around movement, professional coaching, and a community that inspires you to perform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f7f7f7] font-sans text-[#0b0b0b] flex flex-col">
        {children}
      </body>
    </html>
  );
}
