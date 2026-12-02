import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillSaathi AI | From skills to proof",
  description: "Find your tech career track, assess your skills, and build a portfolio with a practical learning plan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
