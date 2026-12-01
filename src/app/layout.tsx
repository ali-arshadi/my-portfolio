import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Familjen_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import { SCENE_MODE_SCRIPT } from "@/components/scene/sceneMedia";
import "./globals.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-familjen",
});

// The portfolio content (sections/*): a display grotesque and a mono for labels.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bricolage",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Ali Arshadi",
  description: "Senior front-end developer in Tehran.",
  openGraph: {
    title: "Ali Arshadi",
    description: "Senior front-end developer in Tehran.",
    type: "website",
    locale: "en",
  },
};

// The scene-mode script sets <html data-scene> before the body is parsed. next/script
// beforeInteractive was running only after readyState "interactive", which is after the first
// paint, so the portfolio page flashed and then the loader covered it. A blocking script in
// <head> runs while the document is still loading. suppressHydrationWarning: the script writes
// data-scene onto <html>, and extensions such as Grammarly stamp attributes onto <body>.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${familjen.variable} ${bricolage.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCENE_MODE_SCRIPT }} />
      </head>
      <body
        className="bg-bg font-sans text-fg antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
