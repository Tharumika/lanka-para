import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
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

const links = [
  ["Places", "/places"],
  ["Districts", "/districts"],
  ["Map", "/map"],
  ["Roads", "/roads"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} font-sans`}>
        <header className="border-b border-ink/15 bg-sheet">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
            <Link href="/" className="font-serif text-2xl font-semibold text-ink no-underline">
              Para
            </Link>
            <nav className="flex flex-wrap gap-4 text-sm">
              {links.map(([label, href]) => (
                <Link key={href} href={href} className="no-underline">
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-10 text-sm">
          <Link href="/roads">Roads</Link>
          <span className="px-2 text-ink/40">/</span>
          <span>A reader needs no account.</span>
        </footer>
      </body>
    </html>
  );
}
