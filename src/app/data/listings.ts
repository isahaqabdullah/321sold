import { Category } from "../router";

export type Seller = {
  id: string;
  name: string;
  location: string;
  verified: boolean;
  rating: number;
  avatar: string;
  joined: string;
  responseTime: string;
};

export type ListingStatus = "Active" | "Draft" | "Sold" | "Expired" | "Removed";
export type ListingType = "buy-now" | "auction";
export type EmailReminderStatus = "Scheduled" | "Sent" | "Due soon" | "Paused" | "Not scheduled";

export type Listing = {
  id: string;
  category: Category;
  listingType?: ListingType;
  title: string;
  subtitle?: string;
  price: number;
  image: string;
  gallery?: string[];
  year?: number;
  mileageKm?: number;
  transmission?: string;
  location?: string;
  condition?: string;
  brand?: string;
  model?: string;
  fits?: string;
  fitsVehicle?: string;
  bodyStyle?: string;
  fuelType?: string;
  sellerType?: "private" | "dealer";
  partCategory?: string;
  oemType?: "oem" | "aftermarket";
  material?: string;
  position?: string;
  fulfillment?: "shipping" | "pickup" | "shipping-pickup";
  reference?: string;
  movement?: string;
  caseSize?: string;
  caseMaterial?: string;
  braceletMaterial?: string;
  dialColor?: string;
  box?: boolean;
  papers?: boolean;
  type?: string;
  era?: string;
  limitedEdition?: boolean;
  dimensions?: string;
  provenance?: string;
  warranty?: boolean;
  fullSet?: boolean;
  status?: ListingStatus;
  listedAt?: string;
  expiresAt?: string;
  renewedAt?: string;
  emailReminderStatus?: EmailReminderStatus;
  moderationStatus?: "Approved" | "Needs review" | "Removed";
  moderationNote?: string;
  sellerEmail?: string;
  sellerPhone?: string;
  views?: number;
  enquiries?: number;
  saves?: number;
  specs?: { label: string; value: string }[];
  description?: string;
  seller: Seller;
};

export type User = {
  id: string;
  name: string;
  email: string;
  location: string;
  avatar: string;
  verified: boolean;
  role: "buyer" | "seller" | "admin";
};

export type Conversation = {
  id: string;
  listingId: string;
  participantId: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  messages: { id: string; from: "me" | "them"; text: string; time: string }[];
};

export type DashboardStat = {
  label: string;
  value: string;
  trend: string;
};

const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const photoPools = {
  porsche: [
    "1503376780353-7e6692767b70",
    "1542362567-b07e54358753",
    "1492144534655-ae79c964c9d7",
  ],
  toyota: [
    "1503736334956-4c8f8e92946d",
    "1493238792000-8113da705763",
    "1517524008697-84bbe3c3fd98",
  ],
  mercedes: [
    "1514316454349-750a7fd3da3a",
    "1493238792000-8113da705763",
    "1503376780353-7e6692767b70",
  ],
  bmw: [
    "1517524008697-84bbe3c3fd98",
    "1503376780353-7e6692767b70",
    "1542362567-b07e54358753",
  ],
  nissan: [
    "1493238792000-8113da705763",
    "1503376780353-7e6692767b70",
    "1492144534655-ae79c964c9d7",
  ],
  supercar: [
    "1503376780353-7e6692767b70",
    "1542362567-b07e54358753",
    "1517524008697-84bbe3c3fd98",
  ],
  suv: [
    "1514316454349-750a7fd3da3a",
    "1493238792000-8113da705763",
    "1503736334956-4c8f8e92946d",
  ],
  parts: [
    "1486262715619-67b85e0b08d3",
    "1517524008697-84bbe3c3fd98",
    "1493238792000-8113da705763",
  ],
  watches: [
    "1523170335258-f5ed11844a49",
    "1524592094714-0f0654e20314",
    "1434056886845-dac89ffe9b56",
  ],
  lifestyle: [
    "1517524008697-84bbe3c3fd98",
    "1492144534655-ae79c964c9d7",
    "1503736334956-4c8f8e92946d",
  ],
  cars: [
    "1492144534655-ae79c964c9d7",
    "1503376780353-7e6692767b70",
    "1542362567-b07e54358753",
    "1503736334956-4c8f8e92946d",
    "1493238792000-8113da705763",
    "1517524008697-84bbe3c3fd98",
  ],
} as const;

const keywordPhotoPools: { keywords: string[]; pool: readonly string[] }[] = [
  { keywords: ["porsche", "911", "carrera"], pool: photoPools.porsche },
  { keywords: ["toyota", "supra", "land cruiser"], pool: photoPools.toyota },
  { keywords: ["mercedes", "benz", "g63", "amg"], pool: photoPools.mercedes },
  { keywords: ["bmw", "m3", "m5"], pool: photoPools.bmw },
  { keywords: ["nissan", "skyline", "gtr", "gt-r"], pool: photoPools.nissan },
  { keywords: ["ferrari", "lamborghini", "aston", "bentley", "mclaren", "audi r8"], pool: photoPools.supercar },
  { keywords: ["suv", "range rover", "defender", "land cruiser", "g63"], pool: photoPools.suv },
  { keywords: ["part", "exhaust", "wheel", "wheels", "brake", "rotor", "coilover", "suspension", "splitter", "wing", "seat"], pool: photoPools.parts },
  { keywords: ["watch", "rolex", "omega", "cartier", "patek", "audemars", "iwc", "tudor", "panerai", "jaeger", "tag heuer"], pool: photoPools.watches },
  { keywords: ["glove", "helmet", "book", "memorabilia", "lifestyle", "poster", "sculpture", "accessories", "briefcase"], pool: photoPools.lifestyle },
];

