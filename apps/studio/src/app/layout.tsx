import type { Metadata } from "next";
import type { RootLayoutProps } from "./_types/layout";
import "./globals.css";
import { sharedFontVars } from "@/features/authoring";

export const metadata: Metadata = {
  title: {
    default: "World Studio",
    template: "%s · World Studio"
  },
  description: "Authoring workspace for the four collections of Atlas of Fictional Worlds.",
  robots: { index: false, follow: false }
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={sharedFontVars}>
    <body>{children}</body>
  </html>
);

export default RootLayout;
