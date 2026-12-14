import type { PhotoId } from "@/lib/hotel-photos";

const mapsPlaceId = "ChIJc6O6I5bPaRARBNY1AStnZZM";
const mapsDestination = encodeURIComponent("The Gibs Hotel Limited, 9 Shell Location Road, Port Harcourt, Nigeria");

export const hotel = {
  name: "The Gibs Hotel",
  company: "The Gibs Hotel Limited",
  location: "Port Harcourt, Nigeria",
  address: "9 Shell Location Road, off Tombia Extension, GRA Phase II, Port Harcourt, Rivers State, Nigeria",
  phone: "+234 706 510 0408",
  telephone: "tel:+2347065100408",
  reservations: "reservation@thegibshotelltd.com",
  booking: "https://thegibshotelltd.com/IndexRevForm.html",
  mapsListing: `https://www.google.com/maps/search/?api=1&query=${mapsDestination}&query_place_id=${mapsPlaceId}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsDestination}&destination_place_id=${mapsPlaceId}`,
  film: "https://www.youtube.com/shorts/blpdDPstrT4",
  guestPolicy: "https://thegibshotelltd.com/GuestPolicy.html",
  terms: "https://thegibshotelltd.com/Terms%20%26%20Conditions.html",
  about: "The Gibs Hotel is in GRA Phase II, Port Harcourt, Rivers State. We have 25 rooms in five room types, from the Mini-Standard Room to the Presidential Penthouse Suite, so you can choose the space that suits your stay.",
};

export const hotelNavigation = [
  { href: "#rooms", label: "Rooms & suites" },
  { href: "about/", label: "About us" },
  { href: "dining-and-leisure/", label: "Dining & leisure" },
  { href: "gallery/", label: "Gallery" },
  { href: "contact/", label: "Contact" },
];

export const contactEmails = [
  { label: "Reservations", email: hotel.reservations },
  { label: "Sales", email: "sales@thegibshotelltd.com" },
  { label: "Information", email: "info@thegibshotelltd.com" },
  { label: "General enquiries", email: "thegibshotelltd@gmail.com" },
];

export type RoomTourStyle = {
  layout: "compact" | "panelled" | "suite";
  headboard: string;
  accent: string;
};

export type Room = {
  id: string;
  name: string;
  photo: PhotoId;
  otherPhotos?: PhotoId[];
  tour: RoomTourStyle;
  rate: number;
  area: string;
  description: string;
};

export const rooms: Room[] = [
  {
    id: "mini-standard", name: "Mini-Standard Room", photo: "mini-standard", rate: 80000, area: "260 sq ft",
    tour: { layout: "compact", headboard: "#28292b", accent: "#202c49" },
    description: "A dark headboard and blue runner frame the white bed in the Mini-Standard. The compact bedroom has a wall-mounted television opposite the bed.",
  },
  {
    id: "standard", name: "Standard Room", photo: "standard", rate: 90000, area: "260 sq ft",
    tour: { layout: "panelled", headboard: "#88898a", accent: "#38557c" },
    description: "Blue cushions and a matching runner sit against a pale upholstered headboard. A pair of framed prints hangs above the bed in the Standard Room.",
  },
  {
    id: "executive-room", name: "Executive Room", photo: "executive-room", rate: 130000, area: "260 sq ft",
    tour: { layout: "panelled", headboard: "#46464a", accent: "#77777b" },
    description: "A dark paneled wall sets off the white bedding in the Executive Room. Sheer curtains soften the daylight beside the bed.",
  },
  {
    id: "executive-suite", name: "Executive Suite", photo: "executive-suite", otherPhotos: ["executive-suite-detail"], rate: 150000, area: "260 sq ft",
    tour: { layout: "suite", headboard: "#868688", accent: "#deb329" },
    description: "Set in a quieter part of the hotel, the Executive Suite pairs yellow cushions and a matching runner with a grey paneled headboard and mirrored bedside tables.",
  },
  {
    id: "presidential-penthouse", name: "Presidential Penthouse Suite", photo: "penthouse", rate: 500000, area: "260 sq ft",
    tour: { layout: "suite", headboard: "#d9bd89", accent: "#b88944" },
    description: "The penthouse bedroom has cream upholstery, gold wall details and a chandelier above the bed. It is the hotel’s highest-priced suite.",
  },
];

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0, minimumFractionDigits: 0,
});
export const roomRate = (room: Room) => naira.format(room.rate);

