import type { Metadata } from "next";
import type { RootLayoutProps } from "./_types/layout";
import "./globals.css";
import { sharedFontVars } from "@/features/administration";

export const metadata: Metadata = {
  title: {
    default: "Atlas Administration",
    template: "%s · Atlas Administration"
  },
  description: "User, collection and moderation administration for Atlas of Fictional Worlds.",
  robots: { index: false, follow: false }
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={sharedFontVars}>
    <body>{children}</body>
  </html>
);

export default RootLayout;
