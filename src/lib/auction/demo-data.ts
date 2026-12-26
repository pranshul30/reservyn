export interface DemoBid {
  id: string;
  bidderName: string;
  amount: number;
  createdAt: string;
  isProxyAutoBid?: boolean;
}

export interface DemoAuction {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  condition: string;
  city: string;
  sellerName: string;
  sellerVerified: boolean;
  startingPrice: number;
  reservePrice: number | null;
  currentPrice: number;
  currentMaxBid: number;
  bidCount: number;
  endsInHours: number;
  status: "ACTIVE" | "SOLD" | "UNSOLD_RESERVE_NOT_MET";
  bids: DemoBid[];
}

export const DEMO_CATEGORIES = [
  { slug: "sneakers", name: "Sneakers", count: 14 },
  { slug: "watches", name: "Watches", count: 9 },
  { slug: "cameras", name: "Cameras", count: 11 },
  { slug: "gaming-consoles", name: "Gaming Consoles", count: 8 },
  { slug: "ethnic-wear", name: "Ethnic Wear", count: 16 },
  { slug: "furniture", name: "Furniture", count: 7 },
  { slug: "collectible-cards", name: "Collectible Cards", count: 19 },
  { slug: "surplus-inventory", name: "Surplus Inventory", count: 6 },
] as const;

