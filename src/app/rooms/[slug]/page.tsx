import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowDown, BedDouble, Maximize, UsersRound } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RoomGallery } from "@/components/RoomGallery";
import { RoomStay } from "@/components/RoomStay";
import { SiteLink } from "@/components/SiteLink";
import { rooms } from "@/lib/hotel";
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
  return { title: room.name + " | Alder House Hotel", description: room.description };
}

export default async function RoomPage({ params }: Props) {
  const room = await currentRoom(params);
  return (
    <>
      <SiteHeader root="../../" />
      <main id="main" className="room-page">
        <div className="detail-shell site-gutter">
          <SiteLink className="all-rooms" href="../../#rooms"><ArrowLeft size={15} />All rooms &amp; suites</SiteLink>
          <div className="detail-heading">
            <div>
              <h1>{room.name}</h1>
              <ul className="room-facts">
                <li><UsersRound />Up to {room.capacity} guests</li><li><BedDouble />{room.bed}</li><li><Maximize />{room.area}</li>
              </ul>
            </div>
            <a className="button button-green" href="#stay">Plan this room <ArrowDown size={16} /></a>
          </div>
          <RoomGallery room={room} />
          <div className="detail-notes">
            <section><h2>Inside the room</h2><p>{room.description}</p></section>
            <section><h2>Room amenities</h2><ul>{room.amenities.map((item) => <li key={item}>{item}</li>)}</ul></section>
          </div>
        </div>
        <RoomStay room={room} />
      </main>
      <SiteFooter root="../../" />
    </>
  );
}
