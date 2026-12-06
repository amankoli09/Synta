import type { Metadata } from "next";
import "../style.css";

export const metadata: Metadata = {
  title: "Synta",
  description:
    "AI-based code documentation and technical explanation generator",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