export const guestGuide = [
  { title: "Arrival & departure", text: "Check-in starts at 1 pm. Check-out is at noon. Late check-out is subject to availability and an additional charge." },
  { title: "What the room rate includes", text: "The published rate covers the room and standard Wi-Fi. Meals and additional services are charged separately." },
  { title: "The pool & gym", text: "Guests can use the rooftop pool and gymnasium. Children under 16 need an adult at the pool. Ask reception for the day’s pool hours." },
];

export const mission = [
  "We aspire to be the leading and preferred hotel in West Africa.",
  "We are committed to exceeding guests’ expectations.",
  "We are dedicated to providing impeccable facilities and personalized services.",
  "We are proud to deliver genuine care, comfort and warmth to all our guests.",
  "We pursue growth and development through continuous learning.",
  "We are constantly adapting to an ever-changing world.",
];

export const values = [
  "Commitment to excellence", "Pursuit of growth", "Genuine care", "Dedication", "Creativity",
  "Passion", "Pride", "Integrity and discipline", "Social and environmental responsibility",
];

type Service = { name: string; photo: PhotoId; description: string };

export const services: Service[] = [
  {
    name: "RED Chinese Dish & Lounge", photo: "red-lounge",
    description: "Sit down for Chinese dishes during the day, then return in the evening when the restaurant becomes a lounge.",
  },
  {
    name: "The Gibs Confectionery", photo: "confectionery",
    description: "Visit the confectionery at the hotel’s penthouse level. There are tables and upholstered benches where you can sit and enjoy your order.",
  },
  {
    name: "The Coffee Stand", photo: "coffee",
    description: "Head to the Coffee Stand in the Rooftop Breeze seating area for a cup of coffee overlooking Port Harcourt.",
  },
  {
    name: "The Gibs Bar", photo: "bar",
    description: "Pull up a seat at the white bar counter beneath a canopy of greenery.",
  },
  {
    name: "Rooftop swimming pool", photo: "rooftop-pool",
    description: "The outdoor pool and adjoining seating area are open to hotel guests. Visitors can swim for an additional charge. Children under 16 need adult supervision. Contact reception for today’s opening times.",
  },
  {
    name: "Gymnasium", photo: "gym",
    description: "The gym has treadmills, strength equipment, sauna rooms and an instructor. It opens daily from 7 am to 8 pm. Outside guests can use the gym with a membership.",
  },
];

export const guestPolicies = [
  ...guestGuide.slice(0, 2),
  { title: "Late check-out charges", text: "If a late departure is available, the hotel lists an additional 50% of the room rate between noon and 6 pm. The full room rate applies after 6 pm." },
  { title: "Identification & families", text: "Bring a valid photo ID and sign the registration form on arrival. Children must be accompanied by an adult. Check with the front desk about age requirements, bedding and arrangements for your party. Rollaway beds are unavailable." },
  { title: "Payment & third-party reservations", text: "The hotel accepts cash, instant bank transfers and Visa or Mastercard by POS. Cards and third-party bookings must match the registered guest’s name. The hotel lists Airbnb and Expedia for international card payments." },
  { title: "Wi-Fi, laundry & valuables", text: "Standard Wi-Fi supports email and social networking. Reception can arrange laundry and advise on safe deposit facilities. Return the room key to reception when leaving the property and at check-out." },
  { title: "Pool & fitness", text: "The outdoor pool is unsupervised. Children under 16 must swim with an adult. Check pool opening times with reception. The gym is open daily from 7 am to 8 pm." },
  { title: "Quiet hours, smoking & pets", text: "Keep noise down at night. Observe the designated smoke-free rooms and service areas. Pets are not permitted on the premises." },
  { title: "Room care & safety", text: "Cooking and laundry in guest rooms are prohibited. Charges may apply for lost keys, damaged linen or fixtures. Ask reception about room changes, lost property or emergency assistance." },
];
