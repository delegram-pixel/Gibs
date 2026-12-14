import {
  AmbientLight, DirectionalLight, HemisphereLight, Mesh, MeshStandardMaterial, PCFShadowMap,
  PerspectiveCamera, PlaneGeometry, Scene, ShadowMaterial, Vector3, WebGLRenderer,
  type BufferGeometry, type Material,
} from "three";
import { buildRoomModel } from "./room-model";
import type { RoomTourStyle } from "@/lib/hotel";

export type Viewpoint = "overview" | "doorway" | "window";
export type TourControl = "left" | "right" | "up" | "down" | "closer" | "farther" | "reset";

export function createRoomViewport(canvas: HTMLCanvasElement, style: RoomTourStyle) {
  const context = canvas.getContext("webgl2", { antialias: true, powerPreference: "low-power" });
  if (!context) throw new Error("WebGL 2 is unavailable");
  const renderer = new WebGLRenderer({ canvas, context });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const model = buildRoomModel(style);
  const handedness = model.room.scale.x;
  const initialYaw = .67 * handedness;
  const scene = new Scene();
  scene.background = model.background;
  scene.add(model.room, new AmbientLight(0xffffff, .55), new HemisphereLight(0xfff9e9, 0xc0b3a2, 2.0));
  const sun = new DirectionalLight(0xffeed3, 2.7);
  sun.position.set(-3.5 * handedness, 8.8, 4.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: .5, far: 26 });
  sun.shadow.normalBias = .018;
  scene.add(sun);
  const ground = new Mesh(new PlaneGeometry(140, 140), new ShadowMaterial({ opacity: .17 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -.17; ground.receiveShadow = true;
  scene.add(ground);

  const camera = new PerspectiveCamera(39, 1, .035, 130);
  const target = new Vector3();
  const inside = new Vector3();
  const look = new Vector3();
  let view: Viewpoint = "overview";
  let yaw = initialYaw, pitch = .56, zoom = 1;
  let pendingFrame = 0;

  function draw() {
    pendingFrame = 0;
    const overview = view === "overview";
    if (overview) {
      const span = (model.width + model.depth) * .465;
      const distance = Math.max(span / camera.aspect, span * .70) / Math.tan(39 * Math.PI / 360) * zoom;
      target.set(0, model.height * .36, 0);
      camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(distance).add(target);
      camera.fov = 39;
    } else {
      camera.position.copy(inside);
      look.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
      target.copy(inside).add(look);
      camera.fov = 69 * zoom;
    }
    camera.lookAt(target);
    camera.updateProjectionMatrix();
    model.ceiling.visible = !overview;
    const localX = camera.position.x * handedness;
    model.walls.left.visible = !overview || localX > -model.width / 2;
    model.walls.right.visible = !overview || localX < model.width / 2;
    model.walls.front.visible = !overview || camera.position.z < model.depth / 2;
    model.walls.back.visible = !overview || camera.position.z > -model.depth / 2;
    renderer.render(scene, camera);
  }
  function invalidate() { if (!pendingFrame) pendingFrame = requestAnimationFrame(draw); }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    invalidate();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  function setView(next: Viewpoint) {
    view = next; zoom = 1;
    if (view === "overview") { yaw = initialYaw; pitch = .56; }
    else {
      if (view === "doorway") inside.set((model.width / 2 - .98) * handedness, 1.58, model.depth / 2 - .32);
      else inside.set((-model.width / 2 + .42) * handedness, 1.46, model.depth * .16);
      look.set(-.18 * handedness, .91, -model.depth / 2 + 1.30).sub(inside).normalize();
      yaw = Math.atan2(look.x, -look.z); pitch = Math.asin(look.y);
    }
    invalidate();
  }
  function rotate(horizontal: number, vertical: number) {
    yaw += horizontal;
    const low = view === "overview" ? .18 : -1.05;
    const high = view === "overview" ? 1.36 : 1.05;
    pitch = Math.min(high, Math.max(low, pitch + vertical));
    invalidate();
  }
  function control(action: TourControl) {
    switch (action) {
      case "reset": setView(view); break;
      case "left": rotate(-.21, 0); break;
      case "right": rotate(.21, 0); break;
      case "up": rotate(0, .14); break;
      case "down": rotate(0, -.14); break;
      case "closer": zoom = Math.max(.62, zoom / 1.14); invalidate(); break;
      case "farther": zoom = Math.min(1.40, zoom * 1.14); invalidate(); break;
    }
  }

  let drag: { id: number; x: number; y: number } | null = null;
  function down(event: PointerEvent) {
    if (drag || event.button !== 0) return;
    canvas.focus({ preventScroll: true });
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  }
  function move(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.id) return;
    rotate((drag.x - event.clientX) * .007, (event.clientY - drag.y) * .006);
    drag.x = event.clientX; drag.y = event.clientY;
  }
  function end(event: PointerEvent) { if (event.pointerId === drag?.id) drag = null; }
  const keys: Record<string, TourControl> = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", "+": "closer", "=": "closer", "-": "farther", Home: "reset" };
  function key(event: KeyboardEvent) {
    const action = keys[event.key];
    if (!action || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault(); control(action);
  }
  const events = new AbortController();
  const options = { signal: events.signal };
  canvas.addEventListener("pointerdown", down, options);
  canvas.addEventListener("pointermove", move, options);
  canvas.addEventListener("lostpointercapture", end, options);
  canvas.addEventListener("pointercancel", end, options);
  canvas.addEventListener("pointerup", end, options);
  canvas.addEventListener("keydown", key, options);
  return {
    setView, control,
    dispose() {
      observer.disconnect(); events.abort(); cancelAnimationFrame(pendingFrame);
      const geometries = new Set<BufferGeometry>(), materials = new Set<Material>();
      scene.traverse((item) => {
        if (item instanceof Mesh) {
          geometries.add(item.geometry);
          for (const material of Array.isArray(item.material) ? item.material : [item.material]) materials.add(material);
        }
      });
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) {
        if (material instanceof MeshStandardMaterial) material.map?.dispose();
        material.dispose();
      }
      sun.shadow.map?.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
