import type { Metadata } from "next";
import { Geist_Mono, Newsreader, Noto_Sans } from "next/font/google";
import { Cursor } from "@/components/cursor";
import { Nav } from "@/components/nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/data";
import "./globals.css";

const sans = Noto_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${profile.name}, Full-Stack Engineer`;
const description =
  "Full-stack engineer in Delhi, India. I build React, Next.js, React Native and GenAI products, and run Expendifii.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sameerfaridi.in"),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  openGraph: { title, description, siteName: profile.name, type: "website" },
};

// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `try{var t=localStorage.getItem("theme")}catch(e){}
if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">
        <ThemeToggle />
        {children}
        <Nav />
        <Cursor />
      </body>
    </html>
  );
}
