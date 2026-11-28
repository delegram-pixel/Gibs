import type { ImageName } from "@/lib/images";

export type Room = {
  id: string;
  name: string;
  image: ImageName;
  alt: string;
  capacity: number;
  bed: string;
  area: string;
  description: string;
  amenities: string[];
};

export const rooms: Room[] = [
  {
    id: "garden", name: "The Garden Room", image: "heroRoom",
    alt: "A sunlit bedroom with full-height windows, pale linen and a garden terrace",
    capacity: 2, bed: "Queen bed", area: "310 sq ft",
    description: "Tall windows bring the garden light right to the foot of the bed. A linen bench and a reading chair make an easy place to settle between walks.",
    amenities: ["Garden terrace", "Walk-in shower", "Linen bathrobes"],
  },
  {
    id: "loft", name: "The Loft Room", image: "presleyDetail",
    alt: "A light-filled loft bedroom with a paneled headboard and two pendant lights",
    capacity: 2, bed: "King bed", area: "380 sq ft",
    description: "Soft light falls across the pale timber wall. Settle in upstairs with a deep king bed, woven rugs and a pot of coffee for two.",
    amenities: ["Upper floor", "Coffee station", "Rain shower"],
  },
  {
    id: "walnut", name: "The Walnut Suite", image: "floreurRoom",
    alt: "A walnut-paneled suite with amber glass pendants, a king bed and a writing desk",
    capacity: 4, bed: "King + sofa bed", area: "540 sq ft",
    description: "Warm walnut, amber glass and low evening light give the suite its character. A separate sitting area has a sofa bed for two more guests.",
    amenities: ["Separate sitting area", "Writing desk", "Deep soaking tub"],
  },
];

export const hotelNavigation = [
  { href: "#house", label: "The house" },
  { href: "#rooms", label: "Rooms & suites" },
  { href: "#guide", label: "Guest guide" },
];

export const guestGuide = [
  { title: "Arrival & departure", text: "Check in from 3 pm and take your time until 11 am on departure day. The front desk can hold your bags if you arrive early." },
  { title: "Breakfast at the house", text: "Come downstairs between 7:30 and 10 am for fresh coffee, warm pastries and fruit at the communal table." },
  { title: "Around the valley", text: "Spend a morning among the galleries in Kingston, follow the Hudson along the riverfront, or take a walk in the Catskills. Pick up a local walking map at the front desk." },
];
