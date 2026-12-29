import type { Metadata } from "next";
import type { RootLayoutProps } from "./_types/layout";
import "./globals.css";
import { sharedFontVars } from "@/features/atlas";

export const metadata: Metadata = {
  title: {
    default: "Atlas of Fictional Worlds",
    template: "%s · Atlas of Fictional Worlds"
  },
  description:
    "An interactive literary atlas of four fictional universes: maps, people, factions, timelines, and the threads between them."
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={sharedFontVars}>
    <body>
      <a
        href="#main"
        className="sr-only z-[70] bg-ink px-4 py-2 font-ui text-sm text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      {children}
    </body>
  </html>
);

export default RootLayout;
