import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Sugashini S — Frontend Developer",
  description: "Final-year CSE student & frontend developer. Turning messy ideas into polished web apps.",
  keywords: ["Sugashini S", "Frontend Developer", "Next.js", "React", "TypeScript", "Portfolio"],
  authors: [{ name: "Sugashini S" }],
  openGraph: {
    title: "Sugashini S — Frontend Developer",
    description: "Turning messy ideas into polished web apps.",
    url: "https://sugashini.dev", // Replace with actual domain if known
    siteName: "Sugashini S Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sugashini S — Frontend Developer",
    description: "Turning messy ideas into polished web apps.",
  },
  alternates: {
    canonical: "https://sugashini.dev",
  },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${syne.variable} ${dmSans.variable} antialiased selection:bg-accent-purple/30 selection:text-accent-emerald`}
      >
        <div className="fixed inset-0 grid-texture -z-10" />
        {children}
      </body>
    </html>
  );
}
