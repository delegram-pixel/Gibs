"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import type { Room } from "@/lib/hotel";
import { HotelPhoto } from "@/components/HotelPhoto";
import type { createRoomViewport, TourControl, Viewpoint } from "./room-viewport";

declare global {
  let __webpack_public_path__: string;
}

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
    let active = true;
    const onLoss = (event: Event) => { event.preventDefault(); setStatus("error"); };
    element.addEventListener("webglcontextlost", onLoss);
    // File previews load the renderer's chunks from the same exported directory.
    if (window.location.protocol === "file:") {
      __webpack_public_path__ = new URL("../../_next/", window.location.href).href;
    }
    import("./room-viewport").then(({ createRoomViewport }) => {
      if (!active) return;
      viewport.current = createRoomViewport(element, room.tour);
      setStatus("ready");
    }).catch(() => {
      if (active) setStatus("error");
    });
    return () => {
      active = false;
      element.removeEventListener("webglcontextlost", onLoss);
      viewport.current?.dispose(); viewport.current = null;
    };
  }, [room.tour, attempt]);

  function change(next: Viewpoint) { viewport.current?.setView(next); setStation(next); }
  function adjust(action: TourControl) { viewport.current?.control(action); }
  return (
    <div className="room-tour">
      <div className="tour-stage">
        <canvas key={attempt} ref={canvas} tabIndex={status === "ready" ? 0 : -1} aria-label={"Illustrative 3D model of " + room.name} aria-describedby="tour-help" />
        {status === "loading" && <p role="status" className="tour-message">Opening the room model…</p>}
        {status === "error" && <div className="tour-fallback">
          <HotelPhoto root="../../" photo={room.photo} sizes="100vw" />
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
        <p id="tour-help">Illustrative room model. {status === "ready" && "Drag or use the arrow keys to look around."}</p>
      </div>
    </div>
  );
}
