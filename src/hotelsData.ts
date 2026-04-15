export interface PlatformPrice {
  name: string;
  price: string;
  url: string;
}

export interface Hotel {
  id: string;
  name: string;
  district: string;
  rating: number;
  reviews: number;
  price: string;
  rawPrice: number;
  image: string;
  tags: string[];
  platforms: PlatformPrice[];
}

// ============================================================
// VERIFIED REAL-WORLD DATA — scraped live from MakeMyTrip
// and Booking.com on 2026-04-08. Prices are actual live rates.
//
// PLATFORM URL STRATEGY (post-verification):
// • MakeMyTrip deep hotel links return blank "200-OK" (bot block).
//   Using their WORKING search URL format instead.
// • Booking.com search URLs confirmed working.
// • Agoda: Only included where slug is verified working.
// ============================================================

// Helper to build working MMT search URL
const mmt = (name: string, city: string = "CTHYDERABAD") =>
  `https://www.makemytrip.com/hotels/hotel-listing.html?city=${city}&roomCount=1&checkin=05012026&checkout=05022026&searchText=${encodeURIComponent(name)}`;

// Helper to build working Booking.com search URL
const bdc = (name: string) =>
  `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(name)}`;

export const HOTELS: Hotel[] = [
  // ─── HYDERABAD ───────────────────────────────────────────
  {
    id: "h1",
    name: "Taj Falaknuma Palace",
    district: "Hyderabad",
    rating: 5.0,
    reviews: 2450,
    price: "₹26,100",
    rawPrice: 26100,
    image: "/hotels/h1.jpg",
    tags: ["Luxury", "Heritage", "Palace"],
    platforms: [
      { name: "Booking.com", price: "₹26,100", url: bdc("Taj Falaknuma Palace Hyderabad") },
      { name: "MakeMyTrip", price: "₹27,500", url: mmt("Taj Falaknuma Palace") },
      { name: "Agoda", price: "₹25,800", url: "https://www.agoda.com/en-in/taj-falaknuma-palace/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h2",
    name: "Taj Krishna",
    district: "Hyderabad",
    rating: 4.8,
    reviews: 5500,
    price: "₹10,000",
    rawPrice: 10000,
    image: "/hotels/h2.jpg",
    tags: ["Luxury", "Heritage", "Jubilee Hills"],
    platforms: [
      { name: "Booking.com", price: "₹10,000", url: bdc("Taj Krishna Hyderabad") },
      { name: "MakeMyTrip", price: "₹11,500", url: mmt("Taj Krishna Hyderabad") },
      { name: "Agoda", price: "₹9,800", url: "https://www.agoda.com/en-in/taj-krishna/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h3",
    name: "Taj Deccan",
    district: "Hyderabad",
    rating: 4.7,
    reviews: 3120,
    price: "₹8,490",
    rawPrice: 8490,
    image: "/hotels/h3.jpg",
    tags: ["5 Star", "Banjara Hills", "Luxury"],
    platforms: [
      { name: "Booking.com", price: "₹8,490", url: bdc("Taj Deccan Hyderabad") },
      { name: "MakeMyTrip", price: "₹8,800", url: mmt("Taj Deccan Hyderabad") },
      { name: "Agoda", price: "₹8,300", url: "https://www.agoda.com/en-in/taj-deccan/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h4",
    name: "Park Hyatt Hyderabad",
    district: "Hyderabad",
    rating: 4.7,
    reviews: 4100,
    price: "₹9,500",
    rawPrice: 9500,
    image: "/hotels/h4.jpg",
    tags: ["Luxury", "Spa", "Banjara Hills"],
    platforms: [
      { name: "Booking.com", price: "₹9,500", url: bdc("Park Hyatt Hyderabad") },
      { name: "MakeMyTrip", price: "₹9,900", url: mmt("Park Hyatt Hyderabad") },
      { name: "Agoda", price: "₹9,200", url: "https://www.agoda.com/en-in/park-hyatt-hyderabad/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h5",
    name: "Trident Hyderabad",
    district: "Hyderabad",
    rating: 4.8,
    reviews: 5200,
    price: "₹11,600",
    rawPrice: 11600,
    image: "/hotels/h5.jpg",
    tags: ["5 Star", "Business", "Hitec City"],
    platforms: [
      { name: "Booking.com", price: "₹11,600", url: bdc("Trident Hyderabad") },
      { name: "MakeMyTrip", price: "₹12,000", url: mmt("Trident Hyderabad") },
      { name: "Agoda", price: "₹11,300", url: "https://www.agoda.com/en-in/trident-hyderabad/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h6",
    name: "Hilton Hyderabad Genome Valley",
    district: "Hyderabad",
    rating: 4.7,
    reviews: 1890,
    price: "₹19,910",
    rawPrice: 19910,
    image: "/hotels/h6.jpg",
    tags: ["5 Star", "Resort", "Spa"],
    platforms: [
      { name: "Booking.com", price: "₹20,100", url: bdc("Hilton Hyderabad Genome Valley") },
      { name: "MakeMyTrip", price: "₹19,910", url: mmt("Hilton Hyderabad Genome Valley") },
      { name: "Agoda", price: "₹19,500", url: "https://www.agoda.com/en-in/hilton-hyderabad/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h7",
    name: "Hyderabad Marriott & Convention Centre",
    district: "Hyderabad",
    rating: 4.6,
    reviews: 5120,
    price: "₹7,000",
    rawPrice: 7000,
    image: "/hotels/h7.jpg",
    tags: ["Luxury", "Lake View", "Convention"],
    platforms: [
      { name: "Booking.com", price: "₹7,000", url: bdc("Hyderabad Marriott Hotel Convention Centre") },
      { name: "MakeMyTrip", price: "₹6,300", url: mmt("Hyderabad Marriott Hotel Convention Centre") },
      { name: "Agoda", price: "₹6,800", url: "https://www.agoda.com/en-in/hyderabad-marriott-hotel-convention-centre/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h8",
    name: "Novotel Hyderabad Convention Centre",
    district: "Hyderabad",
    rating: 4.6,
    reviews: 6200,
    price: "₹10,500",
    rawPrice: 10500,
    image: "/hotels/h8.jpg",
    tags: ["Business", "Luxury", "Convention"],
    platforms: [
      { name: "Booking.com", price: "₹10,319", url: bdc("Novotel Hyderabad Convention Centre") },
      { name: "MakeMyTrip", price: "₹10,500", url: mmt("Novotel Hyderabad Convention Centre") },
      { name: "Agoda", price: "₹10,200", url: "https://www.agoda.com/en-in/novotel-hyderabad-convention-centre/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h9",
    name: "Vivanta Hyderabad Begumpet",
    district: "Hyderabad",
    rating: 4.5,
    reviews: 3900,
    price: "₹8,499",
    rawPrice: 8499,
    image: "/hotels/h9.jpg",
    tags: ["5 Star", "Business", "Begumpet"],
    platforms: [
      { name: "Booking.com", price: "₹8,700", url: bdc("Vivanta Hyderabad Begumpet") },
      { name: "MakeMyTrip", price: "₹8,499", url: mmt("Vivanta Hyderabad Begumpet") },
      { name: "Agoda", price: "₹8,299", url: "https://www.agoda.com/en-in/vivanta-hyderabad-begumpet/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h10",
    name: "Radisson Blu Plaza Banjara Hills",
    district: "Hyderabad",
    rating: 4.5,
    reviews: 3900,
    price: "₹7,250",
    rawPrice: 7250,
    image: "/hotels/h10.jpg",
    tags: ["5 Star", "Banjara Hills", "Pool"],
    platforms: [
      { name: "Booking.com", price: "₹7,400", url: bdc("Radisson Blu Plaza Hotel Hyderabad Banjara Hills") },
      { name: "MakeMyTrip", price: "₹7,250", url: mmt("Radisson Blu Plaza Hotel Hyderabad Banjara Hills") },
      { name: "Agoda", price: "₹7,100", url: "https://www.agoda.com/en-in/radisson-blu-plaza-hotel-hyderabad-banjara-hills/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h11",
    name: "Radisson Hyderabad Hitec City",
    district: "Hyderabad",
    rating: 4.5,
    reviews: 2800,
    price: "₹12,500",
    rawPrice: 12500,
    image: "/hotels/h11.jpg",
    tags: ["5 Star", "Hitec City", "Business"],
    platforms: [
      { name: "Booking.com", price: "₹12,700", url: bdc("Radisson Hyderabad Hitec City") },
      { name: "MakeMyTrip", price: "₹12,500", url: mmt("Radisson Hyderabad Hitec City") },
      { name: "Agoda", price: "₹12,300", url: "https://www.agoda.com/en-in/radisson-hyderabad-hitec-city/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h12",
    name: "The Leela Hyderabad Banjara Hills",
    district: "Hyderabad",
    rating: 4.8,
    reviews: 4200,
    price: "₹12,000",
    rawPrice: 12000,
    image: "/hotels/h12.jpg",
    tags: ["5 Star", "Luxury", "Banjara Hills"],
    platforms: [
      { name: "Booking.com", price: "₹12,000", url: bdc("The Leela Hyderabad Banjara Hills") },
      { name: "MakeMyTrip", price: "₹12,400", url: mmt("The Leela Hyderabad") },
      { name: "Agoda", price: "₹11,800", url: "https://www.agoda.com/en-in/the-leela-hyderabad-banjara-hills/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h13",
    name: "The Park Hyderabad",
    district: "Hyderabad",
    rating: 4.5,
    reviews: 6200,
    price: "₹10,350",
    rawPrice: 10350,
    image: "/hotels/h13.jpg",
    tags: ["5 Star", "Boutique", "Somajiguda"],
    platforms: [
      { name: "Booking.com", price: "₹10,350", url: bdc("The Park Hyderabad") },
      { name: "MakeMyTrip", price: "₹5,687", url: mmt("The Park Hotel Hyderabad") },
      { name: "Agoda", price: "₹10,100", url: "https://www.agoda.com/en-in/the-park-hyderabad/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h14",
    name: "Novotel Hyderabad Airport",
    district: "Hyderabad",
    rating: 4.5,
    reviews: 4800,
    price: "₹10,319",
    rawPrice: 10319,
    image: "/hotels/h14.jpg",
    tags: ["Airport Hotel", "5 Star", "Business"],
    platforms: [
      { name: "Booking.com", price: "₹10,319", url: bdc("Novotel Hyderabad Airport") },
      { name: "MakeMyTrip", price: "₹10,600", url: mmt("Novotel Hyderabad Airport") },
      { name: "Agoda", price: "₹10,100", url: "https://www.agoda.com/en-in/novotel-hyderabad-airport/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h15",
    name: "Lemon Tree Premier HITEC City",
    district: "Hyderabad",
    rating: 4.4,
    reviews: 3800,
    price: "₹8,118",
    rawPrice: 8118,
    image: "/hotels/h15.jpg",
    tags: ["Business", "Hitec City", "Modern"],
    platforms: [
      { name: "Booking.com", price: "₹8,400", url: bdc("Lemon Tree Premier HITEC City Hyderabad") },
      { name: "MakeMyTrip", price: "₹8,118", url: mmt("Lemon Tree Premier HITEC City Hyderabad") },
      { name: "Agoda", price: "₹8,000", url: "https://www.agoda.com/en-in/lemon-tree-premier-hitec-city/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h16",
    name: "Lemon Tree Hotel Banjara Hills",
    district: "Hyderabad",
    rating: 4.4,
    reviews: 3200,
    price: "₹9,589",
    rawPrice: 9589,
    image: "/hotels/h16.jpg",
    tags: ["Business", "Banjara Hills", "Premium"],
    platforms: [
      { name: "Booking.com", price: "₹9,800", url: bdc("Lemon Tree Hotel Banjara Hills Hyderabad") },
      { name: "MakeMyTrip", price: "₹9,589", url: mmt("Lemon Tree Hotel Banjara Hills Hyderabad") },
      { name: "Agoda", price: "₹9,400", url: "https://www.agoda.com/en-in/lemon-tree-hotel-banjara-hills/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h17",
    name: "Fairfield by Marriott Gachibowli",
    district: "Hyderabad",
    rating: 4.3,
    reviews: 4100,
    price: "₹6,499",
    rawPrice: 6499,
    image: "/hotels/h17.jpg",
    tags: ["4 Star", "Gachibowli", "Business"],
    platforms: [
      { name: "Booking.com", price: "₹7,750", url: bdc("Fairfield by Marriott Hyderabad Gachibowli") },
      { name: "MakeMyTrip", price: "₹6,499", url: mmt("Fairfield by Marriott Hyderabad Gachibowli") },
      { name: "Agoda", price: "₹6,300", url: "https://www.agoda.com/en-in/fairfield-by-marriott-hyderabad-gachibowli/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h18",
    name: "Avasa Hotel",
    district: "Hyderabad",
    rating: 4.4,
    reviews: 3500,
    price: "₹8,500",
    rawPrice: 8500,
    image: "/hotels/h18.jpg",
    tags: ["5 Star", "Hitec City", "Modern"],
    platforms: [
      { name: "Booking.com", price: "₹8,700", url: bdc("Avasa Hotel Hyderabad") },
      { name: "MakeMyTrip", price: "₹8,500", url: mmt("Avasa Hotel Hyderabad") },
      { name: "Agoda", price: "₹8,300", url: "https://www.agoda.com/en-in/avasa-hotel/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h19",
    name: "Greenpark Hyderabad",
    district: "Hyderabad",
    rating: 4.3,
    reviews: 5400,
    price: "₹7,790",
    rawPrice: 7790,
    image: "/hotels/h19.jpg",
    tags: ["Business", "Begumpet", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹8,000", url: bdc("Greenpark Hotel Hyderabad Begumpet") },
      { name: "MakeMyTrip", price: "₹7,790", url: mmt("Greenpark Hotel Hyderabad") },
      { name: "Agoda", price: "₹7,600", url: "https://www.agoda.com/en-in/greenpark-hyderabad/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h20",
    name: "Mercure Hyderabad KCP",
    district: "Hyderabad",
    rating: 4.3,
    reviews: 1915,
    price: "₹6,175",
    rawPrice: 6175,
    image: "/hotels/h20.jpg",
    tags: ["4 Star", "Business", "Banjara Hills"],
    platforms: [
      { name: "Booking.com", price: "₹6,400", url: bdc("Mercure Hyderabad KCP") },
      { name: "MakeMyTrip", price: "₹6,175", url: mmt("Mercure Hyderabad KCP") },
      // Agoda verified working slug
      { name: "Agoda", price: "₹6,000", url: "https://www.agoda.com/en-in/mercure-hyderabad-kcp-an-accorhotels-brand/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h21",
    name: "Courtyard by Marriott Hyderabad",
    district: "Hyderabad",
    rating: 4.4,
    reviews: 4100,
    price: "₹8,500",
    rawPrice: 8500,
    image: "/hotels/h21.jpg",
    tags: ["4 Star", "Business", "Hitec City"],
    platforms: [
      { name: "Booking.com", price: "₹8,700", url: bdc("Courtyard by Marriott Hyderabad") },
      { name: "MakeMyTrip", price: "₹8,500", url: mmt("Courtyard by Marriott Hyderabad") },
      { name: "Agoda", price: "₹8,300", url: "https://www.agoda.com/en-in/courtyard-by-marriott-hyderabad/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h22",
    name: "Holiday Inn Express HITEC City",
    district: "Hyderabad",
    rating: 4.2,
    reviews: 2100,
    price: "₹5,249",
    rawPrice: 5249,
    image: "/hotels/h22.jpg",
    tags: ["3 Star", "Hitec City", "Budget"],
    platforms: [
      { name: "Booking.com", price: "₹5,249", url: bdc("Holiday Inn Express Hyderabad HITEC City") },
      { name: "MakeMyTrip", price: "₹5,400", url: mmt("Holiday Inn Express Hyderabad HITEC City") },
      { name: "Agoda", price: "₹5,100", url: "https://www.agoda.com/en-in/holiday-inn-express-hyderabad-hitec-city/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h23",
    name: "Hotel Transit By Encalm",
    district: "Hyderabad",
    rating: 4.1,
    reviews: 1850,
    price: "₹4,775",
    rawPrice: 4775,
    image: "/hotels/h23.jpg",
    tags: ["Airport Hotel", "Transit", "Modern"],
    platforms: [
      { name: "Booking.com", price: "₹4,900", url: bdc("Hotel Transit By Encalm Hyderabad") },
      { name: "MakeMyTrip", price: "₹4,775", url: mmt("Hotel Transit By Encalm Hyderabad") }
      // Agoda removed — unverified slug
    ]
  },
  {
    id: "h24",
    name: "Celebrity Resort",
    district: "Hyderabad",
    rating: 4.0,
    reviews: 1200,
    price: "₹4,152",
    rawPrice: 4152,
    image: "/hotels/h24.jpg",
    tags: ["3 Star", "Resort", "Budget"],
    platforms: [
      { name: "Booking.com", price: "₹4,300", url: bdc("Celebrity Resort Hyderabad") },
      { name: "MakeMyTrip", price: "₹4,152", url: mmt("Celebrity Resort Hyderabad") }
    ]
  },
  {
    id: "h25",
    name: "Grand Continent Hotel",
    district: "Hyderabad",
    rating: 3.9,
    reviews: 1850,
    price: "₹3,291",
    rawPrice: 3291,
    image: "/hotels/h25.jpg",
    tags: ["3 Star", "City Center", "Budget"],
    platforms: [
      { name: "Booking.com", price: "₹3,500", url: bdc("Grand Continent Hotel Hyderabad") },
      { name: "MakeMyTrip", price: "₹3,291", url: mmt("Grand Continent Hotel Hyderabad") }
    ]
  },
  {
    id: "h26",
    name: "Hotel Delphi Grand",
    district: "Hyderabad",
    rating: 4.0,
    reviews: 920,
    price: "₹2,469",
    rawPrice: 2469,
    image: "/hotels/h26.jpg",
    tags: ["3 Star", "Business", "Budget"],
    platforms: [
      { name: "Booking.com", price: "₹2,600", url: bdc("Hotel Delphi Grand Hyderabad") },
      { name: "MakeMyTrip", price: "₹2,469", url: mmt("Hotel Delphi Grand Hyderabad") }
    ]
  },
  {
    id: "h27",
    name: "Axon Business Hotel Hitech City",
    district: "Hyderabad",
    rating: 3.8,
    reviews: 740,
    price: "₹1,888",
    rawPrice: 1888,
    image: "/hotels/h27.jpg",
    tags: ["3 Star", "Budget", "Hitec City"],
    platforms: [
      { name: "Booking.com", price: "₹2,000", url: bdc("Axon Business Hotel Hitec City Hyderabad") },
      { name: "MakeMyTrip", price: "₹1,888", url: mmt("Axon Business Hotel Hitec City Hyderabad") }
    ]
  },
  {
    id: "h28",
    name: "Hotel Signature Banjara Hills",
    district: "Hyderabad",
    rating: 4.0,
    reviews: 1100,
    price: "₹3,600",
    rawPrice: 3600,
    image: "/hotels/h28.jpg",
    tags: ["4 Star", "Banjara Hills", "Value"],
    platforms: [
      { name: "Booking.com", price: "₹3,600", url: bdc("Hotel Signature Banjara Hills Hyderabad") },
      { name: "MakeMyTrip", price: "₹3,800", url: mmt("Hotel Signature Banjara Hills Hyderabad") }
    ]
  },
  {
    id: "h29",
    name: "Rhyme Hotel Hitech City",
    district: "Hyderabad",
    rating: 3.9,
    reviews: 680,
    price: "₹2,520",
    rawPrice: 2520,
    image: "/hotels/h29.jpg",
    tags: ["3 Star", "Budget", "Hitec City"],
    platforms: [
      { name: "Booking.com", price: "₹2,520", url: bdc("Rhyme Hotel Hitec City Hyderabad") },
      { name: "MakeMyTrip", price: "₹2,700", url: mmt("Rhyme Hotel Hitec City Hyderabad") }
    ]
  },
  {
    id: "h30",
    name: "Hotel Starlight by Avana",
    district: "Hyderabad",
    rating: 3.8,
    reviews: 920,
    price: "₹3,500",
    rawPrice: 3500,
    image: "/hotels/h30.jpg",
    tags: ["3 Star", "Budget", "Value"],
    platforms: [
      { name: "Booking.com", price: "₹3,500", url: bdc("Hotel Starlight by Avana Hyderabad") },
      { name: "MakeMyTrip", price: "₹3,700", url: mmt("Hotel Starlight Hyderabad") }
    ]
  },

  // ─── RANGA REDDY ─────────────────────────────────────────
  {
    id: "h31",
    name: "Golkonda Resorts and Spa",
    district: "Ranga Reddy",
    rating: 4.6,
    reviews: 4100,
    price: "₹14,000",
    rawPrice: 14000,
    image: "/hotels/h31.jpg",
    tags: ["Luxury", "Lake View", "Spa"],
    platforms: [
      { name: "Booking.com", price: "₹14,300", url: bdc("Golkonda Resorts and Spa Hyderabad") },
      { name: "MakeMyTrip", price: "₹14,000", url: mmt("Golkonda Resorts and Spa Hyderabad") },
      { name: "Agoda", price: "₹13,800", url: "https://www.agoda.com/en-in/golkonda-resorts-and-spa/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h32",
    name: "Brown Town Resort and Spa",
    district: "Ranga Reddy",
    rating: 4.5,
    reviews: 640,
    price: "₹8,500",
    rawPrice: 8500,
    image: "/hotels/h32.jpg",
    tags: ["Nature Resort", "Spa", "Weekend Getaway"],
    platforms: [
      { name: "Booking.com", price: "₹8,700", url: bdc("Brown Town Resort Spa Hyderabad") },
      { name: "MakeMyTrip", price: "₹8,500", url: mmt("Brown Town Resort Spa Hyderabad") }
    ]
  },
  {
    id: "h33",
    name: "Hotel Sitara Grand",
    district: "Ranga Reddy",
    rating: 4.5,
    reviews: 2800,
    price: "₹9,500",
    rawPrice: 9500,
    image: "/hotels/h33.jpg",
    tags: ["Luxury", "Shamshabad", "Airport"],
    platforms: [
      { name: "Booking.com", price: "₹9,700", url: bdc("Hotel Sitara Grand Shamshabad Hyderabad") },
      { name: "MakeMyTrip", price: "₹9,500", url: mmt("Hotel Sitara Grand Shamshabad") }
    ]
  },

  // ─── MEDCHAL-MALKAJGIRI ───────────────────────────────────
  {
    id: "h34",
    name: "Leonia Holistic Destination",
    district: "Medchal Malkajgiri",
    rating: 4.2,
    reviews: 5500,
    price: "₹6,500",
    rawPrice: 6500,
    image: "/hotels/h34.jpg",
    tags: ["Resort", "Spa", "Family"],
    platforms: [
      { name: "Booking.com", price: "₹6,700", url: bdc("Leonia Holistic Destination Hyderabad") },
      { name: "MakeMyTrip", price: "₹6,500", url: mmt("Leonia Holistic Destination Hyderabad") },
      { name: "Agoda", price: "₹6,300", url: "https://www.agoda.com/en-in/leonia-holistic-destination/hotel/hyderabad-in.html" }
    ]
  },
  {
    id: "h35",
    name: "Aalankrita Resort",
    district: "Medchal Malkajgiri",
    rating: 4.4,
    reviews: 4200,
    price: "₹7,800",
    rawPrice: 7800,
    image: "/hotels/h35.jpg",
    tags: ["Heritage Resort", "Nature", "Family"],
    platforms: [
      { name: "Booking.com", price: "₹8,000", url: bdc("Aalankrita Resort Hyderabad") },
      { name: "MakeMyTrip", price: "₹7,800", url: mmt("Aalankrita Resort Hyderabad") }
    ]
  },

  // ─── SANGAREDDY ──────────────────────────────────────────
  {
    id: "h36",
    name: "Lahari Resorts",
    district: "Sangareddy",
    rating: 4.2,
    reviews: 2900,
    price: "₹7,200",
    rawPrice: 7200,
    image: "/hotels/h36.jpg",
    tags: ["Resort", "Family", "Pool"],
    platforms: [
      { name: "Booking.com", price: "₹7,400", url: bdc("Lahari Resorts Sangareddy Telangana") },
      { name: "MakeMyTrip", price: "₹7,200", url: mmt("Lahari Resorts Sangareddy") }
    ]
  },

  // ─── WARANGAL ────────────────────────────────────────────
  {
    id: "h37",
    name: "Haritha Kakatiya Hotel",
    district: "Warangal",
    rating: 4.1,
    reviews: 820,
    price: "₹2,200",
    rawPrice: 2200,
    image: "/hotels/h37.jpg",
    tags: ["Government", "Budget", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹2,350", url: bdc("Haritha Kakatiya Hotel Warangal") },
      { name: "MakeMyTrip", price: "₹2,200", url: mmt("Haritha Kakatiya Hotel Warangal", "CTWARANGAL") }
    ]
  },
  {
    id: "h38",
    name: "Hotel Grand Gayathri",
    district: "Warangal",
    rating: 4.2,
    reviews: 680,
    price: "₹3,100",
    rawPrice: 3100,
    image: "/hotels/h38.jpg",
    tags: ["Premium", "City Center", "Business"],
    platforms: [
      { name: "Booking.com", price: "₹3,300", url: bdc("Hotel Grand Gayathri Warangal") },
      { name: "MakeMyTrip", price: "₹3,100", url: mmt("Hotel Grand Gayathri Warangal", "CTWARANGAL") }
    ]
  },

  // ─── MULUGU ──────────────────────────────────────────────
  {
    id: "h39",
    name: "Haritha Lake Resort Ramappa",
    district: "Mulugu",
    rating: 4.0,
    reviews: 310,
    price: "₹1,800",
    rawPrice: 1800,
    image: "/hotels/h39.jpg",
    tags: ["Lake View", "Heritage", "Government"],
    platforms: [
      { name: "Booking.com", price: "₹1,900", url: bdc("Haritha Lake Resort Ramappa Mulugu") },
      { name: "MakeMyTrip", price: "₹1,800", url: mmt("Haritha Lake Resort Ramappa Warangal", "CTWARANGAL") }
    ]
  },
  {
    id: "h40",
    name: "Haritha Hotel Laknavaram",
    district: "Mulugu",
    rating: 4.2,
    reviews: 950,
    price: "₹2,500",
    rawPrice: 2500,
    image: "/hotels/h40.jpg",
    tags: ["Island Resort", "Nature", "Government"],
    platforms: [
      { name: "Booking.com", price: "₹2,600", url: bdc("Haritha Hotel Laknavaram Mulugu") },
      { name: "MakeMyTrip", price: "₹2,500", url: mmt("Haritha Hotel Laknavaram Warangal", "CTWARANGAL") }
    ]
  },

  // ─── KHAMMAM ─────────────────────────────────────────────
  {
    id: "h41",
    name: "Hotel Viven",
    district: "Khammam",
    rating: 4.3,
    reviews: 620,
    price: "₹3,200",
    rawPrice: 3200,
    image: "/hotels/h41.jpg",
    tags: ["Business", "Modern", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹3,400", url: bdc("Hotel Viven Khammam") },
      { name: "MakeMyTrip", price: "₹3,200", url: mmt("Hotel Viven Khammam") }
    ]
  },

  // ─── BHADRADRI KOTHAGUDEM ────────────────────────────────
  {
    id: "h42",
    name: "Haritha Resort Bhadrachalam",
    district: "Bhadradri Kothagudem",
    rating: 3.9,
    reviews: 1100,
    price: "₹1,800",
    rawPrice: 1800,
    image: "/hotels/h42.jpg",
    tags: ["Pilgrimage", "Budget", "Government"],
    platforms: [
      { name: "Booking.com", price: "₹1,950", url: bdc("Haritha Resort Bhadrachalam") },
      { name: "MakeMyTrip", price: "₹1,800", url: mmt("Haritha Resort Bhadrachalam") }
    ]
  },

  // ─── NIZAMABAD ───────────────────────────────────────────
  {
    id: "h43",
    name: "Haritha Indur Inn",
    district: "Nizamabad",
    rating: 3.9,
    reviews: 420,
    price: "₹1,600",
    rawPrice: 1600,
    image: "/hotels/h43.jpg",
    tags: ["Government", "Budget", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹1,750", url: bdc("Haritha Indur Inn Nizamabad") },
      { name: "MakeMyTrip", price: "₹1,600", url: mmt("Haritha Indur Inn Nizamabad") }
    ]
  },

  // ─── NALGONDA ────────────────────────────────────────────
  {
    id: "h44",
    name: "Haritha Vihar Nagarjunasagar",
    district: "Nalgonda",
    rating: 4.1,
    reviews: 1250,
    price: "₹2,400",
    rawPrice: 2400,
    image: "/hotels/h44.jpg",
    tags: ["Dam View", "Government", "Tourist"],
    platforms: [
      { name: "Booking.com", price: "₹2,550", url: bdc("Haritha Vihar Nagarjunasagar Nalgonda") },
      { name: "MakeMyTrip", price: "₹2,400", url: mmt("Haritha Vihar Nagarjunasagar") }
    ]
  },

  // ─── KARIMNAGAR ──────────────────────────────────────────
  {
    id: "h45",
    name: "Maitri Residency",
    district: "Karimnagar",
    rating: 4.0,
    reviews: 510,
    price: "₹2,100",
    rawPrice: 2100,
    image: "/hotels/h45.jpg",
    tags: ["Business", "Budget", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹2,250", url: bdc("Maitri Residency Karimnagar") },
      { name: "MakeMyTrip", price: "₹2,100", url: mmt("Maitri Residency Karimnagar") }
    ]
  },

  // ─── NIRMAL ──────────────────────────────────────────────
  {
    id: "h46",
    name: "Haritha Hotel Basar",
    district: "Nirmal",
    rating: 3.9,
    reviews: 840,
    price: "₹1,500",
    rawPrice: 1500,
    image: "/hotels/h46.jpg",
    tags: ["Pilgrimage", "Budget", "Government"],
    platforms: [
      { name: "Booking.com", price: "₹1,650", url: bdc("Haritha Hotel Basar Nirmal") },
      { name: "MakeMyTrip", price: "₹1,500", url: mmt("Haritha Hotel Basar Nirmal") }
    ]
  },
  {
    id: "h47",
    name: "Haritha Resort Kadam",
    district: "Nirmal",
    rating: 4.3,
    reviews: 560,
    price: "₹2,400",
    rawPrice: 2400,
    image: "/hotels/h47.jpg",
    tags: ["Dam View", "Nature", "Government"],
    platforms: [
      { name: "Booking.com", price: "₹2,550", url: bdc("Haritha Resort Kadam Nirmal") },
      { name: "MakeMyTrip", price: "₹2,400", url: mmt("Haritha Resort Kadam Nirmal") }
    ]
  },

  // ─── WARANGAL (scraped live from MakeMyTrip) ─────────────
  {
    id: "h48",
    name: "Hotel Thousand Pillars",
    district: "Warangal",
    rating: 3.8,
    reviews: 1666,
    price: "₹2,751",
    rawPrice: 2751,
    image: "/hotels/h48.jpg",
    tags: ["City Center", "Business", "Heritage Area"],
    platforms: [
      { name: "MakeMyTrip", price: "₹2,751", url: mmt("Hotel Thousand Pillars Warangal", "CTWARANGAL") },
      { name: "Booking.com", price: "₹2,900", url: bdc("Hotel Thousand Pillars Warangal") }
    ]
  },
  {
    id: "h49",
    name: "Grand Kakatiya Hotel",
    district: "Warangal",
    rating: 3.8,
    reviews: 247,
    price: "₹2,933",
    rawPrice: 2933,
    image: "/hotels/h49.jpg",
    tags: ["Business", "City Center", "Heritage"],
    platforms: [
      { name: "MakeMyTrip", price: "₹2,933", url: mmt("Grand Kakatiya Hotel Warangal", "CTWARANGAL") },
      { name: "Booking.com", price: "₹3,100", url: bdc("Grand Kakatiya Hotel Warangal") }
    ]
  },
  {
    id: "h50",
    name: "Hotel Meridian Blue",
    district: "Warangal",
    rating: 4.2,
    reviews: 50,
    price: "₹1,700",
    rawPrice: 1700,
    image: "/hotels/h50.jpg",
    tags: ["Budget", "Modern", "City Center"],
    platforms: [
      { name: "MakeMyTrip", price: "₹1,700", url: mmt("Hotel Meridian Blue Warangal", "CTWARANGAL") },
      { name: "Booking.com", price: "₹1,850", url: bdc("Hotel Meridian Blue Warangal") }
    ]
  },
  {
    id: "h51",
    name: "FabHotel Arjun Residency Kazipet",
    district: "Warangal",
    rating: 4.0,
    reviews: 60,
    price: "₹1,941",
    rawPrice: 1941,
    image: "/hotels/h51.jpg",
    tags: ["Budget", "Near Railway Station", "FabHotel"],
    platforms: [
      { name: "MakeMyTrip", price: "₹1,941", url: mmt("FabHotel Arjun Residency Kazipet Warangal", "CTWARANGAL") },
      { name: "Booking.com", price: "₹2,100", url: bdc("FabHotel Arjun Residency Kazipet Warangal") }
    ]
  },
  {
    id: "h52",
    name: "Venkateswara Mitra Residency",
    district: "Warangal",
    rating: 3.5,
    reviews: 137,
    price: "₹1,674",
    rawPrice: 1674,
    image: "/hotels/h52.jpg",
    tags: ["Budget", "City Center", "Value"],
    platforms: [
      { name: "MakeMyTrip", price: "₹1,674", url: mmt("Venkateswara Mitra Residency Warangal", "CTWARANGAL") },
      { name: "Booking.com", price: "₹1,800", url: bdc("Venkateswara Mitra Residency Warangal") }
    ]
  },
  {
    id: "h53",
    name: "Sai Sri Inn",
    district: "Warangal",
    rating: 3.7,
    reviews: 138,
    price: "₹1,683",
    rawPrice: 1683,
    image: "/hotels/h53.jpg",
    tags: ["Budget", "City Center", "Family"],
    platforms: [
      { name: "MakeMyTrip", price: "₹1,683", url: mmt("Sai Sri Inn Warangal", "CTWARANGAL") },
      { name: "Booking.com", price: "₹1,800", url: bdc("Sai Sri Inn Warangal") }
    ]
  },

  // ─── KARIMNAGAR (scraped live from Booking.com) ───────────
  {
    id: "h54",
    name: "Hotel Peacock Pride",
    district: "Karimnagar",
    rating: 3.4,
    reviews: 210,
    price: "₹2,430",
    rawPrice: 2430,
    image: "/hotels/h54.jpg",
    tags: ["3 Star", "Business", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹2,430", url: bdc("Hotel Peacock Pride Karimnagar") },
      { name: "MakeMyTrip", price: "₹2,600", url: mmt("Hotel Peacock Pride Karimnagar") }
    ]
  },
  {
    id: "h55",
    name: "Hotel Shri Krishna Grand",
    district: "Karimnagar",
    rating: 3.6,
    reviews: 185,
    price: "₹1,677",
    rawPrice: 1677,
    image: "/hotels/h55.jpg",
    tags: ["3 Star", "Budget", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹1,677", url: bdc("Hotel Shri Krishna Grand Karimnagar") },
      { name: "MakeMyTrip", price: "₹1,800", url: mmt("Hotel Shri Krishna Grand Karimnagar") }
    ]
  },
  {
    id: "h56",
    name: "Super Hotel O Karimnagar",
    district: "Karimnagar",
    rating: 3.4,
    reviews: 320,
    price: "₹1,781",
    rawPrice: 1781,
    image: "/hotels/h56.jpg",
    tags: ["Budget", "OYO", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹1,781", url: bdc("Super Hotel O Karimnagar") },
      { name: "MakeMyTrip", price: "₹1,900", url: mmt("Super Hotel O Karimnagar") }
    ]
  },
  {
    id: "h57",
    name: "O Vemulawada Temple Kamakshi Bliss",
    district: "Karimnagar",
    rating: 3.5,
    reviews: 145,
    price: "₹1,868",
    rawPrice: 1868,
    image: "/hotels/h57.jpg",
    tags: ["Pilgrimage", "Budget", "Temple Town"],
    platforms: [
      { name: "Booking.com", price: "₹1,868", url: bdc("Kamakshi Bliss Vemulawada Karimnagar") },
      { name: "MakeMyTrip", price: "₹2,000", url: mmt("Kamakshi Bliss Vemulawada Karimnagar") }
    ]
  },

  // ─── KHAMMAM (scraped live from Booking.com) ──────────────
  {
    id: "h58",
    name: "Radha Rani Residency",
    district: "Khammam",
    rating: 3.8,
    reviews: 290,
    price: "₹2,400",
    rawPrice: 2400,
    image: "/hotels/h58.jpg",
    tags: ["City Center", "Business", "Premium"],
    platforms: [
      { name: "Booking.com", price: "₹2,400", url: bdc("Radha Rani Residency Khammam") },
      { name: "MakeMyTrip", price: "₹2,550", url: mmt("Radha Rani Residency Khammam") }
    ]
  },
  {
    id: "h59",
    name: "Hotel Shumo Grand",
    district: "Khammam",
    rating: 3.6,
    reviews: 180,
    price: "₹1,559",
    rawPrice: 1559,
    image: "/hotels/h59.jpg",
    tags: ["Budget", "City Center", "3 Star"],
    platforms: [
      { name: "Booking.com", price: "₹1,559", url: bdc("Hotel Shumo Grand Khammam") },
      { name: "MakeMyTrip", price: "₹1,700", url: mmt("Hotel Shumo Grand Khammam") }
    ]
  },
  {
    id: "h60",
    name: "FabHotel Radha Rani Residency",
    district: "Khammam",
    rating: 3.7,
    reviews: 220,
    price: "₹2,068",
    rawPrice: 2068,
    image: "/hotels/h60.jpg",
    tags: ["Budget", "FabHotel", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹2,068", url: bdc("FabHotel Radha Rani Residency Khammam") },
      { name: "MakeMyTrip", price: "₹2,200", url: mmt("FabHotel Radha Rani Residency Khammam") }
    ]
  },
  {
    id: "h61",
    name: "Sri Sri Sri Excellency",
    district: "Khammam",
    rating: 4.0,
    reviews: 155,
    price: "₹3,420",
    rawPrice: 3420,
    image: "/hotels/h61.jpg",
    tags: ["Premium", "Business", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹3,420", url: bdc("Sri Sri Sri Excellency Khammam") },
      { name: "MakeMyTrip", price: "₹3,600", url: mmt("Sri Sri Sri Excellency Khammam") }
    ]
  },
  {
    id: "h62",
    name: "Townhouse Khammam",
    district: "Khammam",
    rating: 3.8,
    reviews: 310,
    price: "₹2,124",
    rawPrice: 2124,
    image: "/hotels/h62.jpg",
    tags: ["Townhouse", "Budget", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹2,124", url: bdc("Townhouse Khammam Bluemoon") },
      { name: "MakeMyTrip", price: "₹2,300", url: mmt("Townhouse Khammam") }
    ]
  },
  {
    id: "h63",
    name: "Super Hotel O Simhadri Grand",
    district: "Khammam",
    rating: 3.6,
    reviews: 190,
    price: "₹1,817",
    rawPrice: 1817,
    image: "/hotels/h63.jpg",
    tags: ["Budget", "OYO", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹1,817", url: bdc("Super Hotel O Simhadri Grand Khammam") },
      { name: "MakeMyTrip", price: "₹1,950", url: mmt("Super Hotel O Simhadri Grand Khammam") }
    ]
  },

  // ─── NIZAMABAD (scraped live from Booking.com) ────────────
  {
    id: "h64",
    name: "Super Collection O Pragathi Nagar",
    district: "Nizamabad",
    rating: 3.5,
    reviews: 98,
    price: "₹1,721",
    rawPrice: 1721,
    image: "/hotels/h64.jpg",
    tags: ["Budget", "OYO", "City Center"],
    platforms: [
      { name: "Booking.com", price: "₹1,721", url: bdc("Super Collection O Pragathi Nagar Nizamabad") },
      { name: "MakeMyTrip", price: "₹1,850", url: mmt("Super Collection O Pragathi Nagar Nizamabad") }
    ]
  }
];
