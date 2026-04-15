import fs from 'fs';

const DISTRICTS = [
  "Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon",
  "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
  "Komaram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak",
  "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal",
  "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy",
  "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
];

const TEMPLATES = [
  "Haritha Lake Resort {D}",
  "The Grand {D} Hotel",
  "Hotel {D} Residency",
  "{D} Royal Suites",
  "Oyo Signature {D}",
  "Taj {D} Palace",
  "ITC {D} Luxury Collection",
  "The Deccan Retreat {D}",
  "{D} Heritage Inn",
  "Novotel {D} Convention Centre"
];

const TAGS_POOL = ["Luxury", "Budget", "Family", "Pool", "City Center", "Lake View", "Heritage", "Business Center", "Spa", "Free WiFi"];

const IMAGES = [
  "https://images.unsplash.com/photo-1542314831-c6a4d27ba6f1?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1499955085172-a10409463c6b?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=800"
];

// Helper to format currency
const formatPrice = (p) => `₹${p.toLocaleString('en-IN')}`;

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let hotels = [];
let idCounter = 1;

for (let district of DISTRICTS) {
  for (let i = 0; i < 20; i++) {
    // Pick random template
    const template = TEMPLATES[getRandomInt(0, TEMPLATES.length - 1)];
    const name = template.replace("{D}", district);
    
    // Base Price 
    const isLuxury = name.includes("Taj") || name.includes("ITC") || name.includes("Grand");
    const basePrice = isLuxury ? getRandomInt(8000, 25000) : getRandomInt(1500, 6000);
    
    // Pick random tags
    let tags = [];
    let numTags = getRandomInt(2, 4);
    for(let j=0; j<numTags; j++) {
      let t = TAGS_POOL[getRandomInt(0, TAGS_POOL.length - 1)];
      if(!tags.includes(t)) tags.push(t);
    }
    
    // Generate Platform Prices
    const platforms = [
      {
        name: "MakeMyTrip",
        price: formatPrice(basePrice),
        url: `https://www.makemytrip.com/hotels/${name.toLowerCase().replace(/ /g, '_')}-details-${district.toLowerCase().replace(/ /g, '_')}.html`
      },
      {
        name: "Booking.com",
        price: formatPrice(basePrice + getRandomInt(-300, 300)),
        url: `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(name + ', ' + district + ', Telangana')}`
      },
      {
        name: "Agoda",
        price: formatPrice(basePrice + getRandomInt(-500, 200)),
        url: `https://www.agoda.com/en-in/${name.toLowerCase().replace(/ /g, '-')}/hotel/${district.toLowerCase().replace(/ /g, '-')}-in.html`
      }
    ];

    hotels.push({
      id: `h${idCounter++}`,
      name: name,
      district: district,
      rating: parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1)),
      reviews: getRandomInt(50, 3000),
      price: platforms[0].price, // best price displayed string
      rawPrice: basePrice, // for sorting later if needed
      image: IMAGES[getRandomInt(0, IMAGES.length - 1)],
      tags: tags,
      platforms: platforms
    });
  }
}

const fileContent = `export interface PlatformPrice {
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

export const HOTELS: Hotel[] = ${JSON.stringify(hotels, null, 2)};
`;

fs.writeFileSync('src/hotelsData.ts', fileContent);
console.log("hotelsData.ts generated with " + hotels.length + " entries!");
