import type { Metadata } from "next";
import { hotel } from "@/lib/hotel";
import "./globals.css";
import "./hotel-motion.css";
import "./hotel-content.css";

export const metadata: Metadata = {
  title: { default: "The Gibs Hotel | Rooms & Suites in Port Harcourt", template: "%s | The Gibs Hotel" },
  description: "Explore 25 rooms and suites at The Gibs Hotel in GRA Phase II, Port Harcourt. See room rates, rooftop dining and leisure facilities, and contact reservations.",
  applicationName: hotel.name,
  icons: { icon: "/images/gibs/mark.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
