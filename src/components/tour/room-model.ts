import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, Group, Mesh, MeshStandardMaterial,
  SRGBColorSpace, SphereGeometry, TorusGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];

export function buildRoomModel(id: string) {
  const walnut = id === "walnut";
  const loft = id === "loft";
  const width = walnut ? 7.2 : loft ? 5.9 : 5.55;
  const depth = walnut ? 6.3 : 5.25;
  const x = width / 2, z = depth / 2, height = loft ? 3.05 : 2.8;
  const room = new Group();
  const walls = { back: new Group(), front: new Group(), left: new Group(), right: new Group() };
  const ceiling = new Group();
  room.add(...Object.values(walls), ceiling);
  const materials = new Map<string, MeshStandardMaterial>();
  const cube = new BoxGeometry(), sphere = new SphereGeometry(1, 20, 14);
  const rounded = new RoundedBoxGeometry(1, 1, 1, 3, .095);
  function surface(color: string) {
    let material = materials.get(color);
    if (!material) {
      material = new MeshStandardMaterial({ color, roughness: .83 });
      materials.set(color, material);
    }
    return material;
  }
  const wood = walnut ? "#785341" : loft ? "#c6a37b" : "#b59a77";
  const darkWood = walnut ? "#4d392e" : "#877159";
  const fabric = walnut ? "#ac8f78" : loft ? "#92968a" : "#c5cbb7";
  const plaster = walnut ? "#baab93" : "#e7e2d4";
  const brass = "#b89a67", paper = "#f4efdf", ink = "#41453c";
  function block(size: Point, position: Point, color: string, parent = room, soften = false) {
    const mesh = new Mesh(soften ? rounded : cube, surface(color));
    mesh.scale.set(...size); mesh.position.set(...position);
    mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
    return mesh;
  }
  function oval(size: Point, position: Point, color: string, parent = room) {
    const mesh = new Mesh(sphere, surface(color));
    mesh.scale.set(...size); mesh.position.set(...position);
    mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
    return mesh;
  }
  function round(top: number, bottom: number, tall: number, position: Point, color: string, parent = room) {
    const mesh = new Mesh(new CylinderGeometry(top, bottom, tall, 28), surface(color));
    mesh.position.set(...position); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
    return mesh;
  }

  // Plank joints and grain stay fixed to the architecture as the camera moves.
  const canvas = document.createElement("canvas");
  canvas.width = 768; canvas.height = 768;
  const ctx = canvas.getContext("2d")!;
  let seed = 421;
  function random() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  for (let row = 0; row < 32; row++) {
    const tone = walnut ? 128 : loft ? 166 : 175;
    for (let start = -Math.round(random() * 180); start < 768; start += 192) {
      const light = Math.round(tone + random() * 14);
      ctx.fillStyle = 'rgb(' + light + ',' + (light - 22) + ',' + (light - 42) + ')';
      ctx.fillRect(start, row * 24, 192, 24);
      for (let line = 0; line < 12; line++) {
        ctx.strokeStyle = 'rgba(75,49,27,.09)';
        const y = row * 24 + 1 + random() * 21;
        ctx.beginPath(); ctx.moveTo(start, y); ctx.bezierCurveTo(start + 70, y - 2, start + 134, y + 2, start + 192, y); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(62,46,34,.25)"; ctx.strokeRect(start, row * 24, 192, 24);
    }
  }
  const floorTexture = new CanvasTexture(canvas); floorTexture.colorSpace = SRGBColorSpace;
  const floorTop = new MeshStandardMaterial({ map: floorTexture, roughness: .87 });
  block([width + .18, .15, depth + .18], [0, -.09, 0], darkWood);
  const floor = new Mesh(cube, [surface(wood), surface(wood), floorTop, surface(wood), surface(wood), surface(wood)]);
  floor.scale.set(width, .035, depth); floor.receiveShadow = true; room.add(floor);
  block([width, height, .11], [0, height / 2, -z], plaster, walls.back);
  block([.11, height, depth], [x, height / 2, 0], plaster, walls.right);
  block([width, height, .11], [0, height / 2, z], plaster, walls.front);
  block([width, .09, depth], [0, height + .09, 0], "#eeeadd", ceiling);
  const bedX = walnut ? -.50 : 0, bedZ = -z + 1.55;
  const bedW = id === "garden" ? 1.75 : 1.99;
  const joineryW = walnut || loft ? width - .18 : 3.7;
  block([joineryW, walnut ? height : 1.33, .12], [bedX * .09, walnut ? height / 2 : .665, -z + .085], wood, walls.back);
  const boards = loft ? 46 : 10;
  for (let i = 1; i < boards; i++) {
    block([loft ? .02 : .011, walnut ? height : 1.33, .018],
      [bedX * .09 - joineryW / 2 + i * joineryW / boards, walnut ? height / 2 : .665, -z + .154], darkWood, walls.back);
  }
  // Window wall, open sill and curtains.
  block([.12, .49, depth], [-x, .245, 0], plaster, walls.left);
  block([.12, .27, depth], [-x, height - .135, 0], plaster, walls.left);
  for (const side of [-1, 1]) {
    block([.12, height, .48], [-x, height / 2, side * (z - .24)], plaster, walls.left);
    for (let c = 0; c < 5; c++) {
      round(.077, .095, height - .18, [-x + .15, height / 2, side * (z - .35 - c * .073)], "#ded7c6", walls.left);
    }
  }
  const glass = surface("#b4c6bd");
  glass.transparent = true; glass.opacity = .38; glass.depthWrite = false;
  block([.023, height - .76, depth - .96], [-x, (height + .22) / 2, 0], "#b4c6bd", walls.left).castShadow = false;
  for (const t of [-.32, 0, .32]) block([.085, height - .7, .045], [-x, (height + .22) / 2, t * depth], darkWood, walls.left);
  block([.22, .075, depth - .65], [-x + .05, .49, 0], wood, walls.left);
  block([1.01, 2.17, .065], [x - .93, 1.085, z - .078], darkWood, walls.front);
  block([.88, 2.09, .075], [x - .93, 1.045, z - .104], wood, walls.front);
  block([.13, .025, .07], [x - 1.23, .99, z - .16], brass, walls.front);
  // Bed, turned-down duvet, pillows and bedside cabinets.
  block([bedW + 1.30, .022, 3.35], [bedX, .04, bedZ + .42], walnut ? "#a79885" : "#c5baa3", room, true);
  for (let i = 0; i < 12; i++) {
    block([bedW + 1.22, .007, .016], [bedX, .053, bedZ - 1.15 + i * .28], walnut ? "#8f8171" : "#ab9f88");
  }
  block([bedW, .23, 2.2], [bedX, .23, bedZ], darkWood, room, true);
  block([bedW + .06, .31, 2.18], [bedX, .47, bedZ], paper, room, true);
  block([bedW + .14, .18, 1.62], [bedX, .63, bedZ + .33], walnut ? "#b9ab98" : "#e1ddce", room, true);
  block([bedW + .16, .052, .53], [bedX, .736, bedZ + .86], fabric, room, true);
  for (const side of [-1, 1]) {
    const pillow = block([bedW * .42, .19, .48], [bedX + side * bedW * .245, .71, bedZ - .70], "#f5f0df", room, true);
    pillow.rotation.x = .20; pillow.rotation.y = side * .035;
    const nightX = bedX + side * (bedW / 2 + .43);
    block([.53, .39, .44], [nightX, .32, bedZ - .8], wood, room, true);
    block([.26, .018, .023], [nightX, .34, bedZ - .571], brass);
    round(.07, .11, .06, [nightX, .545, bedZ - .8], brass);
    round(.02, .023, .26, [nightX, .69, bedZ - .8], brass);
    round(.13, .21, .20, [nightX, .87, bedZ - .8], "#f1deac");
  }
  const pendant = walnut ? "#d6a16a" : "#e1d6bb";
  for (let i = 0; i < (walnut ? 5 : 2); i++) {
    const px = walnut ? bedX + (i - 2) * .34 : bedX + (i === 0 ? -1 : 1) * 1.43;
    const pz = walnut ? bedZ + .54 + Math.sin(i * 2) * .26 : bedZ - .8;
    const drop = .30 + (i % 3) * .13;
    round(.008, .008, drop, [px, height - drop / 2, pz], ink);
    oval([.135, .14, .135], [px, height - drop - .1, pz], pendant);
  }

  function plant(px: number, pz: number) {
    round(.195, .145, .37, [px, .21, pz], "#a59373");
    for (let i = 0; i < 11; i++) {
      const angle = i * 2.4, radius = .13 + (i % 3) * .035;
      const leaf = oval([.088, .29 + .035 * (i % 3), .054], [px + Math.cos(angle) * radius, .64 + i % 3 * .11, pz + Math.sin(angle) * radius], i % 2 ? "#51664d" : "#708262");
      leaf.rotation.z = -.66 * Math.cos(angle); leaf.rotation.x = .66 * Math.sin(angle);
    }
  }
  plant(-x + .53, -z + .47);
  function seat(px: number, pz: number, span: number) {
    block([span, .2, .80], [px, .28, pz], darkWood, room, true);
    block([span, .19, .77], [px, .44, pz], fabric, room, true);
    block([span, .49, .14], [px, .61, pz + .34], fabric, room, true);
    for (const side of [-1, 1]) block([.12, .22, .71], [px + side * (span / 2 - .04), .57, pz], fabric, room, true);
  }
  if (walnut) {
    seat(-.65, z - .76, 2.13);
    round(.37, .37, .055, [-.65, .48, z - 1.62], wood);
    round(.095, .20, .43, [-.65, .24, z - 1.62], darkWood);
  } else if (loft) {
    seat(x - .68, z - .74, .89);
    const motor = new Group(); motor.position.set(0, height - .17, .44); room.add(motor);
    round(.09, .09, .16, [0, .06, 0], brass, motor);
    for (let i = 0; i < 3; i++) {
      const blade = new Group(); blade.rotation.y = i * Math.PI * 2 / 3; motor.add(blade);
      block([.67, .025, .13], [.355, 0, 0], wood, blade, true);
    }
  } else {
    block([1.58, .18, .52], [0, .48, bedZ + 1.62], fabric, room, true);
    for (const side of [-1, 1]) block([.09, .38, .42], [side * .61, .25, bedZ + 1.62], darkWood);
    seat(-x + .72, z - .76, .80);
  }
  // Writing surface, open book, framed print and mirror.
  const deskZ = walnut ? -.33 : .8;
  block([.58, .075, 1.39], [x - .39, .77, deskZ], wood);
  for (const side of [-1, 1]) block([.46, .73, .055], [x - .39, .395, deskZ + side * .61], darkWood);
  block([.25, .03, .33], [x - .38, .83, deskZ - .16], "#ddd4b9").rotation.y = .15;
  round(.24, .22, .095, [x - .95, .47, deskZ], fabric);
  round(.05, .16, .41, [x - .95, .23, deskZ], darkWood);
  const artX = id === "garden" ? bedX : x - 1.18;
  block([.70, .92, .05], [artX, 1.85, -z + .183], darkWood, walls.back);
  block([.64, .86, .024], [artX, 1.85, -z + .22], "#e1d4b5", walls.back);
  oval([.18, .27, .018], [artX, 1.86, -z + .24], "#798371", walls.back);
  const mirror = oval([.018, .47, .35], [x - .075, 1.77, deskZ], "#c6cfc8", walls.right);
  const rim = new Mesh(new TorusGeometry(.40, .02, 8, 48), surface(brass));
  rim.rotation.y = Math.PI / 2; rim.scale.set(.89, 1.2, 1); rim.position.copy(mirror.position); walls.right.add(rim);

  // The suite photograph has its window on the right and its writing desk on the left.
  room.scale.x = walnut ? -1 : 1;
  return { room, walls, ceiling, width, depth, height, background: new Color("#e7e8de") };
}
