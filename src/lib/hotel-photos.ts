export const photoCategories = ["Hotel", "Rooms", "Dining", "Leisure"] as const;
export type PhotoCategory = (typeof photoCategories)[number];

export const hotelPhotos = {
  "executive-suite": {
    title: "Executive Suite", category: "Rooms", width: 1080, height: 771,
    alt: "The Executive Suite with a grey paneled headboard, yellow cushions and mirrored bedside tables",
  },
  "penthouse": {
    title: "Presidential Penthouse Suite", category: "Rooms", width: 1080, height: 771,
    alt: "A chandelier above a cream bed and gold wall panels in the penthouse",
  },
  "mini-standard": {
    title: "Mini-Standard Room", category: "Rooms", width: 600, height: 400,
    alt: "A white bed with a navy runner, black headboard and wall-mounted television",
  },
  "standard": {
    title: "Standard Room", category: "Rooms", width: 1080, height: 720,
    alt: "A grey upholstered bed with blue cushions beneath a pair of framed prints",
  },
  "executive-room": {
    title: "Executive Room", category: "Rooms", width: 1080, height: 721,
    alt: "A white bed in front of dark grey paneling beside a curtained window",
  },
  "executive-suite-detail": {
    title: "Executive Suite bedside", category: "Rooms", width: 600, height: 400,
    alt: "A second view of the yellow-accented Executive Suite and its patterned headboard wall",
  },
  "exterior": {
    title: "The hotel on Shell Location Road", category: "Hotel", width: 1080, height: 720,
    alt: "The hotel’s stone-trimmed entrance viewed from the street in Port Harcourt",
  },
  "reception": {
    title: "Reception", category: "Hotel", width: 1600, height: 850,
    alt: "The Gibs logo above the white reception desk and black waiting seats",
  },
  "red-lounge": {
    title: "RED Chinese Dish & Lounge", category: "Dining", width: 1600, height: 850,
    alt: "Orange dining chairs beside sheer curtains and a red-leaf tree at RED",
  },
  "rooftop-pool": {
    title: "The rooftop pool", category: "Leisure", width: 1600, height: 850,
    alt: "Blue water and a ladder beneath the covered rooftop terrace",
  },
  "bar": {
    title: "The Gibs Bar", category: "Dining", width: 1600, height: 850,
    alt: "White bar counter and shelves beneath trailing foliage at The Gibs Bar",
  },
  "coffee": {
    title: "The Coffee Stand", category: "Dining", width: 720, height: 440,
    alt: "A coffee machine and glass display on the wood-fronted coffee counter",
  },
  "confectionery": {
    title: "The Gibs Confectionery", category: "Dining", width: 720, height: 440,
    alt: "Seating, tables and a patterned counter in the confectionery",
  },
  "chinese-restaurant": {
    title: "The Chinese restaurant", category: "Dining", width: 720, height: 440,
    alt: "The restaurant dining room with red lanterns and wood-toned tables",
  },
  "gym": {
    title: "The gymnasium", category: "Leisure", width: 1600, height: 850,
    alt: "A row of treadmills beside windows overlooking greenery",
  },
  "roof-seats": {
    title: "Rooftop seating", category: "Leisure", width: 1600, height: 850,
    alt: "Woven outdoor chairs beside a glass table and a row of planters",
  },
  "terrace": {
    title: "The covered terrace", category: "Leisure", width: 1600, height: 850,
    alt: "Terrace tables overlooking Port Harcourt beneath an open-sided canopy",
  },
  "entrance": {
    title: "The entrance", category: "Hotel", width: 2899, height: 3624,
    alt: "A low-angle view of the hotel’s stone facade and double-height entrance",
  },
  "forecourt": {
    title: "Hotel forecourt", category: "Hotel", width: 2899, height: 3624,
    alt: "The gate and forecourt outside The Gibs Hotel",
  },
  "hall": {
    title: "The hallway", category: "Hotel", width: 1600, height: 850,
    alt: "Wooden doors and wall art along a softly lit hotel corridor",
  },
  "lobby-art": {
    title: "Art in the lobby", category: "Hotel", width: 2048, height: 1152,
    alt: "Colourful framed artwork above lounge seating in the lobby",
  },
  "lobby-seats": {
    title: "Inside the lobby", category: "Hotel", width: 1600, height: 850,
    alt: "Seating around polished tables beneath artwork in the lobby",
  },
  "front-desk": {
    title: "The front desk", category: "Hotel", width: 1600, height: 850,
    alt: "The white front desk and hotel sign viewed from the lobby",
  },
  "restaurant-room": {
    title: "The dining room", category: "Dining", width: 1600, height: 850,
    alt: "Round tables, upholstered chairs and red pendant lights in the dining room",
  },
  "lounge-seating": {
    title: "Lounge seating", category: "Dining", width: 1600, height: 850,
    alt: "A light-filled seating area with long upholstered benches and greenery",
  },
  "guest-bed": {
    title: "Guest bedroom", category: "Rooms", width: 1600, height: 850,
    alt: "A made-up bed with a soft grey headboard and a dark runner",
  },
  "pink-room": {
    title: "Guest room by the window", category: "Rooms", width: 3600, height: 2400,
    alt: "Magenta cushions and a matching bed runner beside sheer curtains",
  },
  "bath": {
    title: "Guest bathroom", category: "Rooms", width: 1600, height: 850,
    alt: "A freestanding white bathtub and a circular basin against a grey tiled wall",
  },
  "sitting-room": {
    title: "Suite sitting area", category: "Rooms", width: 1600, height: 850,
    alt: "A grey sofa and coffee table on a patterned rug in a sitting area",
  },
  "dining-tables": {
    title: "Tables at the restaurant", category: "Dining", width: 1600, height: 850,
    alt: "Tables set beside a tiled wall and warm upholstered seating",
  },
  "guest-desk": {
    title: "Bedroom and desk", category: "Rooms", width: 3600, height: 2400,
    alt: "A writing desk and chair opposite a bed with blue cushions",
  },
  "pool-steps": {
    title: "Pool steps", category: "Leisure", width: 720, height: 440,
    alt: "A second view of the tiled outdoor pool and its stainless-steel handrail",
  },
  "gym-floor": {
    title: "Training floor", category: "Leisure", width: 1920, height: 980,
    alt: "Strength machines and free weights on the gym floor",
  },
  "weights": {
    title: "Weight training", category: "Leisure", width: 1920, height: 980,
    alt: "Weight plates loaded on a barbell in the gym",
  },
  "gym-equipment": {
    title: "Gym equipment", category: "Leisure", width: 1920, height: 980,
    alt: "Benches, barbells and exercise stations in the fitness room",
  },
  "restaurant-seating": {
    title: "Banquette seating", category: "Dining", width: 2899, height: 3624,
    alt: "A row of restaurant tables along a cushioned banquette",
  },
  "burger": {
    title: "Burger and fries", category: "Dining", width: 1600, height: 850,
    alt: "A burger with fries on a wooden serving board",
  },
  "seafood": {
    title: "Seafood platter", category: "Dining", width: 1600, height: 850,
    alt: "Seafood and sliced vegetables arranged around a glass serving bowl",
  },
  "sushi": {
    title: "Sushi selection", category: "Dining", width: 1600, height: 850,
    alt: "Assorted sushi rolls arranged on a black platter",
  },
  "plated-dish": {
    title: "From the kitchen", category: "Dining", width: 1600, height: 850,
    alt: "A plated dish with a colourful vegetable garnish",
  },
  "green-dish": {
    title: "Green garnish", category: "Dining", width: 1600, height: 850,
    alt: "A dish finished with green herbs on a dark plate",
  },
  "dim-sum": {
    title: "Dumplings", category: "Dining", width: 1600, height: 850,
    alt: "A row of dumplings on a banana leaf with two dipping sauces",
  },
  "rice": {
    title: "Rice dish", category: "Dining", width: 1600, height: 850,
    alt: "A bowl of rice beside chopsticks and a spoon",
  },
  "rice-lime": {
    title: "Rice with lime", category: "Dining", width: 1600, height: 850,
    alt: "Mixed rice served on a rectangular plate with a lime wedge",
  },
  "soup": {
    title: "Soup from the kitchen", category: "Dining", width: 1600, height: 850,
    alt: "A bowl of soup and a lime wedge on a rectangular serving plate",
  },
  "prawns": {
    title: "Prawns", category: "Dining", width: 1600, height: 850,
    alt: "Prawns arranged on a white plate",
  },
  "lobster": {
    title: "Shellfish from the kitchen", category: "Dining", width: 1600, height: 850,
    alt: "Plated shellfish with herbs and a drizzle of sauce",
  },
  "asparagus": {
    title: "Seafood and asparagus", category: "Dining", width: 1600, height: 850,
    alt: "Seafood served with asparagus and a glossy sauce",
  },
  "main-course": {
    title: "Main course", category: "Dining", width: 1600, height: 850,
    alt: "A plated main course with vegetables and herbs",
  },
} as const;

export type PhotoId = keyof typeof hotelPhotos;
export const hotelPhotoIds = Object.keys(hotelPhotos) as PhotoId[];
