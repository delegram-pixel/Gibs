import type { Metadata } from "next";
import "./globals.css";
import "./hotel-motion.css";

export const metadata: Metadata = {
  title: "Alder House Hotel | Hudson Valley",
  description: "Explore the rooms and suites at Alder House, a boutique hotel in New York’s Hudson Valley, and plan your stay.",
  icons: { icon: "/images/alder-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
