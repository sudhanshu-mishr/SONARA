import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SONARA — Find your frequency",
  description: "A personal music universe. Your sound, your space.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