const exactPhotoUrls: { keywords: string[]; url: string }[] = [
  {
    keywords: ["porsche", "book"],
    url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["porsche", "911"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Porsche_992_Carrera_S_coupe_IMG_5832.jpg/960px-Porsche_992_Carrera_S_coupe_IMG_5832.jpg",
  },
  {
    keywords: ["porsche", "cayman"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Porsche_Cayman_GT4_%2824810863159%29.jpg/1280px-Porsche_Cayman_GT4_%2824810863159%29.jpg",
  },
  {
    keywords: ["toyota", "gr supra"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/2020_Toyota_GR_Supra_%28United_States%29.png/1280px-2020_Toyota_GR_Supra_%28United_States%29.png",
  },
  {
    keywords: ["toyota", "supra", "mk4"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota_Supra_mk4.jpg/960px-Toyota_Supra_mk4.jpg",
  },
  {
    keywords: ["mercedes", "g63"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Mercedes-Benz_G_63_AMG_%2851921550544%29.jpg/1280px-Mercedes-Benz_G_63_AMG_%2851921550544%29.jpg",
  },
  {
    keywords: ["bmw", "m3"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/BMW_M3_Competition_%28G80%29_1X7A1573.jpg/960px-BMW_M3_Competition_%28G80%29_1X7A1573.jpg",
  },
  {
    keywords: ["nissan", "skyline"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Nissan_GTR_Skyline.jpg/960px-Nissan_GTR_Skyline.jpg",
  },
  {
    keywords: ["nissan", "gt-r"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/2009-2010_Nissan_GT-R_%28R35%29_coupe_01.jpg/1280px-2009-2010_Nissan_GT-R_%28R35%29_coupe_01.jpg",
  },
  {
    keywords: ["land cruiser"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/2021_Toyota_Land_Cruieser_300_ZX.jpg/960px-2021_Toyota_Land_Cruieser_300_ZX.jpg",
  },
  {
    keywords: ["ferrari", "f8"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/2020_Ferrari_F8_Tributo_3.9.jpg/1280px-2020_Ferrari_F8_Tributo_3.9.jpg",
  },
  {
    keywords: ["lamborghini", "huracan"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/2022_Lamborghini_Huracan_EVO_Orange.jpg/1280px-2022_Lamborghini_Huracan_EVO_Orange.jpg",
  },
  {
    keywords: ["aston", "vantage"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Aston_Martin_Vantage_V8_F1_Safety_Car.jpg/1280px-Aston_Martin_Vantage_V8_F1_Safety_Car.jpg",
  },
  {
    keywords: ["bentley", "continental"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/2019_Bentley_Continental_GT_Coupe_6.0_Front.jpg/1280px-2019_Bentley_Continental_GT_Coupe_6.0_Front.jpg",
  },
  {
    keywords: ["mercedes-benz", "amg gt"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/2020_Mercedes-Benz_AMG_GT_R_Premium_-_3982cc_4.0_%28585PS%29_Petrol_-_Brilliant_Blue_Magno_-_03-2025%2C_Front.jpg/1280px-2020_Mercedes-Benz_AMG_GT_R_Premium_-_3982cc_4.0_%28585PS%29_Petrol_-_Brilliant_Blue_Magno_-_03-2025%2C_Front.jpg",
  },
  {
    keywords: ["bmw", "m5"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/2019_BMW_M5_Competition_in_Silver%2C_front_right_%28US%29.jpg/1280px-2019_BMW_M5_Competition_in_Silver%2C_front_right_%28US%29.jpg",
  },
  {
    keywords: ["audi", "rs6"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2021_Audi_RS6_Avant_in_Nardo_Gray%2C_front_right.jpg/1280px-2021_Audi_RS6_Avant_in_Nardo_Gray%2C_front_right.jpg",
  },
  {
    keywords: ["akrapovic"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Akrapovic_Slip-On_exhaust_system_for_BMW_E92_M3.jpg/960px-Akrapovic_Slip-On_exhaust_system_for_BMW_E92_M3.jpg",
  },
  {
    keywords: ["exhaust"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Akrapovic_Slip-On_exhaust_system_for_BMW_E92_M3.jpg/960px-Akrapovic_Slip-On_exhaust_system_for_BMW_E92_M3.jpg",
  },
  {
    keywords: ["bbs"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Golden_Rim_Shot_%284219376977%29.jpg/960px-Golden_Rim_Shot_%284219376977%29.jpg",
  },
  {
    keywords: ["wheels"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Golden_Rim_Shot_%284219376977%29.jpg/960px-Golden_Rim_Shot_%284219376977%29.jpg",
  },
  {
    keywords: ["wheel"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Golden_Rim_Shot_%284219376977%29.jpg/960px-Golden_Rim_Shot_%284219376977%29.jpg",
  },
  {
    keywords: ["brake"],
    url: "https://upload.wikimedia.org/wikipedia/commons/7/79/New_rotor_on_%285049374539%29.jpg",
  },
  {
    keywords: ["rotor"],
    url: "https://upload.wikimedia.org/wikipedia/commons/7/79/New_rotor_on_%285049374539%29.jpg",
  },
  {
    keywords: ["coilover"],
    url: "https://upload.wikimedia.org/wikipedia/commons/3/37/Coilovers.jpg",
  },
  {
    keywords: ["suspension"],
    url: "https://upload.wikimedia.org/wikipedia/commons/3/37/Coilovers.jpg",
  },
  {
    keywords: ["seat"],
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Bucket_seat_with_Schroth_six-point_harness_in_a_2010_Porsche_997_GT3_RS_3.8.jpg",
  },
  {
    keywords: ["splitter"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/BMW_M3_Competition_%28G80%29_1X7A1573.jpg/960px-BMW_M3_Competition_%28G80%29_1X7A1573.jpg",
  },
  {
    keywords: ["wing"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Porsche_Cayman_GT4_%2824810863159%29.jpg/1280px-Porsche_Cayman_GT4_%2824810863159%29.jpg",
  },
  {
    keywords: ["aero"],
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Porsche_Cayman_GT4_%2824810863159%29.jpg/1280px-Porsche_Cayman_GT4_%2824810863159%29.jpg",
  },
  {
    keywords: ["rolex", "submariner"],
    url: "https://upload.wikimedia.org/wikipedia/commons/2/27/Rolex_Submariner_diving_watch.jpg",
  },
  {
    keywords: ["omega", "speedmaster"],
    url: "https://upload.wikimedia.org/wikipedia/commons/1/15/Speedmaster_%2823456608783%29.jpg",
  },
  {
    keywords: ["cartier", "santos"],
    url: "https://upload.wikimedia.org/wikipedia/commons/7/79/Cartier_Santos_wristwatch.jpg",
  },
  {
    keywords: ["book"],
    url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["helmet"],
    url: "https://upload.wikimedia.org/wikipedia/commons/9/90/Full-Face_Helmet_9274.jpg",
  },
  {
    keywords: ["gloves"],
    url: "https://upload.wikimedia.org/wikipedia/commons/6/67/Two_pairs_of_mens_leather_gloves_from_Randers_Handsker.jpg",
  },
  {
    keywords: ["rimowa"],
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Rimowa_alt.jpg",
  },
  {
    keywords: ["ferrari", "f40"],
    url: "https://upload.wikimedia.org/wikipedia/commons/c/cb/F40_Ferrari_20090509.jpg",
  },
  {
    keywords: ["sunglasses"],
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9d/2008-07-27_Sunglasses.jpg",
  },
  {
    keywords: ["shoes"],
    url: "https://upload.wikimedia.org/wikipedia/commons/0/05/Lotus_7_50th_Anniversary_driving_shoes_%283191906971%29.jpg",
  },
  {
    keywords: ["briefcase"],
    url: "https://upload.wikimedia.org/wikipedia/commons/d/d9/ANTORINI_Executive_Leather_Briefcase.jpg",
  },
  {
    keywords: ["timer"],
    url: "https://upload.wikimedia.org/wikipedia/commons/7/70/Stopwatch%2C_1810201155%2C_ako.jpg",
  },
  {
    keywords: ["poster"],
    url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1400&q=80",
  },
  {
    keywords: ["sculpture"],
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Porsche_917%2C_70_Years_Porsche_Sports_Car%2C_Berlin_%281X7A3912%29.jpg",
  },
];

export const listingVisualImage = (query: string, w = 1400) => {
  const normalized = query.toLowerCase();
  const exactPhoto = exactPhotoUrls.find(({ keywords }) => keywords.every((keyword) => normalized.includes(keyword)));
  if (exactPhoto) return exactPhoto.url;

  const pool =
    keywordPhotoPools.find(({ keywords }) => keywords.some((keyword) => normalized.includes(keyword)))?.pool ??
    photoPools.cars;

  return u(pool[stableImageIndex(normalized, pool.length)], w);
};

const imageSearch = listingVisualImage;

function stableImageIndex(value: string, poolLength: number) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash % poolLength;
}

export const users: User[] = [
  {
    id: "user-alex",
    name: "Alex Carter",
    email: "alex@321sold.example",
    location: "Dubai, UAE",
    avatar: u("1539125530496-3ca408f9c2d9", 200),
    verified: true,
    role: "seller",
  },
  {
    id: "user-karim",
    name: "Karim Al-Fahim",
    email: "karim@example.com",
    location: "Dubai, UAE",
    avatar: u("1500648767791-00dcc994a43e", 200),
    verified: true,
    role: "seller",
  },
  {
    id: "user-lina",
    name: "Lina Haddad",
    email: "lina@example.com",
    location: "Abu Dhabi, UAE",
    avatar: u("1494790108377-be9c29b29330", 200),
    verified: true,
    role: "buyer",
  },
];

export const currentUser = users[0];

const seller = (id: string, name: string, location: string, verified = true): Seller => ({
  id,
  name,
  location,
  verified,
  rating: 4.9,
  avatar: u("1539125530496-3ca408f9c2d9", 200),
  joined: "2022",
  responseTime: "Usually replies within 1 hour",
});

const baseListings: Listing[] = [
  {
    id: "car-911",
    category: "cars",
    listingType: "buy-now",
    title: "Porsche 911 Carrera",
    subtitle: "992 - Guards Red",
    price: 522000,
    image: imageSearch("Porsche 911 Carrera Guards Red sports car"),
    gallery: [
      imageSearch("Porsche 911 Carrera Guards Red exterior"),
      imageSearch("Porsche 911 interior sports car"),
      imageSearch("Porsche 911 Carrera wheel detail"),
    ],
    year: 2022,
    mileageKm: 13500,
    transmission: "PDK",
    location: "Dubai, UAE",
    brand: "Porsche",
    model: "911 Carrera",
    bodyStyle: "Coupe",
    fuelType: "Petrol",
    sellerType: "private",
    warranty: true,
    status: "Active",
    views: 2140,
    enquiries: 18,
    saves: 64,
    specs: [
      { label: "Engine", value: "3.0L Twin-Turbo Flat-6" },
      { label: "Power", value: "379 hp" },
      { label: "0-100 km/h", value: "4.2s" },
      { label: "Drivetrain", value: "RWD" },
    ],
    description:
      "A meticulously maintained 992 Carrera in Guards Red over black leather. One enthusiast owner, full Porsche service history, and factory warranty until 2026.",
    seller: seller("seller-karim", "Karim Al-Fahim", "Dubai, UAE"),
  },
  {
    id: "car-supra",
    category: "cars",
    listingType: "buy-now",
    title: "Toyota Supra MK4",
    subtitle: "Twin-Turbo - Manual",
    price: 618000,
    image: imageSearch("Toyota Supra MK4 twin turbo manual"),
    year: 1997,
    mileageKm: 100300,
    transmission: "6-Speed Manual",
    location: "Sharjah, UAE",
    brand: "Toyota",
    model: "Supra MK4",
    bodyStyle: "Coupe",
    fuelType: "Petrol",
    sellerType: "private",
    status: "Active",
    views: 3310,
    enquiries: 27,
    saves: 112,
    specs: [
      { label: "Engine", value: "2JZ-GTE 3.0L" },
      { label: "Power", value: "320 hp stock" },
      { label: "Drivetrain", value: "RWD" },
    ],
    description: "Unmodified two-owner MK4 Supra Turbo with the Getrag V160 and full import documentation.",
    seller: seller("seller-eli", "Eli Tanaka", "Dubai, UAE"),
  },
  {
    id: "car-g63",
    category: "cars",
    listingType: "buy-now",
    title: "Mercedes-Benz G63",
    subtitle: "AMG - Obsidian Black",
    price: 790000,
    image: imageSearch("Mercedes AMG G63 black SUV"),
    year: 2023,
    mileageKm: 6600,
    transmission: "Automatic",
    location: "Dubai, UAE",
    brand: "Mercedes-Benz",
    model: "G63 AMG",
    bodyStyle: "SUV",
    fuelType: "Petrol",
    sellerType: "dealer",
    warranty: true,
    status: "Active",
    views: 1840,
    enquiries: 9,
    saves: 51,
    specs: [
      { label: "Engine", value: "4.0L V8 Biturbo" },
      { label: "Power", value: "577 hp" },
      { label: "0-100 km/h", value: "4.5s" },
    ],
    description: "Loaded G63 in Obsidian Black Metallic with Nappa interior, rear seat package, and AMG Night package.",
    seller: seller("seller-anna", "Anna Voss", "Dubai, UAE"),
  },
  {
    id: "car-m3",
    category: "cars",
    listingType: "buy-now",
    title: "BMW M3 Competition",
    subtitle: "G80 - Isle of Man Green",
    price: 340000,
    image: imageSearch("BMW M3 Competition green sedan"),
    year: 2023,
    mileageKm: 18000,
    transmission: "8-Speed Automatic",
    location: "Abu Dhabi, UAE",
    brand: "BMW",
    model: "M3 Competition",
    bodyStyle: "Sedan",
    fuelType: "Petrol",
    sellerType: "dealer",
    warranty: true,
    status: "Active",
    views: 1260,
    enquiries: 12,
    saves: 38,
    specs: [
      { label: "Engine", value: "3.0L S58 Twin-Turbo I6" },
      { label: "Power", value: "503 hp" },
      { label: "0-100 km/h", value: "3.9s" },
    ],
    description: "Isle of Man Green over Kyalami Orange. Carbon buckets, carbon roof, and M Drive Professional.",
    seller: seller("seller-daniel", "Daniel Reyes", "Abu Dhabi, UAE"),
  },
  {
    id: "car-gtr",
    category: "cars",
    listingType: "buy-now",
    title: "Nissan Skyline GT-R",
    subtitle: "R34 V-Spec II - Bayside Blue",
    price: 1047000,
    image: imageSearch("Nissan Skyline GTR R34 Bayside Blue"),
    year: 2002,
    mileageKm: 62600,
    transmission: "6-Speed Manual",
    location: "Dubai, UAE",
    brand: "Nissan",
    model: "Skyline GT-R",
    bodyStyle: "Coupe",
    fuelType: "Petrol",
    sellerType: "private",
    status: "Sold",
    views: 5520,
    enquiries: 43,
    saves: 201,
    specs: [
      { label: "Engine", value: "RB26DETT 2.6L" },
      { label: "Power", value: "276 hp" },
      { label: "Drivetrain", value: "AWD ATTESA E-TS Pro" },
    ],
    description: "Bayside Blue R34 GT-R V-Spec II with documented Japanese history and UAE registration.",
    seller: seller("seller-hideo", "Hideo Mori", "Dubai, UAE"),
  },
  {
    id: "car-lc300",
    category: "cars",
    listingType: "buy-now",
    title: "Land Cruiser 300",
    subtitle: "ZX - White Pearl",
    price: 470000,
    image: imageSearch("Toyota Land Cruiser 300 white SUV"),
    year: 2024,
    mileageKm: 3700,
    transmission: "10-Speed Automatic",
    location: "Dubai, UAE",
    brand: "Toyota",
    model: "Land Cruiser 300",
    bodyStyle: "SUV",
    fuelType: "Petrol",
    sellerType: "dealer",
    warranty: true,
    status: "Draft",
    views: 410,
    enquiries: 3,
    saves: 14,
    specs: [
      { label: "Engine", value: "3.5L Twin-Turbo V6" },
      { label: "Power", value: "409 hp" },
    ],
    description: "ZX-spec Land Cruiser 300 in White Pearl Crystal Shine with GCC warranty.",
    seller: seller("seller-karim", "Karim Al-Fahim", "Dubai, UAE"),
  },
  {
    id: "part-akra",
    category: "parts",
    listingType: "buy-now",
    title: "Akrapovic Exhaust System",
    subtitle: "Evolution Line - Titanium",
    price: 17600,
    image: imageSearch("Akrapovic titanium exhaust car part"),
    brand: "Akrapovic",
    fits: "Porsche 991.2 GT3",
    fitsVehicle: "Porsche 991.2 GT3",
    partCategory: "Exhaust",
    oemType: "aftermarket",
    material: "Titanium",
    position: "Rear",
    fulfillment: "shipping-pickup",
    condition: "New",
    location: "Dubai, UAE",
    status: "Active",
    views: 780,
    enquiries: 8,
    saves: 29,
    specs: [
      { label: "Material", value: "Titanium" },
      { label: "Includes", value: "Headers, mid-pipes, mufflers" },
    ],
    description: "Brand new Evolution Line for 991.2 GT3. Sealed packaging with all hardware.",
    seller: seller("seller-track", "Track Performance Co.", "Dubai, UAE"),
  },
  {
    id: "part-bbs",
    category: "parts",
    listingType: "buy-now",
    title: "BBS LM Wheels",
    subtitle: "19 inch Forged - Diamond Black",
    price: 22800,
    image: imageSearch("BBS LM forged wheels"),
    brand: "BBS",
    fits: "BMW 5x120",
    fitsVehicle: "BMW 5x120",
    partCategory: "Wheels",
    oemType: "aftermarket",
    material: "Forged alloy",
    position: "Full set",
    fulfillment: "pickup",
    condition: "Excellent",
    location: "Dubai, UAE",
    status: "Active",
    views: 920,
    enquiries: 11,
    saves: 34,
    specs: [
      { label: "Size", value: "19x9 / 19x10" },
      { label: "Finish", value: "Diamond Black / Polished Lip" },
    ],
    description: "Authentic forged BBS LM set. Recently refinished with no curb rash.",
    seller: seller("seller-sven", "Sven Olsen", "Dubai, UAE"),
  },
  {
    id: "part-brembo",
    category: "parts",
    listingType: "buy-now",
    title: "Brembo GT Brake Kit",
    subtitle: "6-Piston - 380mm",
    price: 12700,
    image: imageSearch("Brembo GT brake kit caliper rotor"),
    brand: "Brembo",
    fits: "Audi RS4 / RS5 B8",
    fitsVehicle: "Audi RS4 / RS5 B8",
    partCategory: "Brakes",
    oemType: "aftermarket",
    material: "Aluminum",
    position: "Front",
    fulfillment: "shipping",
    condition: "New",
    location: "Abu Dhabi, UAE",
    status: "Active",
    views: 640,
    enquiries: 6,
    saves: 22,
    specs: [
      { label: "Calipers", value: "6-piston front" },
      { label: "Rotors", value: "380mm slotted" },
    ],
    description: "Complete Brembo GT big-brake kit. Never installed.",
    seller: seller("seller-euro", "EuroParts Direct", "Abu Dhabi, UAE"),
  },
  {
    id: "watch-sub",
    category: "watches",
    listingType: "buy-now",
    title: "Rolex Submariner",
    subtitle: "Date - 126610LN",
    price: 60600,
    image: imageSearch("Rolex Submariner Date watch"),
    brand: "Rolex",
    model: "Submariner Date",
    reference: "126610LN",
    year: 2023,
    condition: "Mint",
    location: "Dubai, UAE",
    fullSet: true,
    box: true,
    papers: true,
    movement: "Automatic",
    caseSize: "41mm",
    caseMaterial: "Oystersteel",
    braceletMaterial: "Oystersteel",
    dialColor: "Black",
    status: "Active",
    views: 1420,
    enquiries: 15,
    saves: 73,
    specs: [
      { label: "Reference", value: "126610LN" },
      { label: "Case", value: "41mm Oystersteel" },
      { label: "Movement", value: "Calibre 3235" },
    ],
    description: "2023 Submariner Date 41mm. Full set with box and papers.",
    seller: seller("seller-henley", "Henley Watches", "Dubai, UAE"),
  },
  {
    id: "watch-speed",
    category: "watches",
    listingType: "buy-now",
    title: "Omega Speedmaster",
    subtitle: "Moonwatch Professional",
    price: 26500,
    image: imageSearch("Omega Speedmaster Moonwatch watch"),
    brand: "Omega",
    model: "Speedmaster Professional",
    reference: "310.30.42.50.01.001",
    year: 2022,
    condition: "Excellent",
    location: "Dubai, UAE",
    fullSet: true,
    box: true,
    papers: true,
    movement: "Manual wind",
    caseSize: "42mm",
    caseMaterial: "Steel",
    braceletMaterial: "Steel",
    dialColor: "Black",
    status: "Active",
    views: 760,
    enquiries: 7,
    saves: 36,
    specs: [
      { label: "Reference", value: "310.30.42.50.01.001" },
      { label: "Movement", value: "Calibre 3861" },
    ],
    description: "Hesalite Moonwatch with full set and extra NATO strap.",
    seller: seller("seller-chronos", "Chronos Geneva", "Dubai, UAE"),
  },
  {
    id: "watch-santos",
    category: "watches",
    listingType: "buy-now",
    title: "Cartier Santos",
    subtitle: "Large - Steel",
    price: 30900,
    image: imageSearch("Cartier Santos steel watch"),
    brand: "Cartier",
    model: "Santos Large",
    reference: "WSSA0018",
    year: 2023,
    condition: "Mint",
    location: "Dubai, UAE",
    fullSet: true,
    box: true,
    papers: true,
    movement: "Automatic",
    caseSize: "39.8mm",
    caseMaterial: "Steel",
    braceletMaterial: "Steel",
    dialColor: "Silver",
    status: "Active",
    views: 880,
    enquiries: 9,
    saves: 42,
    specs: [
      { label: "Reference", value: "WSSA0018" },
      { label: "Case", value: "39.8mm Steel" },
    ],
    description: "Santos de Cartier Large in steel with QuickSwitch bracelet and leather strap.",
    seller: seller("seller-rive", "Rive Droite Horology", "Dubai, UAE"),
  },
  {
    id: "cool-gloves",
    category: "cool-stuff",
    listingType: "buy-now",
    title: "Driving Gloves",
    subtitle: "Cashmere-lined Pecari",
    price: 1180,
    image: imageSearch("luxury leather driving gloves"),
    brand: "Outlierman",
    type: "Accessories",
    era: "Contemporary",
    material: "Peccary leather",
    limitedEdition: false,
    dimensions: "Medium",
    provenance: "Original packaging",
    fulfillment: "shipping",
    condition: "New",
    location: "Dubai, UAE",
    status: "Active",
    views: 240,
    enquiries: 2,
    saves: 11,
    description: "Handmade Italian peccary leather driving gloves with cashmere lining.",
    seller: seller("seller-outlier", "The Outlierman", "Dubai, UAE"),
  },
  {
    id: "cool-helmet",
    category: "cool-stuff",
    listingType: "buy-now",
    title: "Vintage Racing Helmet",
    subtitle: "Bell Magnum - Restored",
    price: 4400,
    image: imageSearch("vintage racing helmet Bell Magnum"),
    brand: "Bell",
    type: "Memorabilia",
    era: "1970s",
    material: "Fiberglass",
    limitedEdition: false,
    dimensions: "Medium shell",
    provenance: "Restored period piece",
    fulfillment: "shipping-pickup",
    condition: "Restored",
    location: "Dubai, UAE",
    status: "Active",
    views: 530,
    enquiries: 5,
    saves: 24,
    description: "1970s Bell Magnum, beautifully restored shell with new liner.",
    seller: seller("seller-vintage", "Vintage Motoring Co.", "Dubai, UAE"),
  },
  {
    id: "cool-book",
    category: "cool-stuff",
    listingType: "buy-now",
    title: "Porsche 911: The Ultimate Book",
    subtitle: "Hardcover - First Edition",
    price: 810,
    image: imageSearch("Porsche 911 coffee table book"),
    brand: "Assouline",
    type: "Books",
    era: "Contemporary",
    material: "Hardcover",
    limitedEdition: false,
    dimensions: "Coffee-table",
    provenance: "Publisher sealed",
    fulfillment: "shipping",
    condition: "New",
    location: "Dubai, UAE",
    status: "Active",
    views: 190,
    enquiries: 1,
    saves: 9,
    description: "Coffee-table edition documenting every generation of the 911.",
    seller: seller("seller-assouline", "Assouline Publishing", "Dubai, UAE"),
  },
];

const locations = ["Dubai, UAE", "Abu Dhabi, UAE", "Sharjah, UAE", "Al Ain, UAE", "Ras Al Khaimah, UAE"];

const generatedSeller = (index: number) =>
  seller(
    `seller-curated-${index}`,
    ["Desertline Garage", "Gulf Collectors", "Al Quoz Performance", "Marina Motor House", "Heritage Trading"][index % 5],
    locations[index % locations.length],
  );

const activeIn = (category: Category) =>
  baseListings.filter((listing) => listing.category === category && (listing.status === "Active" || !listing.status)).length;

const carTemplates = [
  ["Porsche", "Cayman GT4", "Clubsport - Racing Yellow", "Coupe", "PDK", "Petrol", 2021, 389000],
  ["Ferrari", "F8 Tributo", "Rosso Corsa", "Coupe", "7-Speed DCT", "Petrol", 2020, 975000],
  ["Lamborghini", "Huracan Evo", "Arancio Borealis", "Coupe", "DCT", "Petrol", 2022, 890000],
  ["Aston Martin", "Vantage", "F1 Edition", "Coupe", "8-Speed Automatic", "Petrol", 2022, 468000],
  ["Bentley", "Continental GT", "Mulliner specification", "Coupe", "8-Speed DCT", "Petrol", 2021, 690000],
  ["Mercedes-Benz", "AMG GT", "Black Series inspired spec", "Coupe", "DCT", "Petrol", 2020, 635000],
  ["BMW", "M5 Competition", "Individual paint", "Sedan", "8-Speed Automatic", "Petrol", 2023, 420000],
  ["Audi", "RS6 Avant", "Carbon Black", "Wagon", "8-Speed Automatic", "Petrol", 2022, 455000],
  ["Toyota", "GR Supra", "A90 manual", "Coupe", "6-Speed Manual", "Petrol", 2024, 248000],
  ["Nissan", "GT-R", "Premium edition", "Coupe", "DCT", "Petrol", 2018, 410000],
] as const;

const partTemplates = [
  ["Akrapovic", "Slip-On Exhaust", "Titanium rear section", "Porsche 992 GT3", "Exhaust", "Titanium", "Rear", 18600],
  ["BBS", "FI-R Wheel Set", "20 inch forged", "Porsche 991 / 992", "Wheels", "Forged alloy", "Full set", 31500],
  ["Brembo", "Carbon Ceramic Rotors", "Front axle pair", "Ferrari 458 / 488", "Brakes", "Carbon ceramic", "Front", 38800],
  ["Ohlins", "Road & Track Coilovers", "Adjustable suspension", "BMW M2 / M3", "Suspension", "Aluminum", "Full set", 14200],
  ["Recaro", "Pole Position Seats", "ABE shell pair", "Universal rails", "Interior", "Fiberglass", "Pair", 16800],
  ["M Performance", "Carbon Front Splitter", "OEM accessory", "BMW G80 M3", "Aero", "Carbon fiber", "Front", 7800],
  ["TechArt", "Rear Wing", "Carbon aero", "Porsche 992 Carrera", "Aero", "Carbon fiber", "Rear", 24500],
  ["HRE", "Classic 300 Wheels", "Forged 21 inch", "Mercedes-AMG GT", "Wheels", "Forged alloy", "Full set", 42000],
  ["Capristo", "Valved Exhaust", "Stainless system", "Lamborghini Huracan", "Exhaust", "Stainless steel", "Rear", 29500],
  ["KW", "Variant 3 Coilovers", "Street performance kit", "Toyota GR Supra", "Suspension", "Steel / alloy", "Full set", 9600],
] as const;

const watchTemplates = [
  ["Rolex", "GMT-Master II", "126710BLRO", "Pepsi bezel", "Automatic", "40mm", "Oystersteel", "Blue / Red", 78500],
  ["Patek Philippe", "Nautilus", "5711/1A", "Blue dial", "Automatic", "40mm", "Steel", "Blue", 455000],
  ["Audemars Piguet", "Royal Oak", "15500ST", "Integrated bracelet", "Automatic", "41mm", "Steel", "Blue", 185000],
  ["Omega", "Seamaster 300M", "210.30.42.20.03.001", "Wave dial", "Automatic", "42mm", "Steel", "Blue", 21800],
  ["Cartier", "Tank Must", "WSTA0041", "Classic Roman dial", "Quartz", "Large", "Steel", "Silver", 13200],
  ["IWC", "Pilot Chronograph", "IW388101", "Le Petit Prince", "Automatic chronograph", "41mm", "Steel", "Blue", 23800],
  ["Tudor", "Black Bay Fifty-Eight", "M79030N", "Gilt dial", "Automatic", "39mm", "Steel", "Black", 12800],
  ["TAG Heuer", "Monaco", "CBL2111", "Square chronograph", "Automatic", "39mm", "Steel", "Blue", 19800],
  ["Jaeger-LeCoultre", "Reverso Classic", "Q3858522", "Duoface", "Manual wind", "47mm", "Steel", "Silver", 36800],
  ["Panerai", "Luminor Marina", "PAM01312", "Sandwich dial", "Automatic", "44mm", "Steel", "Black", 24800],
] as const;

const coolTemplates = [
  ["Rimowa", "Porsche Pepita Cabin Case", "Limited collaboration", "Accessories", "Contemporary", "Aluminum", 14200],
  ["Assouline", "Formula 1: The Impossible Collection", "Collector book", "Books", "Contemporary", "Hardcover", 4100],
  ["Bell", "Moto-3 Helmet", "Period-inspired livery", "Memorabilia", "Contemporary", "Composite shell", 2200],
  ["Bburago", "Ferrari F40 1:18", "Die-cast display model", "Models", "1990s", "Metal", 950],
  ["Porsche Design", "Chronograph Sunglasses", "Heritage eyewear", "Accessories", "Contemporary", "Titanium", 1850],
  ["Automobilia", "Le Mans Poster", "Framed original print", "Art", "1980s", "Paper / glass", 3400],
  ["Sparco", "Classic Driving Shoes", "Suede motorsport pair", "Apparel", "Contemporary", "Suede", 980],
  ["Ferrari", "Owner's Briefcase", "Leather document case", "Memorabilia", "2000s", "Leather", 6200],
  ["Tag Heuer", "Pit Lane Timer", "Desktop timing clock", "Objects", "1990s", "Steel", 7600],
  ["Porsche", "917 Sculpture", "Limited desk object", "Art", "Contemporary", "Resin", 5200],
] as const;

function generateCars(count: number): Listing[] {
  return Array.from({ length: count }, (_, index) => {
    const template = carTemplates[index % carTemplates.length];
    const year = template[6] - (index % 7);
    return {
      id: `car-curated-${index + 1}`,
      category: "cars",
      listingType: "buy-now",
      title: `${template[0]} ${template[1]}`,
      subtitle: template[2],
      price: template[7] + index * 3500,
      image: imageSearch(`${template[0]} ${template[1]} ${template[3]} luxury sports car`),
      gallery: [
        imageSearch(`${template[0]} ${template[1]} exterior car`),
        imageSearch(`${template[0]} ${template[1]} interior car`),
      ],
      year,
      mileageKm: 4200 + index * 1850,
      transmission: template[4],
      location: locations[index % locations.length],
      condition: index % 4 === 0 ? "Excellent" : "Very good",
      brand: template[0],
      model: template[1],
      bodyStyle: template[3],
      fuelType: template[5],
      sellerType: index % 3 === 0 ? "dealer" : "private",
      warranty: index % 3 === 0,
      status: "Active",
      views: 420 + index * 31,
      enquiries: 2 + (index % 18),
      saves: 8 + (index % 70),
      specs: [
        { label: "Year", value: String(year) },
        { label: "Transmission", value: template[4] },
        { label: "Body style", value: template[3] },
      ],
      description: `${year} ${template[0]} ${template[1]} with UAE history, clear seller details, and a focused enthusiast specification.`,
      seller: generatedSeller(index),
    };
  });
}

function generateParts(count: number): Listing[] {
  return Array.from({ length: count }, (_, index) => {
    const template = partTemplates[index % partTemplates.length];
    return {
      id: `part-curated-${index + 1}`,
      category: "parts",
      listingType: "buy-now",
      title: `${template[0]} ${template[1]}`,
      subtitle: template[2],
      price: template[7] + index * 180,
      image: imageSearch(`${template[0]} ${template[1]} ${template[4]} car part`),
      brand: template[0],
      fits: template[3],
      fitsVehicle: template[3],
      partCategory: template[4],
      oemType: index % 4 === 0 ? "oem" : "aftermarket",
      material: template[5],
      position: template[6],
      fulfillment: index % 3 === 0 ? "shipping" : index % 3 === 1 ? "pickup" : "shipping-pickup",
      condition: index % 5 === 0 ? "Excellent" : "New",
      location: locations[index % locations.length],
      warranty: index % 2 === 0,
      status: "Active",
      views: 180 + index * 24,
      enquiries: 1 + (index % 11),
      saves: 5 + (index % 42),
      specs: [
        { label: "Fits", value: template[3] },
        { label: "Category", value: template[4] },
        { label: "Material", value: template[5] },
      ],
      description: `${template[0]} ${template[1]} for ${template[3]}. Seller has listed fitment, condition, and fulfillment details for quick compatibility checks.`,
      seller: generatedSeller(index + 60),
    };
  });
}

function generateWatches(count: number): Listing[] {
  return Array.from({ length: count }, (_, index) => {
    const template = watchTemplates[index % watchTemplates.length];
    const year = 2024 - (index % 9);
    return {
      id: `watch-curated-${index + 1}`,
      category: "watches",
      listingType: "buy-now",
      title: `${template[0]} ${template[1]}`,
      subtitle: `${template[2]} - ${template[3]}`,
      price: template[8] + index * 950,
      image: imageSearch(`${template[0]} ${template[1]} ${template[2]} luxury watch`),
      brand: template[0],
      model: template[1],
      reference: template[2],
      year,
      condition: index % 4 === 0 ? "Mint" : "Excellent",
      location: locations[index % locations.length],
      fullSet: index % 5 !== 0,
      box: index % 4 !== 0,
      papers: index % 5 !== 0,
      movement: template[4],
      caseSize: template[5],
      caseMaterial: template[6],
      braceletMaterial: template[6],
      dialColor: template[7],
      status: "Active",
      views: 260 + index * 27,
      enquiries: 2 + (index % 14),
      saves: 12 + (index % 58),
      specs: [
        { label: "Reference", value: template[2] },
        { label: "Movement", value: template[4] },
        { label: "Case", value: `${template[5]} ${template[6]}` },
      ],
      description: `${year} ${template[0]} ${template[1]} with documented ownership details and collector-focused presentation.`,
      seller: generatedSeller(index + 120),
    };
  });
}

function generateCoolStuff(count: number): Listing[] {
  return Array.from({ length: count }, (_, index) => {
    const template = coolTemplates[index % coolTemplates.length];
    return {
      id: `cool-curated-${index + 1}`,
      category: "cool-stuff",
      listingType: "buy-now",
      title: `${template[0]} ${template[1]}`,
      subtitle: template[2],
      price: template[6] + index * 75,
      image: imageSearch(`${template[0]} ${template[1]} automotive ${template[3]}`),
      brand: template[0],
      type: template[3],
      era: template[4],
      material: template[5],
      limitedEdition: index % 3 === 0,
      dimensions: index % 2 === 0 ? "Display size" : "Collector size",
      provenance: index % 4 === 0 ? "Original receipt" : "Seller documented",
      fulfillment: index % 3 === 0 ? "shipping" : index % 3 === 1 ? "pickup" : "shipping-pickup",
      condition: index % 4 === 0 ? "New" : "Excellent",
      location: locations[index % locations.length],
      status: "Active",
      views: 90 + index * 15,
      enquiries: 1 + (index % 8),
      saves: 4 + (index % 35),
      specs: [
        { label: "Type", value: template[3] },
        { label: "Era", value: template[4] },
        { label: "Material", value: template[5] },
      ],
      description: `${template[0]} ${template[1]} selected for automotive lifestyle collectors, with provenance and fulfillment details included.`,
      seller: generatedSeller(index + 180),
    };
  });
}

const generatedListings = [
  ...generateCars(Math.max(0, 50 - activeIn("cars"))),
  ...generateParts(Math.max(0, 50 - activeIn("parts"))),
  ...generateWatches(Math.max(0, 50 - activeIn("watches"))),
  ...generateCoolStuff(Math.max(0, 50 - activeIn("cool-stuff"))),
];

export const listings: Listing[] = [...baseListings, ...generatedListings];

export const savedListingIds = ["car-911", "car-supra", "watch-sub", "part-bbs", "cool-helmet"];

export const dashboardStats: DashboardStat[] = [
  { label: "Active listings", value: "9", trend: "+2 this week" },
  { label: "Views, 30 days", value: "21.4k", trend: "+18%" },
  { label: "Buyer enquiries", value: "176", trend: "+31" },
  { label: "Saved by buyers", value: "760", trend: "+9%" },
];

export const conversations: Conversation[] = [
  {
    id: "conv-car-911",
    listingId: "car-911",
    participantId: "seller-karim",
    lastMessage: "Service records are ready. I can share them here.",
    time: "2m",
    unread: true,
    messages: [
      { id: "m1", from: "them", text: "Hi, the 911 is still available.", time: "10:12" },
      { id: "m2", from: "me", text: "Can I see the service records and warranty details?", time: "10:15" },
      { id: "m3", from: "them", text: "Service records are ready. I can share them here.", time: "10:17" },
    ],
  },
  {
    id: "conv-watch-sub",
    listingId: "watch-sub",
    participantId: "seller-henley",
    lastMessage: "Yes, full set with papers and original receipt.",
    time: "1h",
    unread: true,
    messages: [
      { id: "m1", from: "me", text: "Is the Submariner a full set?", time: "09:01" },
      { id: "m2", from: "them", text: "Yes, full set with papers and original receipt.", time: "09:12" },
    ],
  },
  {
    id: "conv-part-bbs",
    listingId: "part-bbs",
    participantId: "seller-sven",
    lastMessage: "They are boxed and can be collected in Al Quoz.",
    time: "Yesterday",
    unread: false,
    messages: [
      { id: "m1", from: "them", text: "They are boxed and can be collected in Al Quoz.", time: "Yesterday" },
      { id: "m2", from: "me", text: "Good. I will confirm fitment today.", time: "Yesterday" },
    ],
  },
];

export const collections = [
  {
    id: "premium-cars",
    category: "cars" as Category,
    title: "Premium cars",
    subtitle: "Driver-focused sports cars, GTs, SUVs, and future classics.",
    image: imageSearch("premium sports cars marketplace"),
  },
  {
    id: "performance-parts",
    category: "parts" as Category,
    title: "Performance parts",
    subtitle: "Exhausts, wheels, brakes, suspension, aero, and fitment-led upgrades.",
    image: imageSearch("performance car parts wheels brakes exhaust"),
  },
  {
    id: "collector-watches",
    category: "watches" as Category,
    title: "Collector watches",
    subtitle: "Full-set references, daily icons, and enthusiast-grade timepieces.",
    image: imageSearch("luxury collector watches"),
  },
  {
    id: "automotive-lifestyle",
    category: "cool-stuff" as Category,
    title: "Automotive lifestyle",
    subtitle: "Books, memorabilia, art, accessories, and display-worthy objects.",
    image: imageSearch("automotive lifestyle memorabilia books accessories"),
  },
];

export const byCategory = (c: Category) => listings.filter((l) => l.category === c);
export const byId = (id: string) => listings.find((l) => l.id === id);
export const listingById = byId;
export const similar = (l: Listing) => listings.filter((x) => x.category === l.category && x.id !== l.id).slice(0, 3);
export const savedListings = () => savedListingIds.map((id) => byId(id)).filter(Boolean) as Listing[];
export const sellerListings = () => listings.filter((l) => ["car-911", "car-g63", "car-lc300", "part-akra", "watch-sub"].includes(l.id));
export const activeListings = listings.filter((l) => l.status === "Active" || !l.status);

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-AE", { style: "currency", currency: "AED", maximumFractionDigits: 0 }).format(n);

export const formatKm = (n?: number) => (n ? `${new Intl.NumberFormat("en-AE").format(n)} km` : "");