export const DEMO_AUCTIONS: DemoAuction[] = [
  {
    id: "lot-1",
    slug: "air-jordan-1-lost-and-found-uk9",
    title: "Air Jordan 1 Retro High OG 'Lost & Found' - UK 9",
    description:
      "Deadstock pair with original distressed box, receipt sleeve, and extra laces. Stored in a climate-controlled sneaker crate.",
    category: "Sneakers",
    categorySlug: "sneakers",
    condition: "Deadstock (New with Box)",
    city: "Mumbai",
    sellerName: "Aarav Studio Collectibles",
    sellerVerified: true,
    startingPrice: 18000,
    reservePrice: 24000,
    currentPrice: 25500,
    currentMaxBid: 27000,
    bidCount: 7,
    endsInHours: 3,
    status: "ACTIVE",
    bids: [
      {
        id: "b1",
        bidderName: "Ananya S.",
        amount: 25500,
        createdAt: "12 mins ago",
        isProxyAutoBid: true,
      },
      { id: "b2", bidderName: "Rohan K.", amount: 24500, createdAt: "18 mins ago" },
      { id: "b3", bidderName: "Vikram M.", amount: 22000, createdAt: "1 hr ago" },
    ],
  },
  {
    id: "lot-2",
    slug: "seiko-prospex-alpinist-spb121j1",
    title: "Seiko Prospex Alpinist SPB121J1 Automatic",
    description:
      "Japanese domestic model with emerald sunburst dial, 6R35 movement, original leather strap, and complete box and papers.",
    category: "Watches",
    categorySlug: "watches",
    condition: "Mint (9.5/10)",
    city: "Bengaluru",
    sellerName: "Aarav Studio Collectibles",
    sellerVerified: true,
    startingPrice: 32000,
    reservePrice: 40000,
    currentPrice: 41000,
    currentMaxBid: 43000,
    bidCount: 5,
    endsInHours: 6,
    status: "ACTIVE",
    bids: [
      { id: "b4", bidderName: "Kabir R.", amount: 41000, createdAt: "25 mins ago" },
      { id: "b5", bidderName: "Rohan K.", amount: 39000, createdAt: "2 hrs ago" },
    ],
  },
  {
    id: "lot-3",
    slug: "fujifilm-x100v-black-2400-shutter",
    title: "Fujifilm X100V Digital Camera - Black (2,400 Shutter)",
    description:
      "Clean sensor and viewfinder, includes Haoge square hood, 2 original NP-W126S batteries, and leather half-case.",
    category: "Cameras",
    categorySlug: "cameras",
    condition: "Lightly Used",
    city: "Delhi",
    sellerName: "Aarav Studio Collectibles",
    sellerVerified: true,
    startingPrice: 75000,
    reservePrice: 95000,
    currentPrice: 92000,
    currentMaxBid: 92000,
    bidCount: 6,
    endsInHours: 14,
    status: "ACTIVE",
    bids: [
      { id: "b6", bidderName: "Neha P.", amount: 92000, createdAt: "40 mins ago" },
      { id: "b7", bidderName: "Arjun D.", amount: 88000, createdAt: "3 hrs ago" },
    ],
  },
  {
    id: "lot-4",
    slug: "ps5-disc-edition-dualsense-edge",
    title: "Sony PlayStation 5 Disc Edition + DualSense Edge",
    description:
      "Indian retail unit with original box, DualSense Edge pro controller, and vertical stand. Zero stick drift or thermal issues.",
    category: "Gaming Consoles",
    categorySlug: "gaming-consoles",
    condition: "Excellent",
    city: "Hyderabad",
    sellerName: "Aarav Studio Collectibles",
    sellerVerified: true,
    startingPrice: 28000,
    reservePrice: null,
    currentPrice: 36500,
    currentMaxBid: 38000,
    bidCount: 9,
    endsInHours: 2,
    status: "ACTIVE",
    bids: [
      { id: "b8", bidderName: "Siddharth V.", amount: 36500, createdAt: "8 mins ago" },
      { id: "b9", bidderName: "Ananya S.", amount: 35500, createdAt: "15 mins ago" },
    ],
  },
  {
    id: "lot-5",
    slug: "banarasi-katan-silk-saree-zari",
    title: "Handwoven Banarasi Katan Silk Saree - Pure Zari",
    description:
      "Single-weaver Katan silk saree with kadwa floral jaal motif and Silk Mark tag. Unworn heirloom piece.",
    category: "Ethnic Wear",
    categorySlug: "ethnic-wear",
    condition: "New (Unworn)",
    city: "Varanasi",
    sellerName: "Meera Heritage Looms",
    sellerVerified: true,
    startingPrice: 15000,
    reservePrice: 22000,
    currentPrice: 23500,
    currentMaxBid: 24000,
    bidCount: 4,
    endsInHours: 20,
    status: "ACTIVE",
    bids: [{ id: "b10", bidderName: "Priya N.", amount: 23500, createdAt: "1 hr ago" }],
  },
  {
    id: "lot-6",
    slug: "mid-century-teakwood-writing-desk",
    title: "Restored Mid-Century Burma Teakwood Writing Desk",
    description:
      "1970s solid Burma teak writing desk with brass pulls and three dovetail drawers. Hand-rubbed matte beeswax finish.",
    category: "Furniture",
    categorySlug: "furniture",
    condition: "Restored Vintage",
    city: "Pune",
    sellerName: "Meera Heritage Looms",
    sellerVerified: true,
    startingPrice: 14000,
    reservePrice: 18000,
    currentPrice: 19000,
    currentMaxBid: 20000,
    bidCount: 3,
    endsInHours: 36,
    status: "ACTIVE",
    bids: [{ id: "b11", bidderName: "Devika R.", amount: 19000, createdAt: "4 hrs ago" }],
  },
  {
    id: "lot-7",
    slug: "pokemon-base-set-charizard-psa-7",
    title: "1999 Pokemon Base Set Charizard Holo #4 - PSA 7",
    description:
      "Authentic PSA 7 Near Mint slab. Clean holo surface with minimal edge silvering. Shipped in graded card sleeve.",
    category: "Collectible Cards",
    categorySlug: "collectible-cards",
    condition: "PSA 7 Graded",
    city: "Chennai",
    sellerName: "Aarav Studio Collectibles",
    sellerVerified: true,
    startingPrice: 20000,
    reservePrice: 26000,
    currentPrice: 28000,
    currentMaxBid: 30000,
    bidCount: 8,
    endsInHours: 9,
    status: "ACTIVE",
    bids: [{ id: "b12", bidderName: "Karan T.", amount: 28000, createdAt: "32 mins ago" }],
  },
  {
    id: "lot-8",
    slug: "surplus-logitech-mx-master-3s-lot-5",
    title: "Open-Box Logitech MX Master 3S Lot (5 Units)",
    description:
      "Corporate IT surplus lot of 5 open-box Logitech MX Master 3S mice (Graphite) with Logi Bolt receivers and cables.",
    category: "Surplus Inventory",
    categorySlug: "surplus-inventory",
    condition: "Open-Box Surplus",
    city: "Gurugram",
    sellerName: "Aarav Studio Collectibles",
    sellerVerified: true,
    startingPrice: 18000,
    reservePrice: 25000,
    currentPrice: 26000,
    currentMaxBid: 26500,
    bidCount: 5,
    endsInHours: 28,
    status: "ACTIVE",
    bids: [{ id: "b13", bidderName: "Rohan K.", amount: 26000, createdAt: "2 hrs ago" }],
  },
];

export function getAuctionBySlug(slug: string): DemoAuction | undefined {
  return DEMO_AUCTIONS.find((lot) => lot.slug === slug);
}
