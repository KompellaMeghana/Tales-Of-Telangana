// ============================================================
//  TALES OF TELANGANA — Static Data Layer (PRD-aligned)
// ============================================================

export interface Place {
  id: string;
  name: string;
  district: string;
  category: string;
  rating: number;
  image: string;
  description: string;
  timings: string;
  entryFee: string;
  estimatedPrice: number; 
  lat: number;
  lng: number;
  highlights?: string[];
  reviews?: number;
  isPopular?: boolean;
  vrVideoId?: string;
}

export interface UserState {
  visitedPlaces: string[];
  bookmarkedPlaces: string[];
  points: number;
}

export const DISTRICTS = [
  "Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon",
  "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
  "Komaram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak",
  "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal",
  "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Ranga Reddy", "Sangareddy",
  "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
];

export const CATEGORIES = ["Temples", "Heritage", "Nature", "Food", "Festivals", "Market"];

export const PLACES: Place[] = [
  // ── HYDERABAD ──────────────────────────────────────────────
  {
    id: "p001", name: "Charminar", district: "Hyderabad", category: "Heritage",
    rating: 4.7, reviews: 18240, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg",
    description: "The iconic 16th-century mosque and monument built by Sultan Muhammad Quli Qutb Shah in 1591. A UNESCO-recognized historic site at the heart of the old city.",
    timings: "9:30 AM – 5:30 PM", estimatedPrice: 25, entryFee: "₹25 (Indian) / ₹300 (Foreigner)",
    lat: 17.3616, lng: 78.4747,
    vrVideoId: "fEqEXXnY2-Y",
    highlights: ["16th Century Architecture", "Bustling Laad Bazaar", "Panoramic City Views", "Mecca Masjid Nearby"],
  },
  {
    id: "p002", name: "Golconda Fort", district: "Hyderabad", category: "Heritage",
    rating: 4.6, reviews: 14800, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Golconda_Fort_005.jpg",
    description: "A magnificent 16th-century fortress that was once the capital of the Qutb Shahi dynasty. Famous for its acoustic system, royal palaces, and the legendary Kohinoor diamond.",
    timings: "8:00 AM – 6:00 PM", estimatedPrice: 25, entryFee: "₹15 (Indian) / ₹200 (Foreigner)",
    lat: 17.3833, lng: 78.4011,
    vrVideoId: "EE9K_cSMhDc",
    highlights: ["Sound & Light Show", "Acoustic Clapping Trick", "Fateh Darwaza Gate", "Panoramic City Views"],
  },
  {
    id: "p003", name: "Hussain Sagar Lake", district: "Hyderabad", category: "Nature",
    rating: 4.4, reviews: 22000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/de/HussainSagar_Moon_Rise.jpg",
    description: "A necklace-shaped artificial lake built in 1563, famous for the 18-meter tall Buddha statue island at its center. A favorite evening destination for the city.",
    timings: "Open 24 Hours", estimatedPrice: 0, entryFee: "Free (Boat: ₹80)",
    lat: 17.4239, lng: 78.4738,
    vrVideoId: "7XxMOyuT1uc",
    highlights: ["18m Buddha Statue", "Boat Rides", "Necklace Road", "Lumbini Park Nearby"],
  },
  {
    id: "p004", name: "Qutb Shahi Tombs", district: "Hyderabad", category: "Heritage",
    rating: 4.5, reviews: 9400,
    image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Qutb_Shahi_Tomb_5.jpg",
    description: "A complex of seven grand tombs of the Qutb Shahi rulers, set in well-manicured gardens. A UNESCO World Heritage candidate and marvel of Indo-Persian architecture.",
    timings: "9:30 AM – 4:30 PM", estimatedPrice: 0, entryFee: "₹30", lat: 17.3939, lng: 78.4014,
    highlights: ["7 Royal Tombs", "Indo-Persian Architecture", "Tranquil Gardens"],
  },
  {
    id: "p005", name: "Salar Jung Museum", district: "Hyderabad", category: "Heritage",
    rating: 4.5, reviews: 16000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Salar_Jung_Museum%2C_Hyderabad%2C_India.jpg",
    description: "One of India's three National Museums, housing one of the world's largest private art collections. 43,000+ curated artifacts from across civilizations.",
    timings: "10:00 AM – 5:00 PM (Closed Fridays)", estimatedPrice: 50, entryFee: "₹20",
    lat: 17.3712, lng: 78.4773,
    highlights: ["43,000+ Artifacts", "Veiled Rebecca Statue", "Jade Collection", "Ancient Clocks"],
  },
  {
    id: "p006", name: "Ramoji Film City", district: "Hyderabad", category: "Heritage",
    rating: 4.3, reviews: 25000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Ramoji_Film_City.jpg",
    description: "The world's largest integrated film studio complex, certified by the Guinness Book of Records. A vibrant theme park and behind-the-scenes film experience destination.",
    timings: "9:00 AM – 5:30 PM", estimatedPrice: 1150, entryFee: "₹1,050+",
    lat: 17.2543, lng: 78.6808,
    highlights: ["World's Largest Film Studio", "Live Shows", "Film Set Walks", "Theme Parks"],
  },
  {
    id: "p007", name: "Birla Mandir", district: "Hyderabad", category: "Temples",
    rating: 4.6, reviews: 11200,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Birla_Mandir%2C_Hyderabad.png",
    description: "A stunning white marble temple dedicated to Lord Venkateswara, perched on a 280-foot rocky hill. The temple took 10 years to construct entirely of Rajasthani white marble.",
    timings: "7:00 AM – 12:00 PM, 3:00 PM – 9:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.4062, lng: 78.4691,
    highlights: ["White Rajasthani Marble", "Panoramic City Views", "10 Years Construction"],
  },
  {
    id: "p008", name: "Chowmahalla Palace", district: "Hyderabad", category: "Heritage",
    rating: 4.5, reviews: 8700,
    image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Chowmahalla_Palace_01.jpg",
    description: "The official palace of the Nizams of Hyderabad, with stunning courtyards and four palaces. A royal heritage that blends Persian, European, and Indian architecture.",
    timings: "10:00 AM – 5:00 PM (Closed Fridays)", estimatedPrice: 0, entryFee: "₹80",
    lat: 17.3578, lng: 78.4726,
    highlights: ["Khilwat Mubarak Hall", "Vintage Cars", "Nizam Artifacts"],
  },

  // ── WARANGAL ───────────────────────────────────────────────
  {
    id: "p009", name: "Ramappa Temple", district: "Warangal", category: "Temples",
    rating: 4.8, reviews: 12600, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/2/29/Ramappa_Temple_%28Human_Scale%29.jpg",
    description: "A UNESCO World Heritage Site built in 1213 AD by the Kakatiya dynasty. Famous for its floating bricks and exquisite sculptural artistry — dedicated to Lord Shiva.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹25",
    lat: 18.0537, lng: 79.9524,
    highlights: ["UNESCO World Heritage Site", "Floating Bricks Technology", "Kakatiya Sculpture", "1000-Pillar Hall"],
  },
  {
    id: "p010", name: "Warangal Fort", district: "Warangal", category: "Heritage",
    rating: 4.4, reviews: 7800,
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Shiv_Linga_at_Warangal_Fort_Complex.jpg",
    description: "A massive 12th-century Kakatiya fort featuring iconic ceremonial gates (kitchens) and a temple complex. Spread over 11 km, once the mightiest fort in the Deccan.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹15",
    lat: 17.9821, lng: 79.5941,
    highlights: ["4 Ornate Gateways", "Kakatiya Kala Thoranam", "Ancient Temple Complex"],
  },
  {
    id: "p011", name: "1000 Pillar Temple", district: "Hanamkonda", category: "Temples",
    rating: 4.5, reviews: 5400,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/37/1000pillar_temple_warangal.jpg",
    description: "A 12th-century Kakatiya temple showcasing the iconic 'Star-Shaped' platform and exquisite stonework. A masterpiece of Chalukyan and Kakatiya architecture.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹15",
    lat: 17.9979, lng: 79.5908,
    vrVideoId: "8YWoBOgvt4g",
    highlights: ["Trikuta Shrine", "Star-shaped Platform", "Nandi Sculpture"],
  },

  // ── YADADRI ────────────────────────────────────────────────
  {
    id: "p012", name: "Yadadri Temple", district: "Yadadri Bhuvanagiri", category: "Temples",
    rating: 4.8, reviews: 19000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Yadadri_Temple_on_the_hilltop.jpg",
    description: "One of the most sacred Vaishnava temples in South India, dedicated to Lord Lakshmi Narasimha. Recently renovated with golden plated vimana, it sits on Yadagiri Hill.",
    timings: "4:30 AM – 9:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.2818, lng: 78.9314,
    highlights: ["Golden Vimana", "Lord Narasimha", "Holy Cave Shrine", "New City Township"],
  },

  // ── KHAMMAM ────────────────────────────────────────────────
  {
    id: "p013", name: "Bhadrachalam Temple", district: "Bhadradri Kothagudem", category: "Temples",
    rating: 4.8, reviews: 21000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/7/72/Bhadrachalam_temple_View_from_Lord_Narasimha_Temple_in_2015_%28cropped%29.JPG",
    description: "A revered 17th-century Vaishnava temple on the banks of the Godavari river, dedicated to Lord Rama. Called the 'Ayodhya of the South', it hosts the grand Vaikunta Ekadasi celebrations.",
    timings: "5:00 AM – 9:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.6688, lng: 80.8948,
    highlights: ["Godavari Riverside", "Ayodhya of South", "Ram Navami Festival", "Ancient Architecture"],
  },

  // ── NIZAMABAD ──────────────────────────────────────────────
  {
    id: "p014", name: "Nizamabad Fort", district: "Nizamabad", category: "Heritage",
    rating: 4.1, reviews: 3200,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/df/Nizamabad_Montage.jpg",
    description: "An ancient fort with historical significance dating back to the 10th century. Spread over 40 acres with ruins of royal palaces, a Buddhist stupa and mosque within its walls.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 18.6729, lng: 78.0941,
    highlights: ["10th Century Fort", "Buddhist Stupa Ruins", "Panoramic Views"],
  },
  {
    id: "p015", name: "Pocharam Lake", district: "Nizamabad", category: "Nature",
    rating: 4.2, reviews: 4100,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/A_view_from_Pocharam_Lake_with_Herons%2C_Egrets%2C_Openbills_etc_W_IMG_9727.jpg",
    description: "A serene wildlife sanctuary and bird-watching haven with flamingoes and migratory birds. The sanctuary also houses crocodiles, deer, and diverse flora.",
    timings: "7:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 18.1127, lng: 78.1286,
    highlights: ["Migratory Birds", "Flamingo Sightings", "Boat Safari", "Wildlife Sanctuary"],
  },

  // ── KARIMNAGAR ─────────────────────────────────────────────
  {
    id: "p016", name: "Elgandal Fort", district: "Karimnagar", category: "Heritage",
    rating: 4.0, reviews: 2800,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Elgandal_Fort.jpg",
    description: "A medieval fort perched on a 200-feet high rocky hill by the Manair River. Once a stronghold of the Kakatiya, Vijayanagara, and Mughal dynasties.",
    timings: "10:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 18.4386, lng: 79.1469,
    highlights: ["200ft Rock Hill", "Manair River Views", "Multiple Dynasty History"],
  },

  // ── ADILABAD ──────────────────────────────────────────────
  {
    id: "p017", name: "Kuntala Waterfall", district: "Adilabad", category: "Nature",
    rating: 4.6, reviews: 6800, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Kuntala-waterfalls1.jpg",
    description: "Telangana's highest and most spectacular waterfall, plunging 147 feet through lush forest. Located in Sahyadri range, it's most magnificent during and after monsoons.",
    timings: "7:00 AM – 5:30 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 19.5458, lng: 78.4726,
    highlights: ["147 Feet Drop", "Highest in Telangana", "Rainforest Setting", "Tribal Villages Nearby"],
  },
  {
    id: "p018", name: "Basar Saraswati Temple", district: "Nizamabad", category: "Temples",
    rating: 4.7, reviews: 13500, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Basar_Temple_view_02.jpg",
    description: "One of only two Saraswati temples in India, on the banks of the Godavari. Thousands visit for Vidyarambham — the sacred ceremony of initiating children into learning.",
    timings: "5:30 AM – 8:30 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.8702, lng: 77.9739,
    highlights: ["One of Two Saraswati Temples", "Vidyarambham Ceremony", "Godavari Riverside"],
  },

  // ── MEDAK ─────────────────────────────────────────────────
  {
    id: "p019", name: "Medak Cathedral", district: "Medak", category: "Heritage",
    rating: 4.5, reviews: 5600,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/db/Medak-church.png",
    description: "One of the largest churches in Asia, this Gothic-style cathedral was built between 1914 and 1924. It can accommodate 5,000 worshippers and features stunning German stained-glass windows.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.8382, lng: 78.2616,
    vrVideoId: "VeBoMJ3w0Ss",
    highlights: ["Largest in Asia", "Gothic Architecture", "German Stained Glass", "1914 Historic Build"],
  },
  {
    id: "p020", name: "Medak Fort", district: "Medak", category: "Heritage",
    rating: 3.9, reviews: 2100,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/92/Medak_Fort_by_Varsha_Bhargavi_Kondapalli_02.jpg",
    description: "A hilltop fort offering commanding views of the surrounding area. The fort has compounds, palaces, and a mosque within its ancient walls.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 18.0506, lng: 78.2626,
    highlights: ["Hilltop Views", "Ancient Mosque", "Palace Ruins"],
  },

  // ── NAGARKURNOOL ──────────────────────────────────────────
  {
    id: "p021", name: "Srisailam Temple", district: "Nagarkurnool", category: "Temples",
    rating: 4.8, reviews: 24000, isPopular: true,
    image: "https://media.holidify.com/images/cmsuploads/compressed/pexels-sanjay-bolade-1583098-30373182_20250207154356.jpg",
    description: "One of India's 12 Jyotirlingas and 18 Shakti Peethas on the banks of Krishna river. The Mallikarjuna Swamy temple has been visited by Sri Adi Shankaracharya himself.",
    timings: "5:30 AM – 10:00 PM", estimatedPrice: 0, entryFee: "Free (₹100 for special darshan)",
    lat: 16.0727, lng: 78.868,
    highlights: ["12 Jyotirlingas", "18 Shakti Peethas", "Krishna Riverside", "Nagarjuna Sagar Dam Nearby"],
  },
  {
    id: "p022", name: "Nagarjuna Sagar Dam", district: "Nalgonda", category: "Nature",
    rating: 4.3, reviews: 8700,
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c9/NagarjunaSagarDam.JPG",
    description: "One of the world's largest masonry dams, forming a vast reservoir. The area also hosts Nagarjunakonda, a submerged ancient Buddhist civilization.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 16.5749, lng: 79.3129,
    vrVideoId: "iHkQjaPx9tc",
    highlights: ["World's Largest Masonry Dam", "Buddhist Museum Island", "Boat Service", "Etchamana Bird Sanctuary"],
  },

  // ── NALGONDA ──────────────────────────────────────────────
  {
    id: "p023", name: "Nagarjunakonda Island", district: "Nalgonda", category: "Heritage",
    rating: 4.4, reviews: 5200,
    image: "https://3.imimg.com/data3/PS/YR/MY-3307545/nagarjunakonda-island-250x250.jpg",
    description: "An island museum in the Nagarjuna Sagar reservoir that houses remnants of an ancient Buddhist civilization. A boat ride transports you to a world-class submerged archaeological site.",
    timings: "9:00 AM – 5:00 PM (Closed Mondays)", estimatedPrice: 0, entryFee: "₹10 (Boat Extra)",
    lat: 16.5191, lng: 79.2745,
    highlights: ["Ancient Buddhist Ruins", "Boat Ride Access Only", "Museum of Artifacts"],
  },

  // ── MAHABUBNAGAR ──────────────────────────────────────────
  {
    id: "p024", name: "Pillala Marri Banyan Tree", district: "Mahabubnagar", category: "Nature",
    rating: 4.5, reviews: 6900,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Pillalamarry_20.JPG",
    description: "One of the largest banyan trees in the world, covering over 3 acres. Its aerial roots have grown so thick they look like a small forest — also known as the 'Town Banyan'.",
    timings: "6:00 AM – 7:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 16.7339, lng: 78.0,
    highlights: ["3 Acres Coverage", "500+ Years Old", "Aerial Root Forest", "Street Market"],
  },

  // ── KHAMMAM ────────────────────────────────────────────────
  {
    id: "p025", name: "Khammam Fort", district: "Khammam", category: "Heritage",
    rating: 4.0, reviews: 3100,
    image: "https://www.trawell.in/admin/images/upload/497306867Khammam_Fort_Main.jpg",
    description: "A historic fort on a rocky hill in the heart of Khammam town. The fort served as a military stronghold for the Kakatiyas and later the Nizams.",
    timings: "10:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹5",
    lat: 17.2473, lng: 80.1514,
    highlights: ["Hilltop Fort", "Kakatiya History", "Town Views"],
  },

  // ── NIRMAL ─────────────────────────────────────────────────
  {
    id: "p026", name: "Nirmal Toys Market", district: "Nirmal", category: "Market",
    rating: 4.2, reviews: 4400,
    image: "https://curlytales.com/wp-content/uploads/2023/11/nirmal-1280x720.jpg",
    description: "A GI-tagged craft tradition famous for intricately painted wooden toys and furniture blessed by the 17th-century craftsmen lineage. The unique Nirmal art uses natural dyes.",
    timings: "9:00 AM – 7:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 19.0975, lng: 78.3386,
    highlights: ["GI-Tagged Craft", "Hand-painted Toys", "Natural Dye Art", "Unique to Telangana"],
  },

  // ── JAYASHANKAR / MULUGU ──────────────────────────────────
  {
    id: "p027", name: "Medaram Jatara Site", district: "Mulugu", category: "Festivals",
    rating: 4.7, reviews: 9800,
    image: "https://medaramjathara.com/assets/img/home/day-2-bg-overlay.jpg",
    description: "The world's largest tribal fair, held biennially in February in the forests of Eturnagaram. Over 1 crore devotees gather to worship the tribal goddesses Sammakka and Saralamma.",
    timings: "Open During Festival (Feb)", estimatedPrice: 0, entryFee: "Free",
    lat: 18.2248, lng: 80.1714,
    highlights: ["World's Largest Tribal Fair", "1 Crore Devotees", "Sammakka Saralamma", "Biennial Event"],
  },
  {
    id: "p028", name: "Eturnagaram Wildlife Sanctuary", district: "Mulugu", category: "Nature",
    rating: 4.3, reviews: 3500,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Forest_at_Chintoor_in_Khammam_district%2C_Andhra_Pradesh.JPG",
    description: "A dense forested reserve near the Godavari river harboring tigers, leopards, wild boars, and rich avifauna. Part of the wider Pranahita wildlife zone.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹50",
    lat: 18.3, lng: 80.0,
    highlights: ["Tigers & Leopards", "Godavari Riverside", "Dense Forest Trails", "Bird Watching"],
  },

  // ── SANGAREDDY ────────────────────────────────────────────
  {
    id: "p029", name: "Sanghi Temple", district: "Ranga Reddy", category: "Temples",
    rating: 4.5, reviews: 8100,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Sanghi_Temple%2C_Hyderabad.jpg",
    description: "A modern spiritual complex spread over 150 acres with stunning white marble temples dedicated to the Venkateswara and Sangameswara deities atop Paravathagiris hill.",
    timings: "6:00 AM – 8:30 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.1742, lng: 78.1919,
    highlights: ["150 Acre Complex", "White Marble Temples", "Multiple Deities", "Hilltop Location"],
  },

  // ── FOOD EXPERIENCES ──────────────────────────────────────
  {
    id: "p030", name: "Hyderabadi Biryani Trail", district: "Hyderabad", category: "Food",
    rating: 4.9, reviews: 35000, isPopular: true,
    image: "https://th-i.thgim.com/public/incoming/73nup2/article70619271.ece/alternates/FREE_1200/Mutton%20Biriani.JPG",
    description: "Explore the legendary Hyderabadi Dum Biryani experience across iconic restaurants like Paradise, Bawarchi, and Shah Ghouse. A UNESCO-recognized culinary heritage.",
    timings: "11:00 AM – 11:00 PM", estimatedPrice: 200, entryFee: "From ₹200",
    lat: 17.3952, lng: 78.4881,
    highlights: ["Paradise Biryani", "Bawarchi Restaurant", "Shah Ghouse", "Authentic Dum Cooking"],
  },
  {
    id: "p031", name: "Laad Bazaar", district: "Hyderabad", category: "Market",
    rating: 4.4, reviews: 12000,
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjCy-SdT66E-neE_Ysm0rJIbX0KDmJ7Qz9Gef59vwimlQfg0uTYP7bCbFpuANNVbBvCrpcTIyz4ARmnN_Vk1N5mEyfjEAJaBXQ8Pd1_stBdnNA3w9ClOV7u6DEKlsGc4_kPnaQXIszmWaY/s1600/123.JPG",
    description: "A historic 400-year-old market famous for glass bangles, pearls, and Hyderabadi jewelry. The ultimate bangle shopping experience in India, right next to Charminar.",
    timings: "11:00 AM – 9:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.362, lng: 78.476,
    highlights: ["Glass Bangles", "Pearl Jewelry", "400-Year History", "Charminar Backdrop"],
  },
  {
    id: "p032", name: "Ananthagiri Hills", district: "Vikarabad", category: "Nature",
    rating: 4.5, reviews: 7500, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Ananthagiri_Hills.JPG",
    description: "A serene hill resort 90km from Hyderabad, covered in dense forests and coffee plantations. A weekend escape with waterfalls, trekking, and misty views.",
    timings: "Open All Year", estimatedPrice: 0, entryFee: "Free",
    lat: 17.4086, lng: 77.9087,
    highlights: ["Coffee Plantations", "Forest Trekking", "Anantha Padmanabha Temple", "Weekend Escape"],
  },
  {
    id: "p033", name: "Bhongir Fort", district: "Yadadri Bhuvanagiri", category: "Heritage",
    rating: 4.3, reviews: 4700,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Bhongir_Fort_Royal_gate.jpg",
    description: "A massive 10th-century fortress built on an isolated mono-rock hill. The unique architectural feat required no mortar for its construction — a masterpiece of ancient engineering.",
    timings: "8:00 AM – 5:30 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 17.5108, lng: 78.8903,
    highlights: ["Mono-Rock Construction", "10th Century Engineering", "Panoramic Views", "Rock Climbing"],
  },
  {
    id: "p034", name: "Pochampally Ikat Village", district: "Suryapet", category: "Market",
    rating: 4.6, reviews: 5200,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/32/Bhoodan_pochampally.jpg",
    description: "A GI-tagged weaving village famous for the Ikat silk sarees, where threads are dyed before weaving creates geometric designs. A UNESCO cultural heritage and India's best textile tradition.",
    timings: "9:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.3458, lng: 79.1236,
    highlights: ["GI-Tagged Ikat Sarees", "UNESCO Heritage", "Live Weaving Demos", "Direct from Weavers"],
  },
  {
    id: "p035", name: "Kakatiya Musical Garden", district: "Hanamkonda", category: "Nature",
    rating: 4.1, reviews: 6200,
    image: "https://warangaltourism.in/images/places-to-visit-warangal/headers/kakatiya-rock-garden-warangal-tourism-entry-fee-timings-holidays-reviews-header.jpg",
    description: "A beautifully landscaped garden complex with musical fountains, amusement rides, and statues themed around Kakatiya dynasty culture and heritage.",
    timings: "9:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 17.9784, lng: 79.5908,
    highlights: ["Musical Fountains", "Cultural Statues", "Evening Light Shows", "Family Activity"],
  },

  {
    id: "p037", name: "Kaleshwaram Temple", district: "Mancherial", category: "Temples",
    rating: 4.6, reviews: 7900, isPopular: true,
    image: "https://hindupost.in/wp-content/uploads/2023/03/Kaleshwara-Mukteshwara-Swamy-Temple-696x391.png",
    description: "A magnificent temple at the Godavari-Pranahita confluence dedicated to Lord Shiva and Parvati. One of the 18 Shaktipeethas and a major pilgrimage destination in Telangana.",
    timings: "5:00 AM – 10:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.8055, lng: 79.9086,
    highlights: ["River Confluence Site", "Shaktipeetha", "Godavari Boat Crossing", "Ancient Cave Shrines"],
  },
  {
    id: "p038", name: "Nizam's Museum", district: "Hyderabad", category: "Heritage",
    rating: 4.3, reviews: 5100,
    image: "https://ghumakkadi.com/media/the-nizams-museum-hyderabad_39379_600x400.webp",
    description: "India's only Nizam memorabilia museum inside the Purani Haveli palace, showcasing the world's longest wardrobe, silver furniture, and the Nizam's personal royal effects.",
    timings: "10:00 AM – 5:00 PM (Closed Fridays)", estimatedPrice: 0, entryFee: "₹100",
    lat: 17.3719, lng: 78.4776,
    highlights: ["World's Longest Wardrobe", "Silver Furniture", "Purani Haveli Palace", "Nizam's Crown Jewels"],
  },
  {
    id: "p039", name: "Taramati Baradari", district: "Hyderabad", category: "Heritage",
    rating: 4.4, reviews: 4300,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Taramati-Baradari.jpg",
    description: "A 17th-century Qutb Shahi era performance hall with incredible acoustics set in picturesque surroundings near Ibrahim Bagh. Now used as a premier open-air cultural venue.",
    timings: "10:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹25",
    lat: 17.3414, lng: 78.4092,
    highlights: ["17th Century Arts Hall", "Remarkable Acoustics", "Cultural Events", "Qutb Shahi Era"],
  },
  {
    id: "p040", name: "Mecca Masjid", district: "Hyderabad", category: "Heritage",
    rating: 4.6, reviews: 9200,
    image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Mecca_Masjid_Hyderabad.JPG",
    description: "One of the largest and oldest mosques in India, built between 1617 and 1694 by the Qutb Shahi dynasty. The mosque gets its name from bricks made of soil from Mecca.",
    timings: "4:00 AM – 9:30 PM (Closed during prayer times)", estimatedPrice: 0, entryFee: "Free",
    lat: 17.3604, lng: 78.4736,
    highlights: ["1617 AD Construction", "Mecca Soil Bricks", "3000 Worshipper Capacity", "Next to Charminar"],
  },

  // ── KARIMNAGAR ─────────────────────────────────────────────────────────────
  {
    id: "p041", name: "Kondagattu Anjaneya Temple", district: "Jagtial", category: "Temples",
    rating: 4.6, reviews: 11000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Kondagattu_temple_near_Karimnagar%2C_India.jpg",
    description: "A revered hilltop Hanuman temple in Jagtial district, visited by millions annually. Pilgrims climb 500+ steps through lush green hills to seek blessings.",
    timings: "5:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.7921, lng: 79.1127,
    highlights: ["500+ Steps Climb", "Hilltop Panorama", "Annual Fair", "Lord Hanuman Shrine"],
  },
  {
    id: "p042", name: "Ramagiri Fort", district: "Karimnagar", category: "Heritage",
    rating: 3.9, reviews: 1800,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Ramagiri_Fort.jpg",
    description: "A historic fortress perched on a rocky hill in Karimnagar, offering a glimpse into the region's medieval past with ruins of temples and watchtowers.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.2588, lng: 79.1296,
    highlights: ["Medieval Ruins", "Rocky Hill", "Panoramic Views"],
  },
  {
    id: "p043", name: "Vemulawada Temple", district: "Rajanna Sircilla", category: "Temples",
    rating: 4.7, reviews: 18000, isPopular: true,
    image: "https://www.trawell.in/admin/images/upload/224164711Vemulawada_RajaRajeshwara_Temple_Main.jpg",
    description: "The famous Sri Raja Rajeswara Swamy temple, nicknamed 'Dakshina Kashi'. One of the most visited Shiva temples in Telangana attracting lakhs every Shivaratri.",
    timings: "5:00 AM – 9:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.4690, lng: 78.8690,
    highlights: ["Dakshina Kashi", "Sri Rajeswara Swamy", "Maha Shivaratri Fair", "Ancient Architecture"],
  },
  {
    id: "p044", name: "Siddheswara Temple Karimnagar", district: "Karimnagar", category: "Temples",
    rating: 4.3, reviews: 5200,
    image: "https://media-cdn.tripadvisor.com/media/photo-s/13/da/71/59/siddeswara-temple.jpg",
    description: "A tranquil island temple dedicated to Lord Shiva, situated in the middle of the Manair River. Accessible by boat, the setting is incredibly scenic.",
    timings: "6:00 AM – 7:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.4386, lng: 79.1310,
    highlights: ["Island Temple", "Manair River", "Boat Access", "Scenic Beauty"],
  },

  // ── ADILABAD ────────────────────────────────────────────────────────────────
  {
    id: "p045", name: "Kawal Wildlife Sanctuary", district: "Adilabad", category: "Nature",
    rating: 4.3, reviews: 3400, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Kawal_tiger_reserve.jpg",
    description: "One of Telangana's primary Tiger Reserves, home to tigers, leopards, wild dogs, and over 200 bird species. India's central forest corridor runs through it.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹50",
    lat: 19.2740, lng: 78.9140,
    highlights: ["Tiger Reserve", "200+ Bird Species", "Jeep Safari", "Dense Teak Forest"],
  },
  {
    id: "p046", name: "Jainath Temple", district: "Adilabad", category: "Temples",
    rating: 4.1, reviews: 2800,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/08/14/ee/b8/jainath-temple.jpg?w=900&h=900&s=1",
    description: "An ancient Jain temple complex with richly carved sculptures from the 11th century Rashtrakuta era, a rare archaeological gem in northern Telangana.",
    timings: "8:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 19.4490, lng: 78.1660,
    highlights: ["11th Century Temple", "Rashtrakuta Architecture", "Jain Sculptures"],
  },
  {
    id: "p047", name: "Mahadev Waterfalls", district: "Adilabad", category: "Nature",
    rating: 4.4, reviews: 4100,
    image: "https://content.jdmagicbox.com/v2/comp/vidisha/k8/9999p7592.7592.240926110715.g6k8/catalogue/mahadev-pani-waterfall-vidisha-tourist-attraction-85h2yuzxcw.jpg",
    description: "A spectacular 30-foot waterfall hidden deep in tribal forests near Adilabad. The fall merges into a scenic pool surrounded by biodiversity.",
    timings: "7:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 19.7240, lng: 78.5310,
    highlights: ["30ft Waterfall", "Natural Pool", "Tribal Forest", "Wildlife Sightings"],
  },

  // ── WARANGAL ────────────────────────────────────────────────────────────────
  {
    id: "p048", name: "Pakhal Lake", district: "Warangal", category: "Nature",
    rating: 4.4, reviews: 5700,
    image: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Pakhal_Lake_Telangana.jpg",
    description: "A vast scenic lake built by the Kakatiya dynasty in the 13th century, now a wildlife sanctuary. Surrounded by lush forests with crocodiles and migratory birds.",
    timings: "7:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 18.0893, lng: 80.0200,
    highlights: ["Kakatiya Era Lake", "Wildlife Sanctuary", "Boat Rides", "Migratory Birds"],
  },
  {
    id: "p050", name: "Warangal Heritage Museum", district: "Hanamkonda", category: "Heritage",
    rating: 4.0, reviews: 2200,
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/WarangalMontage.jpg",
    description: "A curated museum showcasing the magnificent Kakatiya sculptures, coins, and artifacts discovered at Warangal Fort and surrounding archaeological sites.",
    timings: "10:00 AM – 5:00 PM (Closed Mon)", estimatedPrice: 0, entryFee: "₹10",
    lat: 18.0096, lng: 79.5653,
    highlights: ["Kakatiya Artifacts", "Ancient Sculptures", "Archaeological Finds", "Numismatic Collection"],
  },

  // ── NALGONDA ──────────────────────────────────────────────────────────────
  {
    id: "p051", name: "Kolanupaka Jain Temple", district: "Yadadri Bhuvanagiri", category: "Temples",
    rating: 4.5, reviews: 6700,
    image: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Jain_temple_warangal.jpg",
    description: "A magnificent 1000-year-old Jain temple with intricate stone sculptures. One of the 16 sacred Jain Athishayakshetras with a rare emerald Mahavira idol.",
    timings: "6:00 AM – 7:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.5480, lng: 79.0350,
    highlights: ["1000-Year-Old Temple", "Emerald Mahavira Idol", "Jain Pilgrimage Site", "Stone Carvings"],
  },
  {
    id: "p052", name: "Rachakonda Fort", district: "Nalgonda", category: "Heritage",
    rating: 3.8, reviews: 2100,
    image: "https://upload.wikimedia.org/wikipedia/commons/7/70/Main_entrance_in_south.JPG",
    description: "A 14th-century fortress capital of the Rachakonda dynasty surrounded by lush greenery and forests. Contains hidden chambers, temples, and well-preserved walls.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.2850, lng: 79.3140,
    highlights: ["14th Century Capital", "Hidden Chambers", "Forest Setting", "Temple Ruins"],
  },
  {
    id: "p053", name: "Nagarjuna Sagar Viewpoint", district: "Nalgonda", category: "Nature",
    rating: 4.2, reviews: 6500,
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/nagarjuna-sagar-dam-hyderabad-telangana-4-musthead-hero?qlt=82&ts=1742169873596",
    description: "Panoramic viewpoint of the Nagarjuna Sagar Dam and its vast backwaters. The spectacular view at sunrise is a must-see for nature photographers.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 16.5741, lng: 79.3130,
    highlights: ["Dam Panorama", "Sunrise Views", "Photography Spot", "Vast Reservoir"],
  },

  // ── MAHABUBNAGAR ──────────────────────────────────────────────────────────
  {
    id: "p054", name: "Koilsagar Dam", district: "Wanaparthy", category: "Nature",
    rating: 4.1, reviews: 3300,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/33/Koilsagar_project.jpg",
    description: "A picturesque reservoir nestled amid hillocks of Nallamala range, famous for its scenic beauty and the ancient Keshavaswamy temple on an island within.",
    timings: "7:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 16.3480, lng: 78.0970,
    highlights: ["Nallamala Hills", "Island Temple", "Serene Reservoir", "Weekend Picnic Spot"],
  },
  {
    id: "p055", name: "Alampur Navabrahma Temples", district: "Jogulamba Gadwal", category: "Temples",
    rating: 4.6, reviews: 7200, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/31/Alampur_India_%285%29.JPG",
    description: "A group of 9 early Chalukyan temple shrines on the banks of Tungabhadra. One of the 18 Shakti Peethas — the Jogulamba temple is among the most revered.",
    timings: "6:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 15.8910, lng: 78.1260,
    highlights: ["18 Shakti Peethas", "Early Chalukyan Art", "9 Navabrahma Temples", "Tungabhadra Riverside"],
  },
  {
    id: "p056", name: "Domakonda Fort", district: "Kamareddy", category: "Heritage",
    rating: 3.8, reviews: 1900,
    image: "https://holaciti.com/assets/place/1767600373place.webp",
    description: "A 17th-century hilltop palace-fort with seven gateways and elaborate architecture. Known for its unique blend of Rajput and Nizam-era styles.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 18.2270, lng: 78.2230,
    highlights: ["7 Gateways", "Hilltop Palace", "Indo-Rajput Style", "Panoramic Views"],
  },

  // ── KHAMMAM ───────────────────────────────────────────────────────────────
  {
    id: "p057", name: "Kinnerasani Wildlife Sanctuary", district: "Khammam", category: "Nature",
    rating: 4.3, reviews: 3700, isPopular: true,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/0b/1c/e0/kinnerasani-dam.jpg?w=900&h=500&s=1",
    description: "A renowned wildlife reserve on the banks of Kinnerasani River, hosting leopards, sloth bears, jackals, and diverse birdlife in thick teak forests.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 17.6450, lng: 80.3810,
    highlights: ["Leopards & Sloth Bears", "Teak Forests", "Kinnerasani River", "Boating"],
  },
  {
    id: "p058", name: "Parnasala", district: "Bhadradri Kothagudem", category: "Temples",
    rating: 4.4, reviews: 5100,
    image: "https://upload.wikimedia.org/wikipedia/commons/4/49/View_of_Parnasala_in_Khammam_District.JPG",
    description: "A forest hermitage on the banks of Godavari associated with Lord Rama's exile. Believed to be the spot where Sita was abducted by Ravana in the Ramayana.",
    timings: "5:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.6550, lng: 80.9110,
    highlights: ["Ramayana Heritage Site", "Godavari Ghat", "Forest Hermitage", "Ancient Shrines"],
  },

  // ── NIZAMABAD ────────────────────────────────────────────────────────────
  {
    id: "p059", name: "Nizam Sugar Factory", district: "Nizamabad", category: "Heritage",
    rating: 3.7, reviews: 1500,
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Logo_NSF.jpg",
    description: "The historical Nizam Sugar Factory established in 1937, a heritage industrial landmark that once produced a third of Hyderabad State's sugar requirements.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹5",
    lat: 18.6700, lng: 78.1000,
    highlights: ["1937 Heritage Factory", "Industrial History", "Nizam Era Legacy"],
  },
  {
    id: "p060", name: "Sri Rama Sagar Project", district: "Nizamabad", category: "Nature",
    rating: 4.0, reviews: 4200,
    image: "https://indiano.travel/wp-content/uploads/2022/06/White-Slate-Grey-Company-Dynamic-Neons-Company-Website-1590-%C3%97-1050-px-1060-%C3%97-700-px-1060-%C3%97-700-px-1590-%C3%97-1050-px-1060-%C3%97-700-px-1590-%C3%97-1050-px-1590-%C3%97-1050-px-1060-%C3%97-700-px-1060-%C3%97-700-px-1590-%C3%97-3-1.jpg",
    description: "Also called Pochampadu Project, one of the largest irrigation reservoirs in Telangana. A bird-watching paradise attracting flamingos and migratory species.",
    timings: "Open 24 Hours", estimatedPrice: 0, entryFee: "Free",
    lat: 18.7580, lng: 78.3740,
    highlights: ["Flamingo Sightings", "Migratory Birds", "Vast Reservoir", "Photography Spot"],
  },

  // ── SIDDIPET ──────────────────────────────────────────────────────────────
  {
    id: "p061", name: "Ekalavya Tribal Museum", district: "Siddipet", category: "Heritage",
    rating: 4.0, reviews: 1800,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/Kurukh_dance_of_Oraons_.jpg",
    description: "A rare museum dedicated to tribal communities of Telangana showcasing their art, weaving, folklore, and traditional lifestyles across multiple galleries.",
    timings: "10:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 18.1010, lng: 78.8530,
    highlights: ["Tribal Art Gallery", "Folklore Documentation", "Handicraft Collections", "Educational Exhibits"],
  },
  {
    id: "p062", name: "Mallanna Sagar Reservoir", district: "Siddipet", category: "Nature",
    rating: 4.2, reviews: 3500,
    image: "https://upload.wikimedia.org/wikipedia/commons/4/43/Lakshmi_pumphouse_aerial_view.png",
    description: "The massive reservoir built as part of Kaleshwaram Lift Irrigation Project — the world's largest multi-stage lift irrigation project. A spectacular engineering feat.",
    timings: "Open 24 Hours", estimatedPrice: 0, entryFee: "Free",
    lat: 18.0240, lng: 78.8900,
    highlights: ["Kaleshwaram Irrigation", "World Record Engineering", "Vast Backwaters", "Scenic Sunsets"],
  },

  // ── MEDCHAL / RANGA REDDY ──────────────────────────────────────────────────
  {
    id: "p063", name: "Chilkur Balaji Temple", district: "Ranga Reddy", category: "Temples",
    rating: 4.6, reviews: 16000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/en/a/a8/Venkatesa.JPG",
    description: "The famous 'VISA Balaji' temple where devotees seek blessings for overseas visa approvals. One of the oldest Vaishnava temples in Telangana at Chilkur village.",
    timings: "5:30 AM – 8:30 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.3043, lng: 78.3400,
    highlights: ["Visa Balaji Fame", "5th Century Temple", "Circumambulation Vow", "Osmansagar Nearby"],
  },
  {
    id: "p064", name: "Osmansagar Lake", district: "Ranga Reddy", category: "Nature",
    rating: 4.2, reviews: 9500,
    image: "https://upload.wikimedia.org/wikipedia/commons/0/09/Gandipet.jpg",
    description: "A scenic reservoir on the Musi River built by the last Nizam to protect Hyderabad from floods. A favorite picnic destination with lush surroundings.",
    timings: "6:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 17.3710, lng: 78.3210,
    highlights: ["Musi River Reservoir", "Nizam-Era Dam", "Bird Watching", "Sunset Views"],
  },
  {
    id: "p065", name: "Shamirpet Lake", district: "Medchal-Malkajgiri", category: "Nature",
    rating: 4.1, reviews: 7200,
    image: "https://upload.wikimedia.org/wikipedia/commons/0/06/Shamirpet_Lake_near_Hyderabad_W_IMG_7627.jpg",
    description: "A peaceful lake with a crocodile breeding centre, deer park, and lush garden surroundings. Part of the scenic Shamirpet Wildlife complex near Hyderabad.",
    timings: "8:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 17.6100, lng: 78.5710,
    highlights: ["Crocodile Centre", "Deer Park", "Picnic Lawns", "Boating"],
  },

  // ── SANGAREDDY ─────────────────────────────────────────────────────────────
  {
    id: "p066", name: "Ameenpur Lake", district: "Sangareddy", category: "Nature",
    rating: 4.3, reviews: 5600,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/PXL_20250202_122550073~2.jpg",
    description: "India's first Urban Ramsar Wetland and Biodiversity Heritage Site in Hyderabad city limits. A flamingo haven attracting hundreds of species of birds.",
    timings: "Open 24 Hours", estimatedPrice: 0, entryFee: "Free",
    lat: 17.4910, lng: 78.2730,
    highlights: ["Ramsar Wetland", "Flamingo Season", "First Urban Heritage Site", "150+ Bird Species"],
  },

  // ── PEDDAPALLI ─────────────────────────────────────────────────────────────
  {
    id: "p067", name: "Dharmapuri Temple", district: "Jagtial", category: "Temples",
    rating: 4.5, reviews: 9200,
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Lakshmi_Narasimha_Swamy_temple%2C_Dharmapuri_Telangana_-_02.jpg",
    description: "A sacred Lakshmi Narasimha Swamy temple on the banks of Godavari. A boat service from nearby Ramagiri takes pilgrims across the scenic river to the temple.",
    timings: "5:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.8650, lng: 79.4700,
    highlights: ["Godavari Ghat", "Boat Access", "Vaishnavite Pilgrimage", "Ancient Shrine"],
  },

  // ── MAHABUBABAD ────────────────────────────────────────────────────────────
  {
    id: "p068", name: "Laknavaram Lake", district: "Mulugu", category: "Nature",
    rating: 4.5, reviews: 6700, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/0/01/Laknavaram_Hanging_Bridge_05.jpg",
    description: "A pristine forest lake with a rope bridge and island picnic spots. One of Telangana's most photogenic travel destinations surrounded by forest.",
    timings: "7:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 18.0580, lng: 80.2450,
    highlights: ["Iconic Rope Bridge", "Island Boating", "Forest Ecosystem", "Camping Spots"],
  },
  {
    id: "p069", name: "Bogatha Waterfall", district: "Mulugu", category: "Nature",
    rating: 4.5, reviews: 4800, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Bogatha_Water_Falls.png",
    description: "Called 'Niagara of Telangana', this surging waterfall in Mulugu descends dramatically into a forest pool. Stunning during and after the monsoon season.",
    timings: "7:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 18.1600, lng: 80.4830,
    highlights: ["Niagara of Telangana", "Monsoon Spectacle", "Forest Trekking", "Natural Pool"],
  },

  // ── VIKARABAD ──────────────────────────────────────────────────────────────
  {
    id: "p070", name: "Kotepally Reservoir", district: "Vikarabad", category: "Nature",
    rating: 4.0, reviews: 2900,
    image: "https://evengsan.wordpress.com/wp-content/uploads/2016/09/img_4729.jpg",
    description: "A scenic reservoir in the Ananthagiri forest zone. Surrounded by dense greenery, it reflects the forested hills beautifully and is perfect for picnics.",
    timings: "Open All Year", estimatedPrice: 0, entryFee: "Free",
    lat: 17.3300, lng: 77.8900,
    highlights: ["Forest Reflection", "Hilltop Views", "Nature Walks", "Coffee Estate Access"],
  },
  // ── WANAPARTHY ─────────────────────────────────────────────────────────────
  {
    id: "p072", name: "Wanaparthy Palace", district: "Wanaparthy", category: "Heritage",
    rating: 4.0, reviews: 2400,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Wanaparthy_palace.JPG",
    description: "A regal 19th-century palace of the Wanaparthy Samasthanam with an eclectic Indo-Saracenic architecture, set in scenic gardens.",
    timings: "10:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹20",
    lat: 16.3640, lng: 78.0560,
    highlights: ["19th Century Palace", "Indo-Saracenic Architecture", "Heritage Gardens", "Royal History"],
  },

  // ── NARAYANPET ─────────────────────────────────────────────────────────────
  {
    id: "p073", name: "Narayanpet Handloom Sarees", district: "Narayanpet", category: "Market",
    rating: 4.4, reviews: 3800,
    image: "https://shop.gaatha.com/image/catalog/Poodur-Shrinivas/15_02_2024/09-narayanpet-cotton-saree-(7).jpg",
    description: "GI-tagged Narayanpet sarees with distinctive cotton-silk blend and geometric border designs. A living craft tradition passed down across generations of weavers.",
    timings: "9:00 AM – 7:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 16.7440, lng: 77.4990,
    highlights: ["GI-Tagged Sarees", "Cotton-Silk Blend", "Geometric Borders", "Weaver Cooperatives"],
  },

  // ── KOMARAM BHEEM ──────────────────────────────────────────────────────────
  {
    id: "p074", name: "Komaram Bheem Reserve Forest", district: "Komaram Bheem Asifabad", category: "Nature",
    rating: 4.4, reviews: 3100,
    image: "https://tourism.telangana.gov.in/storage/app/media/KAWAL%20TIGER%20RESERVE%20-%201.jpg",
    description: "Named after the legendary Gond tribal leader, this forest area is ecologically rich and culturally significant. The tribal heritage and biodiversity make it unique.",
    timings: "6:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 19.6040, lng: 79.5680,
    highlights: ["Tribal Heritage", "Gond Culture", "Biodiversity Reserve", "Tribal Village Stay"],
  },
  {
    id: "p075", name: "Jannaram Wildlife Sanctuary", district: "Mancherial", category: "Nature",
    rating: 4.2, reviews: 2700,
    image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhUBp_prIiQo_etu-LjHDBsXEAAgzVAxSG1R8MSc9bBNJjq9Ohcf0VPF5SJqzfYN70j2AsewJMWk6N2lqR6ZXw96n4bdgyozNFs6aLKklHdjCcLRsznHNsnh9wooLerXOBJwD5McdJ0TXQ/w1200-h630-p-k-no-nu/kawal-wildlife-sanctuary.jpg",
    description: "A picturesque sanctuary in Mancherial that shelters deer, wild boar, and diverse birdlife. Scenic rock formations and forest trails make it a trekker's delight.",
    timings: "6:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 19.0740, lng: 79.5930,
    highlights: ["Deer & Wild Boar", "Rock Formations", "Forest Trails", "Wildlife Photography"],
  },

  // ── JANGAON ────────────────────────────────────────────────────────────────
  {
    id: "p076", name: "Jangaon Fort", district: "Jangaon", category: "Heritage",
    rating: 3.8, reviews: 1400,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/50/Khilashapur_Sardrar_Sarvai_Papanna_Goud_Fort.jpg",
    description: "A historical fort site in Jangaon town with remnants of ancient walls and bastions from the Kakatiya period. The fort overlooks the town and surrounding plains.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.7268, lng: 79.1525,
    highlights: ["Kakatiya Remnants", "Town Views", "Historical Walls", "Photography"],
  },
  {
    id: "p077", name: "Devaruppula Temple", district: "Jangaon", category: "Temples",
    rating: 4.2, reviews: 3500,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/53/View_of_Hanumakonda_1.jpg",
    description: "A serene and ancient Mallikarjuna Swamy (Shiva) temple near Jangaon, situated beside a sacred tank. Popular with devotees during Maha Shivaratri.",
    timings: "6:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.6921, lng: 79.0880,
    highlights: ["Ancient Shiva Temple", "Sacred Tank", "Peaceful Surroundings", "Shivaratri Festival"],
  },

  // ── JAYASHANKAR BHUPALPALLY ─────────────────────────────────────────────────
  {
    id: "p080", name: "Sri Kaleshwara Mukteswara Temple", district: "Jayashankar Bhupalpally", category: "Temples",
    rating: 4.3, reviews: 4200,
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Kaleswaram.jpg",
    description: "Ancient Shiva temple at the origin point of the Godavari river in Telangana. The confluence of Godavari and Pranahita makes this spot spiritually significant.",
    timings: "5:30 AM – 8:30 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.8059, lng: 79.9154,
    highlights: ["Godavari Origin", "Pranahita Confluence", "Ancient Shrine", "Boat Crossing"],
  },

  // ── MAHABUBABAD ────────────────────────────────────────────────────────────
  
  

  // ── PEDDAPALLI ─────────────────────────────────────────────────────────────
  {
    id: "p083", name: "Godavari Pushkara Ghat Manthani", district: "Peddapalli", category: "Temples",
    rating: 4.3, reviews: 5700,
    image: "https://chalbanjare.com/crmnew/img_master/package/PushkarGhat_17722741390.webp",
    description: "The sacred Pushkara Ghat at Manthani, where thousands gather every 12 years for the Godavari Pushkaras. A site of immense religious significance in Telangana.",
    timings: "5:00 AM – 9:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.6510, lng: 79.6600,
    highlights: ["Sacred Pushkara Ghat", "Godavari Rituals", "12-Year Festival", "Riverside Temple"],
  },
  {
    id: "p084", name: "Ramagundam Industrial Heritage", district: "Peddapalli", category: "Heritage",
    rating: 3.9, reviews: 2300,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/NTPC_Ramagundam.jpg/1280px-NTPC_Ramagundam.jpg",
    description: "Ramagundam, one of India's major thermal power and fertilizer plant cities, also houses NTPC Power Plant that's open for guided industrial tourism visits.",
    timings: "9:00 AM – 4:00 PM (Guided Tours)", estimatedPrice: 0, entryFee: "Free",
    lat: 18.7541, lng: 79.9623,
    highlights: ["NTPC Power Plant", "Industrial Heritage", "Godavari Riverside", "Engineering Tourism"],
  },

  // ── NIRMAL ─────────────────────────────────────────────────────────────────
  {
    id: "p086", name: "Nizamsagar Dam", district: "Kamareddy", category: "Nature",
    rating: 4.0, reviews: 4800,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Nizam_Sagar%2CNizamabad.jpg",
    description: "Built in 1931 across the Manjeera River, this historic dam is one of Telangana's oldest irrigation projects. A popular picnic destination with scenic backwaters.",
    timings: "7:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹15",
    lat: 18.1530, lng: 77.9700,
    highlights: ["1931 Heritage Dam", "Manjeera River", "Vast Backwaters", "Bird Watching"],
  },

  // ── MEDCHAL-MALKAJGIRI ─────────────────────────────────────────────────────
  {
    id: "p087", name: "Keesaragutta Temple", district: "Medchal-Malkajgiri", category: "Temples",
    rating: 4.4, reviews: 12000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Temple_at_Keesaragutta%2C_AP_W_IMG_9127.jpg",
    description: "A popular Shiva temple atop Keesara Hill, attracting thousands during Maha Shivaratri. The temple is surrounded by beautiful gardens and terraced pathways.",
    timings: "6:00 AM – 8:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.5720, lng: 78.6250,
    highlights: ["Hilltop Shiva Temple", "Shivaratri Festival", "Terraced Gardens", "City Views"],
  },
  // ── SANGAREDDY ─────────────────────────────────────────────────────────────
  {
    id: "p089", name: "Manjeera Wildlife Sanctuary", district: "Sangareddy", category: "Nature",
    rating: 4.3, reviews: 4100,
    image: "https://upload.wikimedia.org/wikipedia/commons/2/24/Migratory_Birds_Manjira_Wildlife_Sanctuary.JPG",
    description: "India's freshwater crocodile sanctuary on the Manjeera River, home to mugger crocodiles, otters, and over 150 bird species. A unique riverside ecosystem.",
    timings: "6:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹30",
    lat: 17.9810, lng: 77.9810,
    highlights: ["Freshwater Crocodiles", "Rare Otters", "150+ Bird Species", "Boat Safari"],
  },
  // ── SIDDIPET ──────────────────────────────────────────────────────────────
  {
    id: "p091", name: "Kondapochamma Sagar Reservoir", district: "Siddipet", category: "Nature",
    rating: 4.3, reviews: 3900,
    image: "https://r2.community.samsung.com/t5/image/serverpage/image-id/3564850i7602DFD9F8B3B73C/image-size/large?v=v2&px=999",
    description: "One of the spectacular reservoirs under Kaleshwaram Lift Irrigation Scheme. A vast expanse of water surrounded by gentle hills, ideal for evening visits.",
    timings: "Open 24 Hours", estimatedPrice: 0, entryFee: "Free",
    lat: 18.0710, lng: 78.8280,
    highlights: ["Kaleshwaram Scheme", "Hilltop Views", "Vast Reservoir", "Photography"],
  },

  // ── VIKARABAD ──────────────────────────────────────────────────────────────
  
  // ── JOGULAMBA GADWAL ──────────────────────────────────────────────────────
  {
    id: "p096", name: "Gadwal Fort", district: "Jogulamba Gadwal", category: "Heritage",
    rating: 4.1, reviews: 2700,
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Chennakeshava_swamy_temple_in_Gadwal_Fort.jpg",
    description: "A well-preserved 18th-century fort of the Gadwal Kingdom, featuring ornate temples within its walls and beautifully carved gateways. A hidden architectural gem.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "₹10",
    lat: 16.2327, lng: 77.8119,
    highlights: ["18th Century Fort", "Temple Complex", "Ornate Gateways", "Gadwal Sarees"],
  },
  {
    id: "p097", name: "Somasila Reservoir", district: "Jogulamba Gadwal", category: "Nature",
    rating: 4.0, reviews: 3200,
    image: "https://assets.thehansindia.com/h-upload/2025/09/22/1587329-somasila.webp",
    description: "A vast scenic reservoir on the Krishna River near Gadwal. Surrounded by rocky outcrops and forests teeming with winter migratory birds.",
    timings: "Open All Year", estimatedPrice: 0, entryFee: "Free",
    lat: 16.1990, lng: 78.3210,
    highlights: ["Krishna River", "Migratory Birds", "Rocky Terrain", "Sunset Views"],
  },

  // ── MULUGU ─────────────────────────────────────────────────────────────────
  
  {
    id: "p099", name: "Sri Venkateswara Wildlife Sanctuary", district: "Mulugu", category: "Nature",
    rating: 4.3, reviews: 3200,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Sri_Venkateswara_National_Park_Tirumala_Hills_01.jpg",
    description: "A rich forest sanctuary in Mulugu bordering Chhattisgarh, housing tigers, leopards, and diverse endemic flora along Godavari's tributaries.",
    timings: "6:00 AM – 5:30 PM", estimatedPrice: 0, entryFee: "₹50",
    lat: 18.1954, lng: 80.2341,
    highlights: ["Tiger & Leopard Zone", "Endemic Flora", "Tribal Communities", "Godavari Tributaries"],
  },

  // ── NIRMAL ─────────────────────────────────────────────────────────────────
  {
    id: "p101", name: "Pocharam Wildlife Sanctuary", district: "Kamareddy", category: "Nature",
    rating: 4.2, reviews: 3600,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/A_view_from_Pocharam_Lake_with_Herons%2C_Egrets%2C_Openbills_etc_W_IMG_9727.jpg",
    description: "A wildlife sanctuary adjacent to the Pocharam reservoir with crocodiles, spotted deer, peacocks, and over 100 bird species in a scenic natural setting.",
    timings: "7:00 AM – 5:30 PM", estimatedPrice: 0, entryFee: "₹25",
    lat: 18.1127, lng: 78.1286,
    highlights: ["Spotted Deer & Peacocks", "100+ Bird Species", "Crocodile Habitat", "Reservoir Backdrop"],
  },
  

  // ── MAHABUBNAGAR ────────────────────────────────────────────────────────
  // ── MEDAK ─────────────────────────────────────────────────────────────────
  {
    id: "p106", name: "Zaheerabad Fort", district: "Sangareddy", category: "Heritage",
    rating: 3.8, reviews: 1700,
    image: "https://upload.wikimedia.org/wikipedia/commons/7/70/11th_century_Ramalingeshwara_Temple%2C_Nandikandi%2C_Telangana%2C_Kalyani_Chalukyas_-_12.jpg",
    description: "A modest fortification in Zaheerabad town, part of the Nizam-era administrative infrastructure. The site has historical significance as a former military post.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.6820, lng: 77.6050,
    highlights: ["Nizam Era Post", "Historical Site", "Local Heritage", "Town Views"],
  },

  // ── NAGARKURNOOL EXTRAS ─────────────────────────────────────────────────────
  {
    id: "p108", name: "Farahabad Mosque", district: "Nagarkurnool", category: "Heritage",
    rating: 4.1, reviews: 2800,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/11/FarahAbad_05.jpg",
    description: "A 17th-century Mughal-style mosque built by chief minister Mukhtar Khan featuring elegant arched corridors and fine stonework in the Nagarkurnool region.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 16.4945, lng: 78.3250,
    highlights: ["17th Century Mosque", "Mughal Architecture", "Stone Carvings", "Heritage Site"],
  },
  

  // ── SURYAPET ──────────────────────────────────────────────────────────────
  {
    id: "p110", name: "Nalgonda Fort", district: "Nalgonda", category: "Heritage",
    rating: 3.9, reviews: 2400,
    image: "https://cms.tgtdc.in/fetch?payload=f0ccbfda-1529-4c4d-acef-3ca036ed6455.jpg",
    description: "A medieval hilltop fort in Nalgonda town, dating from the Musunuri Nayaks era. The ruins include bastions, mosques, and a well-preserved gateway on a rocky summit.",
    timings: "9:00 AM – 5:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 17.0572, lng: 79.2674,
    highlights: ["Medieval Fort", "Hilltop Summit", "Rocky Terrain", "Town Panorama"],
  },
  {
    id: "p111", name: "Huzurnagar Temple Complex", district: "Suryapet", category: "Temples",
    rating: 4.1, reviews: 3800,
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/73/0a/74/temple.jpg?w=400&h=-1&s=1",
    description: "A cluster of ancient Shiva and Vishnu temples in Huzurnagar on the Krishna riverbank. Some temples feature rare 11th-century Chalukyan architectural elements.",
    timings: "6:00 AM – 7:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 16.8950, lng: 79.8880,
    highlights: ["Chalukyan Architecture", "Twin Deity Shrines", "Krishna Riverbank", "Ancient Carvings"],
  },

  // ── RAJANNA SIRCILLA EXTRAS ─────────────────────────────────────────────────
  {
    id: "p112", name: "Sircilla Textile Town", district: "Rajanna Sircilla", category: "Market",
    rating: 4.3, reviews: 4500,
    image: "https://upload.wikimedia.org/wikipedia/commons/3/37/Sircilla%2C_Telangana.jpg",
    description: "Known as 'Manchester of Telangana', Sircilla is a GI-tagged powerloom textile hub. Visitors can tour mills and buy direct from weavers at factory prices.",
    timings: "9:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "Free",
    lat: 18.3887, lng: 78.8320,
    highlights: ["Manchester of Telangana", "Powerloom Mills", "GI-Tagged Textiles", "Factory Prices"],
  },

  // ── HYDERABAD EXTRAS ─────────────────────────────────────────────────────
  {
    id: "p113", name: "Nehru Zoological Park", district: "Hyderabad", category: "Nature",
    rating: 4.3, reviews: 28000, isPopular: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Hyderabad_zoo.jpg",
    description: "One of the largest zoos in India, home to over 1,500 animals across 380 acres. Includes a Prehistoric Animals' Park, lion and tiger safaris, and nocturnal animal exhibits.",
    timings: "8:30 AM – 5:00 PM (Closed Mon)", estimatedPrice: 0, entryFee: "₹60",
    lat: 17.3502, lng: 78.4510,
    highlights: ["1500+ Animals", "Lion & Tiger Safari", "Nocturnal House", "Prehistoric Park"],
  },
  {
    id: "p114", name: "Paigah Tombs", district: "Hyderabad", category: "Heritage",
    rating: 4.4, reviews: 4200,
    image: "https://upload.wikimedia.org/wikipedia/commons/2/28/Paigah_Tombs.jpg",
    description: "Exquisite 18th-century mausoleums of the aristocratic Paigah family, featuring stunning stucco work, intricate lime-plaster tracery, and Italian marble floors.",
    timings: "8:00 AM – 6:00 PM", estimatedPrice: 0, entryFee: "₹25",
    lat: 17.3590, lng: 78.5180,
    highlights: ["18th Century Mausoleums", "Stucco Masterwork", "Italian Marble", "Indo-Persian Architecture"],
  },
  {
    id: "p115", name: "Spanish Mosque Hyderabad", district: "Hyderabad", category: "Heritage",
    rating: 4.3, reviews: 3800,
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/spanish-mosque-hyderabad-secunderabad-telangana-3-copy-attr-hero?qlt=82&ts=1742161395262",
    description: "A stunning Moorish-style mosque built by the Nizam modeled after the Alhambra of Spain. With its ornate arches and twin minarets, it's one of Hyderabad's most photogenic landmarks.",
    timings: "9:00 AM – 5:00 PM (Closed during prayer times)", estimatedPrice: 0, entryFee: "Free",
    lat: 17.4148, lng: 78.4654,
    highlights: ["Moorish Architecture", "Alhambra Inspiration", "Twin Minarets", "Nizam Heritage"],
  },
];

