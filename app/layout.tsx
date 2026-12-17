import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Source_Serif_4 } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const sans = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Para — all 25 districts",
  description: "Places in Sri Lanka’s nine provinces, and whether your vehicle can finish the road.",
};

export const viewport: Viewport = {
  themeColor: "#1A2E26",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} min-h-dvh bg-background font-sans text-foreground antialiased`}>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
