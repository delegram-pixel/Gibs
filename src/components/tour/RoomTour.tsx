"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import type { Room } from "@/lib/hotel";
import { ReferenceImage } from "@/components/ReferenceImage";
import { createRoomViewport, type TourControl, type Viewpoint } from "./room-viewport";

const stations: { id: Viewpoint; label: string }[] = [
  { id: "overview", label: "Overview" }, { id: "doorway", label: "Doorway" }, { id: "window", label: "By the window" },
];
const controls = [
  ["left", "Turn left", ArrowLeft], ["right", "Turn right", ArrowRight],
  ["closer", "Zoom in", Plus], ["farther", "Zoom out", Minus], ["reset", "Reset viewpoint", RotateCcw],
] as const;

export function RoomTour({ room }: { room: Room }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewport = useRef<ReturnType<typeof createRoomViewport> | null>(null);
  const [station, setStation] = useState<Viewpoint>("overview");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const onLoss = (event: Event) => { event.preventDefault(); setStatus("error"); };
    element.addEventListener("webglcontextlost", onLoss);
    const frame = requestAnimationFrame(() => {
      try {
        viewport.current = createRoomViewport(element, room.id);
        setStatus("ready");
      } catch { setStatus("error"); }
    });
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("webglcontextlost", onLoss);
      viewport.current?.dispose(); viewport.current = null;
    };
  }, [room.id, attempt]);

  function change(next: Viewpoint) { viewport.current?.setView(next); setStation(next); }
  function adjust(action: TourControl) { viewport.current?.control(action); }
  return (
    <div className="room-tour">
      <div className="tour-stage">
        <canvas key={attempt} ref={canvas} tabIndex={status === "ready" ? 0 : -1} aria-label={"Explore the 3D model of " + room.name} aria-describedby="tour-help" />
        {status === "loading" && <p role="status" className="tour-message">Opening the room model…</p>}
        {status === "error" && <div className="tour-fallback">
          <ReferenceImage root="../../" name={room.image} alt={room.alt} sizes="100vw" />
          <div role="status" className="tour-message"><p>This browser couldn’t display the 3D model. The room photograph is shown.</p>
            <button type="button" onClick={() => { setStatus("loading"); setStation("overview"); setAttempt((n) => n + 1); }}>Retry 3D tour</button>
          </div>
        </div>}
        {status === "ready" && <div className="tour-tools" role="group" aria-label="Camera controls">
          {controls.map(([action, label, Icon]) => <button key={action} type="button" aria-label={label} title={label} onClick={() => adjust(action)}><Icon size={17} /></button>)}
        </div>}
      </div>
      <div className="tour-navigation">
        <div className="tour-stations" role="group" aria-label="Tour viewpoints">
          {stations.map(({ id, label }) => <button key={id} type="button" disabled={status !== "ready"} aria-pressed={station === id} onClick={() => change(id)}>{label}</button>)}
        </div>
        <p id="tour-help">Drag or use the arrow keys to look around.</p>
      </div>
    </div>
  );
}
