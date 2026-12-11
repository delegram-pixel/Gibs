import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDown, ArrowUpRight, BedDouble, Maximize, Wifi } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RoomGallery } from "@/components/RoomGallery";
import { RoomStay } from "@/components/RoomStay";
import { RoomsLink } from "@/components/SiteLink";
import { hotel, rooms, roomRate } from "@/lib/hotel";
import "./room.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return rooms.map((room) => ({ slug: room.id })); }

async function currentRoom(params: Props["params"]) {
  const { slug } = await params;
  const room = rooms.find((item) => item.id === slug);
  if (!room) notFound();
  return room;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const room = await currentRoom(params);
  return { title: room.name, description: room.description };
}

export default async function RoomPage({ params }: Props) {
  const room = await currentRoom(params);
  return (
    <>
      <SiteHeader root="../../" stayHref="#stay" />
      <main id="main" className="room-page">
        <div className="detail-shell site-gutter">
          <RoomsLink className="all-rooms" root="../../"><ArrowLeft size={15} />All rooms &amp; suites</RoomsLink>
          <div className="detail-heading">
            <div>
              <h1>{room.name}</h1>
              <ul className="room-facts">
                <li><BedDouble />{roomRate(room)} per night</li><li><Maximize />{room.area}</li><li><Wifi />Complimentary Wi-Fi</li>
              </ul>
            </div>
            <a className="button button-green" href="#stay">Plan this room <ArrowDown size={16} /></a>
          </div>
          <RoomGallery room={room} />
          <div className="detail-notes">
            <section><h2>Inside the room</h2><p>{room.description}</p></section>
            <section>
              <h2>During your stay</h2>
              <ul><li>Check-in from 1 pm, check-out by noon</li><li>Reservations will confirm the current room-only rate. Meals are charged separately.</li><li>Access to the hotel pool and gym</li></ul>
              <a className="text-link" href={hotel.booking}>Hotel booking form <ArrowUpRight size={15} /></a>
            </section>
          </div>
        </div>
        <RoomStay room={room} />
      </main>
      <SiteFooter root="../../" />
    </>
  );
}
