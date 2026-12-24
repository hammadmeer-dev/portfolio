import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Director from "@/components/Director";
import { Mark } from "@/components/Marks";
import { person } from "@/content/site";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Hammad Meer, full-stack developer",
  description: "Hammad Meer builds fast, secure web apps front to back with React, Node.js, Express and MongoDB.",
  metadataBase: new URL("https://hammadmeer.netlify.app"),
  openGraph: { title: "Hammad Meer, full-stack developer", type: "website", images: "/share.png" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, "/favicon.ico"], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#F4F5F0" };

// Animations switch on only when scripts run and the visitor has not asked for less motion.
// If the main script never arrives, "ready" shows everything after four seconds.
const boot = `(function(d){if(matchMedia("(prefers-reduced-motion: no-preference)").matches){d.classList.add("motion");setTimeout(function(){d.classList.add("cut-1","cut-2","ready")},4000)}})(document.documentElement)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <header className="nav" data-nav-bar data-tone="mix">
          <a className="home" href="#top" aria-label={`${person.name}, home`}>
            <Mark /> <span>{person.name}</span>
          </a>
          <nav aria-label="Main">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a className="wide" href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        {children}
        <Director />
      </body>
    </html>
  );
}
