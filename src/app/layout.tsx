import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sudhanshu’s Favourites — SONARA",
  description: "A personal collection of Sudhanshu’s favourite songs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