/** Generate an itinerary from the local PLACES dataset. */
export function generateLocalItinerary(districtFilter: string, days: number, interests: string[], totalBudget: number = 5000) {
  let pool = [...PLACES];

  // 1. Strict Initial Filtering (No Fallbacks outside district)
  if (districtFilter && districtFilter !== 'Multi-District (Auto)') {
    pool = PLACES.filter(p => p.district === districtFilter);
  }

  // 2. Budget Calculation
  // We assume a base daily cost for food/transport (e.g., ₹800 per day)
  const baseDailyCost = 800;
  const availableAttrBudget = Math.max(0, totalBudget - (baseDailyCost * days));
  const poolLen = Math.max(1, pool.length);
  const avgCostPerPlace = availableAttrBudget / poolLen;

  // 3. Scoring and Sorting
  pool.sort((a, b) => scorePlace(b, interests, avgCostPerPlace) - scorePlace(a, interests, avgCostPerPlace));

  const itinerary = [];
  let idx = 0;
  const timeSlots = ['Morning', 'Afternoon', 'Evening'];
  let currentSpent = 0;

  for (let day = 1; day <= days; day++) {
    const dayPlan: { day: number; places: { time: string; place: Place }[] } = { day, places: [] };
    for (const time of timeSlots) {
      if (idx < pool.length) {
        const candidate = pool[idx++];
        dayPlan.places.push({ time, place: candidate });
        currentSpent += candidate.estimatedPrice;
      }
    }
    if (dayPlan.places.length > 0) {
      itinerary.push(dayPlan);
    } else {
      break; // Stop generating days if we run out of places
    }
  }
  return itinerary;
}

/** Score a place based on user interests and budget alignment. */
function scorePlace(p: Place, interests: string[], targetPrice: number) {
  let score = p.rating || 0;
  
  // Interest Match
  if (interests && interests.length > 0) {
    const hits = (p.highlights || []).filter(h =>
      interests.some(interest => h.toLowerCase().includes(interest.toLowerCase()))
    );
    score += hits.length * 3;
    if (interests.some(i => p.category.toLowerCase().includes(i.toLowerCase()))) {
      score += 8;
    }
  }

  // Popularity Bonus
  if (p.isPopular) score += 5;

  // Budget Alignment
  if (p.estimatedPrice <= targetPrice) {
    score += 5; // Preference for affordable places
  } else if (p.estimatedPrice > targetPrice * 2) {
    score -= 10; // Penalize very expensive places if budget is low
  }

  return score;
}

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

