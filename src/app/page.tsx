import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { RoomsAndPlanner } from "@/components/sections/RoomsAndPlanner";
import { HotelHouse } from "@/components/sections/HotelHouse";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <RoomsAndPlanner />
        <HotelHouse />
      </main>
      <SiteFooter />
    </>
  );
}
