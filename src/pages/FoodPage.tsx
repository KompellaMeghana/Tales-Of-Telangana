import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, MapPin, ExternalLink, Flame, UtensilsCrossed,
  ChevronRight, ChevronLeft, Search, Clock, Hotel, Coffee,
  IndianRupee, SlidersHorizontal, X, Navigation, Footprints, Camera, ScrollText, Tag
} from 'lucide-react';

// ─── Types ─────────────────────────────────────────────────────────────────
type DishCategory = 'All' | 'Breakfast' | 'Main Course' | 'Street Food' | 'Sweets' | 'Beverages';
type Diet = 'All' | 'Veg' | 'Non-Veg';
type PlaceType = 'All' | 'Restaurant' | 'Hotel' | 'Cafe';
type Budget = 'All' | 'Budget' | 'Mid-Range' | 'Premium';
type RatingFilter = 'All' | '4.5+' | '4.0+' | '3.5+';

// ─── Dish Data ──────────────────────────────────────────────────────────────
const DISH_CATEGORIES: DishCategory[] = ['All', 'Breakfast', 'Main Course', 'Street Food', 'Sweets', 'Beverages'];

interface Dish {
  name: string;
  desc: string;
  img: string;
  category: DishCategory;
  diet: Diet;
  spice: number;
  district: string;
  ingredients: string[];
  steps: string[];
}

const DISHES: Dish[] = [
  {
    name: 'Hyderabadi Dum Biryani',
    desc: 'World-famous slow-cooked rice with succulent meat, saffron and exotic spices.',
    img: '/dish_biryani.png',
    category: 'Main Course',
    diet: 'Non-Veg',
    spice: 3,
    district: 'Hyderabad',
    ingredients: ['Long-grain Basmati rice', 'Mutton or Chicken (marinated)', 'Yogurt', 'Fried onions (Biryani)', 'Ginger-garlic paste', 'Shahi Jeera', 'Whole spices (Cardamom, Cinnamon, Cloves)', 'Saffron infused milk', 'Pure Ghee', 'Fresh Mint & Cilantro'],
    steps: ['Marinate meat with yogurt, ginger-garlic paste, and spices for 6 hours.', 'Parboil Basmati rice with whole spices until 70% cooked.', 'In a heavy pot, layer the marinated meat, followed by a layer of rice.', 'Top with fried onions, mint, cilantro, saffron milk, and ghee.', 'Seal with dough and cook on low heat (Dum) for 45 minutes.']
  },
  {
    name: 'Pesarattu',
    desc: 'Crispy green moong dal crepes served with ginger chutney and upma.',
    img: '/dish_pesarattu.png',
    category: 'Breakfast',
    diet: 'Veg',
    spice: 2,
    district: 'Statewide',
    ingredients: ['Green moong dal (soaked)', 'Rice (for crispiness)', 'Ginger', 'Green chilies', 'Cumin seeds', 'Finely chopped onions', 'Oil or Ghee'],
    steps: ['Soak moong dal and a spoonful of rice for 4-6 hours.', 'Grind into a smooth batter with ginger, chilies, and salt.', 'Heat a griddle and spread a ladle of batter into a thin circular crepe.', 'Sprinkle onions and cumin seeds on top with a drizzle of oil.', 'Cook until the edges are crispy and golden brown.']
  },
  {
    name: 'Jonna Rotte',
    desc: 'Rustic sorghum flatbread eaten with spicy curries — the soul food of rural Telangana.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800',
    category: 'Main Course',
    diet: 'Veg',
    spice: 2,
    district: 'Nizamabad',
    ingredients: ['Jowar (Sorghum) flour', 'Boiling water', 'Pinch of salt'],
    steps: ['Mix jowar flour with boiling water to form a soft, pliable dough.', 'Knead the dough well while it is still warm.', 'Pat a ball of dough into a thin disc using your palms on a flat surface.', 'Transfer carefully to a hot griddle and apply water on the top surface.', 'Cook both sides until small brown spots appear and the rotte puffs up.']
  },
  {
    name: 'Haleem',
    desc: 'A slow-cooked stew of wheat, meat and lentils. The iconic Ramadan delicacy now loved year-round.',
    img: '/dish_haleem.png',
    category: 'Main Course',
    diet: 'Non-Veg',
    spice: 3,
    district: 'Hyderabad',
    ingredients: ['Broken wheat', 'Tender Mutton', 'Pure Ghee', 'Lentils (Chana, Moong, Masoor)', 'Spices (Cinnamon, Cardamom)', 'Fried onions', 'Cashews and Almonds', 'Fresh lemon'],
    steps: ['Boil meat with ginger-garlic and spices until extremely tender.', 'Cook wheat and lentils separately until they reach a porridge consistency.', 'Blend meat and wheat together, mashing vigorously (Ghootna).', 'Add generous amounts of ghee and simmer for hours while stirring.', 'Garnish with fried onions, roasted cashews, and a squeeze of lemon.']
  },
  {
    name: 'Sakinalu',
    desc: 'Traditional festive snack made from rice flour and sesame seeds during Sankranti.',
    img: '/dish_sakinalu.png',
    category: 'Street Food',
    diet: 'Veg',
    spice: 1,
    district: 'Karimnagar',
    ingredients: ['Rice flour (from soaked rice)', 'White sesame seeds', 'Carom seeds (Ajwain)', 'Salt', 'Oil for deep frying'],
    steps: ['Soak rice and grind into a slightly damp, fine flour.', 'Mix flour with sesame seeds, carom seeds, and salt.', 'Take small portions of dough and roll into thin ropes by hand.', 'Spiral the ropes into concentric circles on a clean white cloth.', 'Allow to dry slightly, then deep fry until golden and crispy.']
  },
  {
    name: 'Sarva Pindi',
    desc: 'Thick savory pancake made from rice flour, peanuts and chana dal.',
    img: '/dish_sarva_pindi.png',
    category: 'Breakfast',
    diet: 'Veg',
    spice: 2,
    district: 'Warangal',
    ingredients: ['Rice flour', 'Soaked chana dal', 'Crushed peanuts', 'Chopped onions', 'Curry leaves', 'Sesame seeds', 'Green chili paste'],
    steps: ['Combine all ingredients with a little water to form a stiff dough.', 'Grease a deep round pan (Sarva Pindi Ginnapa) with oil.', 'Press the dough evenly into the pan, about 1/2 inch thick.', 'Make small holes in the dough and pour a drop of oil into each.', 'Cover and cook on low flame until the bottom is dark golden and crispy.']
  },
  {
    name: 'Gongura Mutton',
    desc: 'Tender mutton cooked in a tangy sorrel leaf base — the signature Telangana dish.',
    img: '/dish_gongura_mutton.png',
    category: 'Main Course',
    diet: 'Non-Veg',
    spice: 4,
    district: 'Khammam',
    ingredients: ['Mutton pieces', 'Gongura (Red Sorrel) leaves', 'Dried red chilies', 'Onions', 'Ginger-garlic paste', 'Turmeric and Spices'],
    steps: ['Sauté gongura leaves until soft, then grind into a coarse paste.', 'Cook mutton with onions, spices, and ginger-garlic until 80% done.', 'Add the gongura paste and red chili flakes to the mutton.', 'Simmer on low heat until the meat is tender and oil separates.', 'Temper with garlic and red chilies for extra aroma.']
  },
  {
    name: 'Double Ka Meetha',
    desc: 'Hyderabadi bread pudding soaked in sugar syrup, garnished with dry fruits.',
    img: '/dish_double_ka_meetha.png',
    category: 'Sweets',
    diet: 'Veg',
    spice: 0,
    district: 'Hyderabad',
    ingredients: ['Bread slices', 'Pure Ghee', 'Full-cream Milk (Rabri)', 'Sugar', 'Saffron', 'Cardamom powder', 'Mixed dry fruits'],
    steps: ['Trim bread edges, cut into triangles, and deep fry in ghee.', 'Prepare a thick sugar syrup flavored with cardamom and saffron.', 'Soak the fried bread triangles in the syrup for a few minutes.', 'Pour thickened, sweetened milk over the bread layers.', 'Garnish with a generous amount of fried cashews and almonds.']
  },
  {
    name: 'Qubani Ka Meetha',
    desc: 'Luscious dessert made from dried apricots simmered in sugar syrup, topped with cream.',
    img: '/dish_qubani_ka_meetha.png',
    category: 'Sweets',
    diet: 'Veg',
    spice: 0,
    district: 'Hyderabad',
    ingredients: ['Dried Apricots (Qubani)', 'Sugar', 'Apricot kernels (from inside stones)', 'Fresh malai or Vanilla ice cream', 'Saffron'],
    steps: ['Soak dried apricots overnight, then remove the stones.', 'Simmer soaked apricots with sugar until they reach a jam-like texture.', 'Break the apricot stones to extract small almond-like kernels.', 'Cook the kernels in the dessert for a few minutes.', 'Serve warm or chilled, topped with a dollop of fresh cream or malai.']
  },
  {
    name: 'Irani Chai',
    desc: 'Hyderabad\'s beloved milky, frothy tea brewed in traditional Irani style with Osmania biscuits.',
    img: '/dish_irani_chai.png',
    category: 'Beverages',
    diet: 'Veg',
    spice: 0,
    district: 'Hyderabad',
    ingredients: ['Strong Tea Dust', 'Water', 'Full-cream milk', 'Condensed milk or Mawa', 'Sugar'],
    steps: ['Boil tea dust in a sealed container for hours to get a strong decoction.', 'Boil milk separately on low heat until it reduces in volume.', 'Mix condensed milk or mawa into the reducing milk for richness.', 'Pour the thick milk into a cup first (about 3/4th).', 'Top with the dark tea decoction and serve with Osmania biscuits.']
  },
  {
    name: 'Mirchi Bajji',
    desc: 'Giant chillies stuffed with spiced potato, dipped in gram batter and deep fried.',
    img: '/dish_mirchi_bajji.png',
    category: 'Street Food',
    diet: 'Veg',
    spice: 4,
    district: 'Warangal',
    ingredients: ['Thick Green Chilies', 'Besan (Gram flour)', 'Rice flour', 'Ajwain (Carom seeds)', 'Tamarind paste', 'Salt', 'Finely chopped onions'],
    steps: ['Slit the chilies and remove seeds; stuff with tamarind and salt paste.', 'Make a thick batter of besan, rice flour, ajwain, and salt.', 'Dip the stuffed chilies into the batter and deep fry until golden.', 'Make a small slit in the fried bajji and stuff with fresh onions.', 'Garnish with a squeeze of lemon and chopped cilantro.']
  },
  {
    name: 'Paya Soup',
    desc: 'Slow-cooked trotters broth rich in collagen and spices — a beloved winter morning dish.',
    img: '/dish_paya_soup.png',
    category: 'Main Course',
    diet: 'Non-Veg',
    spice: 3,
    district: 'Hyderabad',
    ingredients: ['Lamb Trotters (Paya)', 'Onions', 'Ginger-garlic paste', 'Whole spices', 'Turmeric', 'Black peppercorns', 'Fresh cilantro'],
    steps: ['Clean paya thoroughly with flour and salt.', 'Pressure cook with onions, ginger-garlic, and water for 45 minutes.', 'Simmer the broth on low heat to develop a rich, sticky texture.', 'Add a tempering of fried onions and ground peppers.', 'Serve hot with sourdough naan or fresh pav.']
  },
];

// ─── Places Data (Restaurants + Hotels + Cafes) ─────────────────────────────
interface Place {
  id: string;
  name: string;
  type: 'Restaurant' | 'Hotel' | 'Cafe';
  district: string;
  rating: number;
  reviews: number;
  cuisine: string;
  diet: 'Veg' | 'Non-Veg' | 'Both';
  budget: 'Budget' | 'Mid-Range' | 'Premium';
  priceRange: string;
  specialty: string;
  image: string;
  zomato?: string;
  swiggy?: string;
  booking?: string;
  openTime: string;
  lat: number;
  lng: number;
  desc?: string;
  discount?: string;
  reserveTable?: boolean;
}

const PLACES: Place[] = [
  // RESTAURANTS
  { id: 'r1', name: 'Paradise Biryani', type: 'Restaurant', district: 'Secunderabad, Hyderabad', rating: 4.8, reviews: 12400, cuisine: 'Mughlai', diet: 'Both', budget: 'Mid-Range', priceRange: '₹400–₹800', specialty: 'Dum Biryani', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '11am–11pm', lat: 17.4399, lng: 78.4983, desc: 'The most iconic biryani brand in Hyderabad since 1953. Their Dum Biryani is slow-cooked in sealed handis for hours.', reserveTable: true, discount: 'Flat ₹200 off on Swiggy Dining' },
  { id: 'r2', name: 'Bawarchi', type: 'Restaurant', district: 'RTC X Roads, Hyderabad', rating: 4.7, reviews: 9800, cuisine: 'Indian', diet: 'Both', budget: 'Mid-Range', priceRange: '₹350–₹700', specialty: 'Chicken 65 & Biryani', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '12pm–11pm', lat: 17.4010, lng: 78.4875, desc: 'A legendary rival to Paradise, Bawarchi has its own army of loyal biryani lovers. The Chicken 65 here is a must.', discount: '10% off up to ₹100 on Zomato' },
  { id: 'r3', name: 'Shah Ghouse Caf\u00e9', type: 'Restaurant', district: 'Tolichowki, Hyderabad', rating: 4.9, reviews: 15200, cuisine: 'Hyderabadi', diet: 'Non-Veg', budget: 'Budget', priceRange: '\u20b9200\u2013\u20b9500', specialty: 'Haleem & Paya', image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '7am\u201311pm', lat: 17.3950, lng: 78.4189, desc: 'An Old City institution rated as the best biryani joint in Hyderabad by many food critics.' },
  { id: 'r4', name: 'Ram Ki Bandi', type: 'Restaurant', district: 'Necklace Road, Hyderabad', rating: 4.6, reviews: 7300, cuisine: 'South Indian', diet: 'Veg', budget: 'Budget', priceRange: '\u20b9100\u2013\u20b9250', specialty: 'Pesarattu & Idli', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '6am\u201310am', lat: 17.4156, lng: 78.4736, desc: 'A humble street cart that opens at dawn and sells out by 9 AM. The pesarattu-upma combo is legendary.' },
  { id: 'r5', name: 'Kakatiya Spice Kitchen', type: 'Restaurant', district: 'Warangal', rating: 4.5, reviews: 3100, cuisine: 'Telangana Authentic', diet: 'Both', budget: 'Budget', priceRange: '\u20b9150\u2013\u20b9400', specialty: 'Jonna Rotte & Gongura', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '11am\u201310pm', lat: 17.9784, lng: 79.5941, desc: 'Authentic Telangana cuisine near the Kakatiya fort ruins. The jonna rotte thali is unforgettable.' },
  { id: 'r6', name: 'Pista House', type: 'Restaurant', district: 'Nampally, Hyderabad', rating: 4.7, reviews: 8900, cuisine: 'Mughlai', diet: 'Non-Veg', budget: 'Mid-Range', priceRange: '₹300–₹700', specialty: 'Haleem (GI Tagged)', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '10am–11pm', lat: 17.3886, lng: 78.4694, desc: 'Home of the GI-tagged Hyderabadi Haleem. During Ramadan, the queue can stretch for over an hour.', discount: 'Free delivery on Swiggy' },
  { id: 'r7', name: 'Medina Hotel', type: 'Restaurant', district: 'Charminar, Hyderabad', rating: 4.4, reviews: 5600, cuisine: 'Hyderabadi', diet: 'Non-Veg', budget: 'Budget', priceRange: '₹150–₹400', specialty: 'Nihari & Marag', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '7am–10pm', lat: 17.3604, lng: 78.4736, desc: 'In the narrow lanes of old Hyderabad, Medina serves soul-warming nahari and marag that locals swear by.' },
  { id: 'r8', name: "Sunny's", type: 'Restaurant', district: 'Jubilee Hills, Hyderabad', rating: 4.5, reviews: 4200, cuisine: 'Continental', diet: 'Both', budget: 'Premium', priceRange: '₹1200–₹2500', specialty: 'Steaks & Pasta', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '12pm–11pm', lat: 17.4318, lng: 78.4071, desc: 'Hyderabad\'s finest continental dining with 25+ years of premium steaks, pastas, and an award-winning wine list.', reserveTable: true, discount: '15% off using Zomato Pro' },
  { id: 'r9', name: 'Gongura Restaurant', type: 'Restaurant', district: 'Khammam', rating: 4.3, reviews: 2400, cuisine: 'Andhra-Telangana', diet: 'Both', budget: 'Budget', priceRange: '\u20b9120\u2013\u20b9350', specialty: 'Gongura Mutton & Chicken', image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '11am\u201310pm', lat: 17.2473, lng: 80.1514, desc: 'The gongura (sorrel leaf) preparation here is the benchmark for all Telangana authentic cuisine restaurants.' },
  { id: 'r10', name: 'Rayalaseema Ruchulu', type: 'Restaurant', district: 'Banjara Hills, Hyderabad', rating: 4.6, reviews: 6700, cuisine: 'Rayalaseema', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b9300\u2013\u20b9600', specialty: 'Natukodi & Ulavacharu', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '11am\u201311pm', lat: 17.4156, lng: 78.4347, desc: 'A celebration of Rayalaseema flavours in the heart of Hyderabad. The natukodi (country chicken) is a star.' },
  // HOTELS
  { id: 'h1', name: 'Taj Falaknuma Palace', type: 'Hotel', district: 'Engine Bowli, Hyderabad', rating: 4.9, reviews: 8700, cuisine: 'Multi-Cuisine Restaurant', diet: 'Both', budget: 'Premium', priceRange: '\u20b930,000+/night', specialty: 'Heritage Nizam Palace', image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.3318, lng: 78.4675, desc: 'A 19th-century Nizam palace turned 5-star hotel. One of the most stunning heritage properties in Asia.' },
  { id: 'h2', name: 'ITC Kohenur', type: 'Hotel', district: 'HITEC City, Hyderabad', rating: 4.8, reviews: 6100, cuisine: 'Multi-Cuisine', diet: 'Both', budget: 'Premium', priceRange: '\u20b912,000+/night', specialty: 'Rooftop Pool & Spa', image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.4432, lng: 78.3810, desc: 'Luxury at its finest in the tech corridor. The rooftop infinity pool offers breathtaking city views.' },
  { id: 'h3', name: 'Novotel Hyderabad', type: 'Hotel', district: 'Hitec City, Hyderabad', rating: 4.6, reviews: 4800, cuisine: 'Buffet & \u00c0 la carte', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b95,000\u2013\u20b99,000/night', specialty: 'Business & Leisure', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.4400, lng: 78.3839, desc: 'Modern business hotel with excellent buffets and proximity to all major IT parks.' },
  { id: 'h4', name: 'Hotel Minerva Grand', type: 'Hotel', district: 'Secunderabad, Hyderabad', rating: 4.3, reviews: 3200, cuisine: 'Indian & Chinese', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b92,500\u2013\u20b95,000/night', specialty: 'Central location', image: 'https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.4344, lng: 78.5013, desc: 'Centrally located with easy access to railway station and major markets of Secunderabad.' },
  { id: 'h5', name: 'Kakatiya Resort', type: 'Hotel', district: 'Warangal', rating: 4.2, reviews: 1800, cuisine: 'Telangana Cuisine', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b92,000\u2013\u20b94,500/night', specialty: 'Heritage fort views', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.9689, lng: 79.5880, desc: 'Peaceful getaway near the 13th-century fort ruins. Wake up to stunning heritage views.' },
  { id: 'h6', name: 'Lemon Tree Hotel', type: 'Hotel', district: 'Banjara Hills, Hyderabad', rating: 4.4, reviews: 3900, cuisine: 'Citrus Caf\u00e9', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b93,500\u2013\u20b97,000/night', specialty: 'Pool & Fitness', image: 'https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.4107, lng: 78.4442, desc: 'Upbeat mid-range hotel with a refreshing pool and well-equipped fitness centre.' },
  { id: 'h7', name: 'Golconda Hotel', type: 'Hotel', district: 'Masab Tank, Hyderabad', rating: 4.1, reviews: 2700, cuisine: 'Multi-Cuisine', diet: 'Both', budget: 'Budget', priceRange: '\u20b91,200\u2013\u20b92,800/night', specialty: 'Heritage d\u00e9cor', image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 17.3992, lng: 78.4615, desc: 'A heritage-themed budget hotel with Nizam-era inspired interiors and warm hospitality.' },
  { id: 'h8', name: 'Fortune Select', type: 'Hotel', district: 'Karimnagar', rating: 4.3, reviews: 1500, cuisine: 'Indian Restaurant', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b92,200\u2013\u20b94,000/night', specialty: 'Business hotel', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800', booking: '#', openTime: '24 hrs', lat: 18.4346, lng: 79.1288, desc: 'The best business-class hotel in Karimnagar with modern amenities and conference facilities.' },
  // CAFES
  { id: 'c1', name: 'Caf\u00e9 Bahar', type: 'Cafe', district: 'Basheer Bagh, Hyderabad', rating: 4.6, reviews: 11200, cuisine: 'Irani Caf\u00e9', diet: 'Both', budget: 'Budget', priceRange: '\u20b980\u2013\u20b9300', specialty: 'Irani Chai & Osmania Biscuits', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '5:30am\u201311pm', lat: 17.4023, lng: 78.4746, desc: 'A Basheerbagh landmark since the 1970s. The thick, milky Irani chai here has a cult following.' },
  { id: 'c2', name: 'Nimrah Caf\u00e9', type: 'Cafe', district: 'Charminar, Hyderabad', rating: 4.8, reviews: 9400, cuisine: 'Irani Caf\u00e9', diet: 'Veg', budget: 'Budget', priceRange: '\u20b960\u2013\u20b9200', specialty: 'Irani Chai & Lukhmi', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '5am\u201311pm', lat: 17.3616, lng: 78.4747, desc: 'Right opposite Charminar, Nimrah\'s frothy Irani chai with Osmania biscuits has been a ritual for 80+ years.' },
  { id: 'c3', name: 'Third Wave Coffee', type: 'Cafe', district: 'Jubilee Hills, Hyderabad', rating: 4.5, reviews: 5300, cuisine: 'Specialty Coffee', diet: 'Veg', budget: 'Mid-Range', priceRange: '\u20b9200\u2013\u20b9600', specialty: 'Single Origin Cold Brew', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '8am\u201310pm', lat: 17.4318, lng: 78.4116, desc: 'Modern specialty coffee roasters bringing single-origin cold brews and pour-overs to Hyderabad.' },
  { id: 'c4', name: 'Almond House Caf\u00e9', type: 'Cafe', district: 'Himayat Nagar, Hyderabad', rating: 4.7, reviews: 7800, cuisine: 'Sweets & Caf\u00e9', diet: 'Veg', budget: 'Mid-Range', priceRange: '\u20b9150\u2013\u20b9500', specialty: 'Mithais & Dry Fruit Sweets', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '9am\u20139pm', lat: 17.4006, lng: 78.4874, desc: 'Hyderabad\'s favourite mithai brand. The kaju katli and dry fruit sweets make perfect souvenirs.' },
  { id: 'c5', name: 'Roastery Coffee House', type: 'Cafe', district: 'Banjara Hills, Hyderabad', rating: 4.6, reviews: 4100, cuisine: 'Specialty Coffee', diet: 'Veg', budget: 'Mid-Range', priceRange: '\u20b9180\u2013\u20b9550', specialty: 'Pour-over & Flat White', image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '8am\u201310:30pm', lat: 17.4156, lng: 78.4416, desc: 'An artisan roastery crafting perfect flat whites and pour-overs in a cozy Banjara Hills setting.' },
  { id: 'c6', name: 'Hotel Shadab', type: 'Cafe', district: 'High Court, Hyderabad', rating: 4.5, reviews: 6600, cuisine: 'Irani & Mughlai', diet: 'Non-Veg', budget: 'Budget', priceRange: '\u20b9100\u2013\u20b9350', specialty: 'Biryani & Naan', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '6am\u201311pm', lat: 17.3634, lng: 78.4729, desc: 'A buzzing Old City cafe famous for wood-fire naan and robust Irani-style meals near the High Court.' },
  { id: 'c7', name: 'Social Offline', type: 'Cafe', district: 'Jubilee Hills, Hyderabad', rating: 4.4, reviews: 4900, cuisine: 'All-Day Caf\u00e9 Bar', diet: 'Both', budget: 'Mid-Range', priceRange: '\u20b9400\u2013\u20b91000', specialty: 'Craft Cocktails & Meals', image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800', zomato: '#', openTime: '10am\u20131am', lat: 17.4278, lng: 78.4120, desc: 'A hip all-day cafe-bar with industrial decor, craft cocktails, and a buzzing social atmosphere.', reserveTable: true, discount: 'Book table via Swiggy Dineout' },
  { id: 'c8', name: 'Nilofar Caf\u00e9', type: 'Cafe', district: 'Lakdikapul, Hyderabad', rating: 4.7, reviews: 13500, cuisine: 'Irani Caf\u00e9', diet: 'Both', budget: 'Budget', priceRange: '\u20b970\u2013\u20b9350', specialty: 'Irani Chai & Bun Maska', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', zomato: '#', swiggy: '#', openTime: '5am\u201311:30pm', lat: 17.3984, lng: 78.4697, desc: 'The most famous Irani cafe in Hyderabad. Running since the 1970s, Nilofar\'s chai, bun maska, and mutton biryani are city legends. Always packed, always buzzing.', discount: '₹40 off on Swiggy min order ₹200' },
];

// ─── Food Trail Stop ────────────────────────────────────────────────────────
interface TrailStop {
  name: string;
  desc: string;
  mustTry: string[];
  tip: string;
  img: string;
  time: string;
}

interface Trail {
  name: string;
  desc: string;
  places: number;
  duration: string;
  highlight: string;
  img: string;
  color: string;
  bestTime: string;
  distance: string;
  stops: TrailStop[];
}

// ─── Food Trails ─────────────────────────────────────────────────────────────
const TRAILS: Trail[] = [
  {
    name: 'Hyderabad Royal Trail',
    desc: 'From Charminar to the inner lanes of old city — haleem, biryani, and sevaiyaan like royalty.',
    places: 5, duration: '4–5 hrs', highlight: 'Old City',
    img: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?auto=format&fit=crop&q=80&w=800',
    color: 'from-orange-900/80 to-orange-500/20',
    bestTime: 'Evening, 5 PM – 10 PM',
    distance: '~6 km loop',
    stops: [
      { name: 'Charminar Square', desc: 'Begin your journey at the iconic Charminar. Soak in the 400-year-old Qutb Shahi architecture before diving into the food lanes.', mustTry: ['Street-side Kebabs', 'Fresh Lime Soda'], tip: 'Arrive by 5 PM to beat the rush and catch golden-hour photos.', img: 'https://images.unsplash.com/photo-1572613241455-5829e0a21b9a?auto=format&fit=crop&q=80&w=800', time: '30 min' },
      { name: 'Nimrah Café', desc: 'The legendary Irani café right opposite Charminar. The frothy Irani chai here has been brewed the same way for 80+ years.', mustTry: ['Irani Chai', 'Osmania Biscuits', 'Lukhmi'], tip: 'Grab a window seat for the best Charminar view. Cash only!', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800', time: '20 min' },
      { name: 'Pista House', desc: 'Home of the GI-tagged Hyderabadi Haleem. During Ramadan, the queue stretches across the block.', mustTry: ['Haleem (Mutton)', 'Khubani ka Meetha'], tip: 'The haleem is available year-round but peaks during Ramadan season.', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800', time: '30 min' },
      { name: 'Shah Ghouse Café', desc: 'A Tolichowki institution famous for its silky biryani and bone-marrow paya. Always bustling, always delicious.', mustTry: ['Dum Biryani', 'Paya Soup', 'Double Ka Meetha'], tip: 'Order the boneless biryani if you want to savor without the work.', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800', time: '45 min' },
      { name: 'Medina Hotel — Charminar', desc: 'The narrow lanes near Charminar hide this gem. The Nahari and Marag here are the stuff of legend.', mustTry: ['Nahari', 'Marag Soup', 'Naan'], tip: 'Come early morning (7 AM) for the freshest batch of nahari.', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', time: '30 min' },
    ]
  },
  {
    name: 'Irani Café Crawl',
    desc: 'Sip simmering Irani chai and crunch Osmania biscuits across the iconic cafés of Hyderabad.',
    places: 4, duration: '2–3 hrs', highlight: 'City Centre',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
    color: 'from-amber-900/80 to-amber-500/20',
    bestTime: 'Morning, 6 AM – 10 AM',
    distance: '~4 km stroll',
    stops: [
      { name: 'Nimrah Café & Bakery', desc: 'Start your morning right opposite Charminar with the most iconic Irani chai in the city. The cream-topped chai is a must.', mustTry: ['Irani Chai', 'Osmania Biscuit', 'Dilkush Bun'], tip: 'The bakery counter has fresh puffs at 6 AM sharp.', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800', time: '20 min' },
      { name: 'Café Bahar', desc: 'A Basheerbagh landmark since the 1970s. Known for its thick, milky chai and the legendary mutton biryani.', mustTry: ['Special Chai', 'Mutton Biryani', 'Bun Maska'], tip: 'The biryani sells out by 1 PM on weekends!', img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800', time: '25 min' },
      { name: 'Hotel Shadab', desc: 'A buzzing café near the High Court serving robust Irani-style meals. The naan here is wood-fire baked to perfection.', mustTry: ['Chai', 'Tandoori Naan', 'Mughlai Paratha'], tip: 'Ask for the "special chai" — it has an extra dash of cardamom.', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800', time: '20 min' },
      { name: 'Almond House Café', desc: 'End your crawl with fusion sweets and modern Irani-inspired beverages at this iconic Hyderabadi sweets brand.', mustTry: ['Kaju Katli', 'Cold Coffee', 'Badam Milk'], tip: 'Pick up a mithai box as a souvenir — the dry fruit sweets are unbeatable.', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800', time: '15 min' },
    ]
  },
  {
    name: 'Warangal Spice Route',
    desc: 'Explore fiery Kakatiya-style curries, crispy mirchi bajji and local snacks near the fort.',
    places: 4, duration: '3–4 hrs', highlight: 'Warangal Fort',
    img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&q=80&w=800',
    color: 'from-red-900/80 to-red-500/20',
    bestTime: 'Lunch, 11 AM – 3 PM',
    distance: '~8 km route',
    stops: [
      { name: 'Warangal Fort Stalls', desc: 'Street vendors around the 13th-century Kakatiya fort serve the most authentic local snacks. Freshly fried and fiery.', mustTry: ['Mirchi Bajji', 'Punugulu', 'Masala Chai'], tip: 'Visit the fort first, then reward yourself with spicy snacks.', img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&q=80&w=800', time: '30 min' },
      { name: 'Kakatiya Spice Kitchen', desc: 'This local favourite serves Telangana\'s signature dishes — jonna rotte with gongura is the star.', mustTry: ['Jonna Rotte', 'Gongura Chicken', 'Sarva Pindi'], tip: 'Order the thali for the full Telangana experience in one plate.', img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80&w=800', time: '45 min' },
      { name: 'Lakshmi Sweet House', desc: 'A generations-old sweet shop famous for Warangal-style laddus and jaggery-based sweets.', mustTry: ['Boondi Laddu', 'Ariselu', 'Jaggery Pongal'], tip: 'Buy a box of ariselu - they stay fresh for days.', img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800', time: '20 min' },
      { name: 'Night Bazaar Stalls', desc: 'As the sun sets, Warangal\'s night food market lights up with dozens of carts selling kebabs, chaats, and more.', mustTry: ['Seekh Kebab', 'Aloo Tikki Chaat', 'Paan'], tip: 'Bring cash — most stalls don\'t accept cards after dark.', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', time: '40 min' },
    ]
  },
  {
    name: 'Karimnagar Street Hunt',
    desc: 'Local sakinalu, pesarattu, and bustling night stalls of the silk city.',
    places: 3, duration: '2 hrs', highlight: 'Night Market',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
    color: 'from-yellow-900/80 to-yellow-500/20',
    bestTime: 'Evening, 6 PM – 9 PM',
    distance: '~3 km walk',
    stops: [
      { name: 'Telangana Bhavan Canteen', desc: 'Start with authentic government-style Telangana meals — simple, hearty, and loaded with local flavour.', mustTry: ['Pesarattu', 'Upma', 'Gongura Pickle'], tip: 'Best visited before 8 AM for the freshest breakfast.', img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&q=80&w=800', time: '25 min' },
      { name: 'Sakinalu Street Vendors', desc: 'During Sankranti season, every street corner sells these crispy spiral beauties. Even off-season, a few dedicated vendors keep the tradition alive.', mustTry: ['Sakinalu', 'Chegodilu', 'Murukku'], tip: 'Buy directly from home-makers for the most authentic taste.', img: '/dish_sakinalu.png', time: '20 min' },
      { name: 'Night Market Food Court', desc: 'The Karimnagar night market transforms into an open-air food court with dozens of stalls under bright lights.', mustTry: ['Chicken 65', 'Egg Dosa', 'Special Biryani'], tip: 'Go on a weekend night for the fullest experience.', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800', time: '35 min' },
    ]
  },
];

// ─── Star renderer ───────────────────────────────────────────────────────────
const SpiceBar = ({ level }: { level: number }) => (
  <div className="flex gap-0.5 items-center">
    {[1,2,3,4].map(i => <div key={i} className={`w-2 h-2 rounded-full ${i <= level ? 'bg-orange-500' : 'bg-slate-700'}`} />)}
  </div>
);

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1,2,3,4,5].map(i => (
      <Star key={i} size={11} className={i <= Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'} />
    ))}
  </div>
);

const budgetColor: Record<string, string> = {
  Budget: 'text-green-400 bg-green-400/10 border-green-500/30',
  'Mid-Range': 'text-blue-400 bg-blue-400/10 border-blue-500/30',
  Premium: 'text-yellow-400 bg-yellow-400/10 border-yellow-500/30',
};

const typeIcon: Record<string, React.ReactNode> = {
  Restaurant: <UtensilsCrossed size={12} />,
  Hotel: <Hotel size={12} />,
  Cafe: <Coffee size={12} />,
};

// ─── Main Component ──────────────────────────────────────────────────────────
const FoodPage = () => {
  // Dish filters
  const [activeDishCat, setActiveDishCat] = useState<DishCategory>('All');
  const [activeDishDiet, setActiveDishDiet] = useState<Diet>('All');
  const [dishSearch, setDishSearch] = useState('');

  // Trail modal
  const [activeTrail, setActiveTrail] = useState<Trail | null>(null);

  // Dish Detail Modal
  const [activeDish, setActiveDish] = useState<Dish | null>(null);

  const openDish = useCallback((dish: Dish) => {
    setActiveDish(dish);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeDish = useCallback(() => {
    setActiveDish(null);
    document.body.style.overflow = '';
  }, []);
  const [activeStop, setActiveStop] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  const openTrail = useCallback((trail: Trail) => {
    setActiveTrail(trail);
    setActiveStop(0);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeTrail = useCallback(() => {
    setActiveTrail(null);
    setActiveStop(0);
    document.body.style.overflow = '';
  }, []);

  // Keyboard navigation for trail modal
  useEffect(() => {
    if (!activeTrail) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeTrail();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') setActiveStop(s => Math.min(s + 1, activeTrail.stops.length - 1));
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') setActiveStop(s => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeTrail, closeTrail]);

  // Place detail modal
  const [activePlace, setActivePlace] = useState<Place | null>(null);

  const openPlace = useCallback((place: Place) => {
    setActivePlace(place);
    document.body.style.overflow = 'hidden';
  }, []);

  const closePlace = useCallback(() => {
    setActivePlace(null);
    document.body.style.overflow = '';
  }, []);

  // Geolocation
  const [userLoc, setUserLoc] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {},
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  // Haversine distance calculator (km)
  const getDistanceKm = useCallback((lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }, []);

  const getDistLabel = useCallback((place: Place) => {
    if (!userLoc) return null;
    const d = getDistanceKm(userLoc.lat, userLoc.lng, place.lat, place.lng);
    return d < 1 ? `${Math.round(d * 1000)} m` : `${d.toFixed(1)} km`;
  }, [userLoc, getDistanceKm]);

  const getDirectionsUrl = useCallback((place: Place) => {
    if (userLoc) return `https://www.google.com/maps/dir/${userLoc.lat},${userLoc.lng}/${place.lat},${place.lng}`;
    return `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
  }, [userLoc]);

  const getZomatoUrl = useCallback((place: Place, type: 'order' | 'book' = 'order') => {
    if (place.zomato && place.zomato !== '#') return place.zomato;
    const searchStr = encodeURIComponent(`${place.name} ${place.district.split(',')[0]} ${type === 'book' ? 'dining' : ''}`.trim());
    return `https://www.zomato.com/hyderabad/restaurants?search=${searchStr}`;
  }, []);

  const getSwiggyUrl = useCallback((place: Place) => {
    if (place.swiggy && place.swiggy !== '#') return place.swiggy;
    const searchStr = encodeURIComponent(`${place.name} ${place.district.split(',')[0]}`);
    return `https://www.swiggy.com/city/hyderabad?query=${searchStr}`;
  }, []);

  // Place filters
  const [placeType, setPlaceType] = useState<PlaceType>('All');
  const [placeBudget, setPlaceBudget] = useState<Budget>('All');
  const [placeDiet, setPlaceDiet] = useState<'All' | 'Veg' | 'Non-Veg' | 'Both'>('All');
  const [placeRating, setPlaceRating] = useState<RatingFilter>('All');
  const [placeSearch, setPlaceSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredDishes = useMemo(() => DISHES.filter(d => {
    const cat = activeDishCat === 'All' || d.category === activeDishCat;
    const diet = activeDishDiet === 'All' || d.diet === activeDishDiet;
    const q = d.name.toLowerCase().includes(dishSearch.toLowerCase()) || d.district.toLowerCase().includes(dishSearch.toLowerCase());
    return cat && diet && q;
  }), [activeDishCat, activeDishDiet, dishSearch]);

  const filteredPlaces = useMemo(() => PLACES.filter(p => {
    const type = placeType === 'All' || p.type === placeType;
    const budget = placeBudget === 'All' || p.budget === placeBudget;
    const diet = placeDiet === 'All' || p.diet === placeDiet || p.diet === 'Both';
    const rating = placeRating === 'All' || (placeRating === '4.5+' ? p.rating >= 4.5 : placeRating === '4.0+' ? p.rating >= 4.0 : p.rating >= 3.5);
    const q = p.name.toLowerCase().includes(placeSearch.toLowerCase()) || p.district.toLowerCase().includes(placeSearch.toLowerCase());
    return type && budget && diet && rating && q;
  }), [placeType, placeBudget, placeDiet, placeRating, placeSearch]);

  const activeFilterCount = [
    placeType !== 'All', placeBudget !== 'All', placeDiet !== 'All', placeRating !== 'All'
  ].filter(Boolean).length;

  return (
    <div className="bg-dark-bg min-h-screen text-slate-100 pb-20 md:pb-8 animate-fade-in">

      {/* ── Hero ── */}
      <section className="relative h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&q=80&w=2560" className="w-full h-full object-cover brightness-40" alt="Telangana Food" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent" />
          <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-orange-500/20 blur-[80px] rounded-full" />
        </div>
        <div className="relative z-10 max-w-screen-xl mx-auto px-4 pb-12 w-full">
          <motion.span initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} className="inline-block text-xs font-bold tracking-[0.3em] uppercase text-orange-400 mb-3">🍛 Culinary Heritage</motion.span>
          <motion.h1 initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.1 }} className="text-5xl md:text-7xl font-display font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-400 to-amber-300 leading-tight">Taste of Telangana</motion.h1>
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.25 }} className="text-lg md:text-xl text-slate-300 font-light max-w-2xl">A fiery, aromatic journey through 500+ years of Nizam-era and Deccan culinary tradition.</motion.p>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 relative z-20 space-y-20 mt-4">

        {/* ── Dish Filters ── */}
        <section>
          <div className="glass rounded-2xl p-4 border border-white/5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input value={dishSearch} onChange={e => setDishSearch(e.target.value)} placeholder="Search dish or district…" className="w-full pl-9 pr-4 py-2.5 bg-dark-bg/60 border border-dark-border rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {DISH_CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setActiveDishCat(cat)} className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${activeDishCat === cat ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/30' : 'border-dark-border text-slate-400 hover:border-orange-500/50'}`}>{cat}</button>
              ))}
            </div>
            <div className="flex gap-2 shrink-0">
              {(['All','Veg','Non-Veg'] as Diet[]).map(d => (
                <button key={d} onClick={() => setActiveDishDiet(d)} className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${activeDishDiet === d ? d === 'Veg' ? 'bg-green-500/20 border-green-500 text-green-400' : d === 'Non-Veg' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-brand-500/20 border-brand-500 text-brand-400' : 'border-dark-border text-slate-400 hover:border-white/30'}`}>{d === 'Veg' ? '🌿 ' : d === 'Non-Veg' ? '🍗 ' : ''}{d}</button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Dishes Grid ── */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Flame className="text-orange-500" size={28} />
            <h2 className="text-3xl font-display font-bold">Iconic Dishes</h2>
            <span className="ml-auto text-sm text-slate-500">{filteredDishes.length} dishes</span>
          </div>
          <AnimatePresence mode="popLayout">
            {filteredDishes.length === 0 ? (
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="text-center py-16 text-slate-500">
                <UtensilsCrossed size={40} className="mx-auto mb-4 opacity-40" />
                <p>No dishes match your filters.</p>
              </motion.div>
            ) : (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredDishes.map((dish, idx) => (
                  <motion.div key={dish.name} layout initial={{ opacity:0, scale:0.92 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.9 }} transition={{ delay: idx * 0.04 }} 
                    onClick={() => openDish(dish)}
                    className="group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer border border-white/5 hover:border-orange-500/30 transition-all duration-300">
                    <div className="relative h-52 overflow-hidden">
                      <img src={dish.img} alt={dish.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <div className={`absolute top-3 right-3 w-6 h-6 rounded-md border-2 flex items-center justify-center text-[10px] font-bold ${dish.diet === 'Veg' ? 'border-green-500 text-green-400 bg-green-500/10' : 'border-red-500 text-red-400 bg-red-500/10'}`}>{dish.diet === 'Veg' ? '●' : '▲'}</div>
                      <div className="absolute top-3 left-3 px-2 py-0.5 rounded-lg bg-black/60 border border-white/10 text-[10px] font-bold text-orange-300 uppercase tracking-wide">{dish.category}</div>
                    </div>
                    <div className="p-4 bg-dark-card">
                      <h3 className="font-display font-bold text-base mb-1">{dish.name}</h3>
                      <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-3">{dish.desc}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-slate-500 text-xs"><MapPin size={10} /><span>{dish.district}</span></div>
                        {dish.spice > 0 && <div className="flex items-center gap-1.5"><span className="text-[10px] text-slate-500">Spice</span><SpiceBar level={dish.spice} /></div>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ── Food Trails ── */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <div className="flex items-center gap-3"><UtensilsCrossed className="text-brand-500" size={28} /><h2 className="text-3xl font-display font-bold">Curated Food Trails</h2></div>
              <p className="text-slate-400 mt-2 ml-11">Follow the locals to the best culinary experiences across Telangana.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TRAILS.map((trail, idx) => (
              <motion.div key={trail.name} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay: idx * 0.1 }}
                onClick={() => openTrail(trail)}
                className="group relative h-56 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-orange-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10"
              >
                <img src={trail.img} alt={trail.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-br ${trail.color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white">📍 {trail.highlight}</span>
                    <span className="px-2 py-0.5 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white">{trail.stops.length} Spots</span>
                    <span className="px-2 py-0.5 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white flex items-center gap-1"><Clock size={10}/> {trail.duration}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-1">{trail.name}</h3>
                  <p className="text-slate-300 text-sm leading-snug line-clamp-2">{trail.desc}</p>
                  <div className="mt-3 flex items-center gap-1 text-orange-400 font-bold text-sm group-hover:translate-x-2 transition-transform">Start Trail <ChevronRight size={16}/></div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Dish Detail Modal ── */}
        <AnimatePresence>
          {activeDish && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
              onClick={(e) => { if (e.target === e.currentTarget) closeDish(); }}
            >
              <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="relative w-full max-w-2xl bg-dark-bg border border-white/10 rounded-3xl overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <div className="relative h-64">
                  <img src={activeDish.img} alt={activeDish.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent" />
                  <button onClick={closeDish} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                    <X size={18} />
                  </button>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 mb-2">
                       <span className="px-2 py-0.5 rounded-lg bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider">{activeDish.category}</span>
                       <div className={`px-2 py-0.5 rounded-lg border text-[10px] font-bold ${activeDish.diet === 'Veg' ? 'border-green-500 text-green-400 bg-green-500/10' : 'border-red-500 text-red-400 bg-red-500/10'}`}>{activeDish.diet}</div>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white drop-shadow-md">{activeDish.name}</h2>
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-4 flex items-center gap-2">
                      <ScrollText size={14} /> The Story
                    </h3>
                    <p className="text-slate-300 leading-relaxed italic">"{activeDish.desc}"</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-4 flex items-center gap-2">
                        <Tag size={14} /> Ingredients
                      </h3>
                      <ul className="space-y-2">
                        {activeDish.ingredients.map((ing, i) => (
                          <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                             <span className="text-orange-500 mt-1.5 w-1 h-1 rounded-full bg-orange-500 shrink-0" />
                             {ing}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400 mb-4 flex items-center gap-2">
                        <Clock size={14} /> How it's Made
                      </h3>
                      <div className="space-y-4">
                        {activeDish.steps.map((step, i) => (
                          <div key={i} className="flex gap-3">
                            <span className="text-[10px] font-bold text-slate-500 bg-white/5 w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 italic">{i+1}</span>
                            <p className="text-sm text-slate-400 leading-relaxed">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Trail Detail Modal ── */}
        <AnimatePresence>
          {activeTrail && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4"
              onClick={(e) => { if (e.target === e.currentTarget) closeTrail(); }}
            >
              {/* Backdrop */}
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

              {/* Modal */}
              <motion.div
                ref={modalRef}
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-dark-bg shadow-2xl shadow-black/50"
              >
                {/* Hero Header */}
                <div className="relative h-56 md:h-72 overflow-hidden">
                  <img src={activeTrail.img} alt={activeTrail.name} className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${activeTrail.color}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />

                  {/* Close button */}
                  <button onClick={closeTrail} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10">
                    <X size={18} />
                  </button>

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span className="px-2.5 py-1 rounded-lg bg-orange-500/20 border border-orange-500/40 text-xs font-bold text-orange-300 flex items-center gap-1"><Navigation size={10}/> {activeTrail.highlight}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white flex items-center gap-1"><Footprints size={10}/> {activeTrail.distance}</span>
                      <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-xs font-bold text-white flex items-center gap-1"><Clock size={10}/> {activeTrail.duration}</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-1">{activeTrail.name}</h2>
                    <p className="text-slate-300 text-sm md:text-base max-w-2xl">{activeTrail.desc}</p>
                    <p className="text-orange-400/80 text-xs mt-2 font-semibold">🕐 Best Time: {activeTrail.bestTime}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="px-6 md:px-8 pt-6">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-xs font-bold text-orange-400">Stop {activeStop + 1}</span>
                    <span className="text-xs text-slate-500">of {activeTrail.stops.length}</span>
                    <span className="ml-auto text-xs text-slate-500">{Math.round(((activeStop + 1) / activeTrail.stops.length) * 100)}% complete</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${((activeStop + 1) / activeTrail.stops.length) * 100}%` }}
                      transition={{ type: 'spring', damping: 20 }}
                    />
                  </div>
                </div>

                {/* Timeline + Active Stop */}
                <div className="px-6 md:px-8 py-6 flex flex-col md:flex-row gap-6">
                  {/* Timeline sidebar */}
                  <div className="md:w-56 shrink-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Trail Stops</p>
                    <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
                      {activeTrail.stops.map((stop, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveStop(i)}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-300 min-w-[160px] md:min-w-0 border ${
                            i === activeStop
                              ? 'bg-orange-500/15 border-orange-500/40 shadow-lg shadow-orange-500/10'
                              : i < activeStop
                                ? 'bg-green-500/5 border-green-500/20 hover:bg-green-500/10'
                                : 'bg-slate-800/30 border-white/5 hover:bg-slate-800/60'
                          }`}
                        >
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                            i === activeStop
                              ? 'bg-orange-500 text-white shadow-md shadow-orange-500/40'
                              : i < activeStop
                                ? 'bg-green-500/20 text-green-400 border border-green-500/40'
                                : 'bg-slate-700 text-slate-400'
                          }`}>
                            {i < activeStop ? '✓' : i + 1}
                          </div>
                          <div className="overflow-hidden">
                            <p className={`text-xs font-bold truncate ${i === activeStop ? 'text-orange-300' : i < activeStop ? 'text-green-400/80' : 'text-slate-400'}`}>{stop.name}</p>
                            <p className="text-[10px] text-slate-500 flex items-center gap-1"><Clock size={8}/>{stop.time}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active stop detail */}
                  <div className="flex-1 min-w-0">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStop}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-5"
                      >
                        {/* Stop image */}
                        <div className="relative h-52 md:h-64 rounded-2xl overflow-hidden border border-white/5">
                          <img src={activeTrail.stops[activeStop].img} alt={activeTrail.stops[activeStop].name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-orange-500 text-white text-xs font-bold flex items-center gap-1">
                            <Footprints size={11}/> Stop {activeStop + 1}
                          </div>
                          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/60 border border-white/20 text-white text-xs font-bold flex items-center gap-1">
                            <Clock size={10}/> {activeTrail.stops[activeStop].time}
                          </div>
                          <div className="absolute bottom-4 left-4">
                            <h3 className="text-2xl font-display font-extrabold text-white drop-shadow-lg">{activeTrail.stops[activeStop].name}</h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-slate-300 leading-relaxed">{activeTrail.stops[activeStop].desc}</p>

                        {/* Must-try items */}
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2 flex items-center gap-1.5"><Flame size={12}/> Must Try</p>
                          <div className="flex flex-wrap gap-2">
                            {activeTrail.stops[activeStop].mustTry.map(item => (
                              <span key={item} className="px-3 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-300 text-sm font-semibold">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Pro tip */}
                        <div className="flex gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                          <Camera className="text-amber-400 shrink-0 mt-0.5" size={16} />
                          <div>
                            <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Local Tip</p>
                            <p className="text-sm text-slate-300 leading-relaxed">{activeTrail.stops[activeStop].tip}</p>
                          </div>
                        </div>

                        {/* Navigation buttons */}
                        <div className="flex items-center justify-between pt-2">
                          <button
                            onClick={() => setActiveStop(s => Math.max(s - 1, 0))}
                            disabled={activeStop === 0}
                            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border transition-all ${
                              activeStop === 0
                                ? 'border-slate-800 text-slate-600 cursor-not-allowed'
                                : 'border-white/10 text-white hover:border-orange-500/40 hover:bg-orange-500/10'
                            }`}
                          >
                            <ChevronLeft size={16}/> Previous
                          </button>

                          {activeStop < activeTrail.stops.length - 1 ? (
                            <button
                              onClick={() => setActiveStop(s => Math.min(s + 1, activeTrail.stops.length - 1))}
                              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-orange-500 text-white hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/30"
                            >
                              Next Stop <ChevronRight size={16}/>
                            </button>
                          ) : (
                            <button
                              onClick={closeTrail}
                              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-green-500 text-white hover:bg-green-600 transition-all shadow-lg shadow-green-500/30"
                            >
                              ✓ Trail Complete!
                            </button>
                          )}
                        </div>

                        {/* Keyboard hint */}
                        <p className="text-center text-[10px] text-slate-600 pt-1">Use ← → arrow keys or Esc to close</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Restaurants, Hotels & Cafes ── */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Hotel className="text-brand-500" size={28} />
            <h2 className="text-3xl font-display font-bold">Where to Eat & Stay</h2>
            <span className="ml-auto text-sm text-slate-500">{filteredPlaces.length} places</span>
          </div>

          {/* Place Filters Panel */}
          <div className="glass rounded-2xl border border-white/5 mb-8 overflow-hidden">
            {/* Search + toggle */}
            <div className="p-4 flex flex-col sm:flex-row gap-3 items-center border-b border-white/5">
              <div className="relative flex-1 max-w-sm">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input value={placeSearch} onChange={e => setPlaceSearch(e.target.value)} placeholder="Search name or district…" className="w-full pl-9 pr-4 py-2.5 bg-dark-bg/60 border border-dark-border rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-500/50" />
              </div>
              <button onClick={() => setShowFilters(f => !f)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-all ${showFilters ? 'bg-brand-500/20 border-brand-500 text-brand-400' : 'border-dark-border text-slate-400 hover:border-white/30'}`}>
                <SlidersHorizontal size={14} />Filters {activeFilterCount > 0 && <span className="bg-brand-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{activeFilterCount}</span>}
              </button>
              {activeFilterCount > 0 && (
                <button onClick={() => { setPlaceType('All'); setPlaceBudget('All'); setPlaceDiet('All'); setPlaceRating('All'); }} className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-400 transition-colors">
                  <X size={12}/> Clear
                </button>
              )}
            </div>

            {/* Expandable filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} className="overflow-hidden">
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Type */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Type</p>
                      <div className="flex flex-wrap gap-2">
                        {(['All','Restaurant','Hotel','Cafe'] as PlaceType[]).map(t => (
                          <button key={t} onClick={() => setPlaceType(t)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${placeType === t ? 'bg-brand-500 border-brand-500 text-white' : 'border-dark-border text-slate-400 hover:border-brand-500/50'}`}>
                            {t !== 'All' && typeIcon[t]}{t}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Budget */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Budget</p>
                      <div className="flex flex-wrap gap-2">
                        {(['All','Budget','Mid-Range','Premium'] as Budget[]).map(b => (
                          <button key={b} onClick={() => setPlaceBudget(b)} className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${placeBudget === b ? b === 'Budget' ? 'bg-green-500/30 border-green-500 text-green-300' : b === 'Mid-Range' ? 'bg-blue-500/30 border-blue-500 text-blue-300' : b === 'Premium' ? 'bg-yellow-500/30 border-yellow-500 text-yellow-300' : 'bg-brand-500 border-brand-500 text-white' : 'border-dark-border text-slate-400 hover:border-white/20'}`}>
                            {b !== 'All' && <IndianRupee size={10}/>}{b}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Diet */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Diet</p>
                      <div className="flex flex-wrap gap-2">
                        {(['All','Veg','Non-Veg','Both'] as const).map(d => (
                          <button key={d} onClick={() => setPlaceDiet(d)} className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${placeDiet === d ? d === 'Veg' ? 'bg-green-500/20 border-green-500 text-green-400' : d === 'Non-Veg' ? 'bg-red-500/20 border-red-500 text-red-400' : d === 'Both' ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-brand-500/20 border-brand-500 text-brand-400' : 'border-dark-border text-slate-400 hover:border-white/20'}`}>
                            {d === 'Veg' ? '🌿 ' : d === 'Non-Veg' ? '🍗 ' : d === 'Both' ? '🍽️ ' : ''}{d}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Rating */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Min Rating</p>
                      <div className="flex flex-wrap gap-2">
                        {(['All','4.5+','4.0+','3.5+'] as RatingFilter[]).map(r => (
                          <button key={r} onClick={() => setPlaceRating(r)} className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${placeRating === r ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400' : 'border-dark-border text-slate-400 hover:border-yellow-500/30'}`}>
                            {r !== 'All' && <Star size={10} className="fill-yellow-400 text-yellow-400"/>}{r}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Places Grid */}
          <AnimatePresence mode="popLayout">
            {filteredPlaces.length === 0 ? (
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="text-center py-16 text-slate-500">
                <Hotel size={40} className="mx-auto mb-4 opacity-40"/>
                <p>No places match your filters.</p>
              </motion.div>
            ) : (
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPlaces.map((place, idx) => (
                  <motion.div key={place.id} layout initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, scale:0.95 }} transition={{ delay: idx * 0.05 }} onClick={() => openPlace(place)} className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-brand-500/20 hover:shadow-xl hover:shadow-brand-500/10 transition-all duration-300 group flex flex-col cursor-pointer">
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden shrink-0">
                      <img src={place.image} alt={place.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"/>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 border border-white/15 text-xs font-bold text-white backdrop-blur-sm">
                        {typeIcon[place.type]}{place.type}
                      </div>
                      <div className={`absolute top-3 right-3 flex items-center gap-0.5 px-2 py-1 rounded-lg border text-[10px] font-bold backdrop-blur-sm ${budgetColor[place.budget]}`}>
                        <IndianRupee size={9}/>{place.budget}
                      </div>
                      {getDistLabel(place) && (
                        <div className="absolute bottom-3 right-3 px-2 py-1 rounded-lg bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[10px] font-bold backdrop-blur-sm flex items-center gap-1">
                          <Navigation size={9}/>{getDistLabel(place)} away
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-display font-bold text-base leading-tight">{place.name}</h3>
                        <div className={`shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center text-[9px] font-bold ${place.diet === 'Veg' ? 'border-green-500 text-green-400' : place.diet === 'Non-Veg' ? 'border-red-500 text-red-400' : 'border-purple-500 text-purple-400'}`}>
                          {place.diet === 'Veg' ? '●' : place.diet === 'Non-Veg' ? '▲' : '◆'}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <StarRating rating={place.rating}/>
                        <span className="text-sm font-bold text-yellow-400">{place.rating}</span>
                        <span className="text-xs text-slate-500">({place.reviews.toLocaleString()} reviews)</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 text-xs mb-1"><MapPin size={10} className="shrink-0"/>{place.district}</div>
                      <div className="flex items-center gap-1 text-slate-500 text-xs mb-1"><Clock size={10} className="shrink-0"/>{place.openTime}</div>
                      <div className="mt-1 mb-3">
                        <span className="text-[10px] uppercase tracking-wider text-orange-400 font-bold bg-orange-400/10 px-2 py-0.5 rounded-md mr-2">{place.cuisine}</span>
                        <span className="text-xs text-slate-400">{place.specialty}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-300 mb-3">{place.priceRange}</div>
                      {place.discount && (
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-bold text-green-400 bg-green-400/10 border border-green-500/20 px-2 py-1.5 rounded-md mb-3">
                          <Tag size={10} className="shrink-0" /> {place.discount}
                        </div>
                      )}
                      <div className="mt-auto flex gap-2 flex-wrap" onClick={(e) => e.stopPropagation()}>
                        {place.zomato && (
                          <a href={getZomatoUrl(place)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[70px] bg-[#E23744]/10 hover:bg-[#E23744]/20 border border-[#E23744]/30 text-[#E23744] py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                            Zomato <ExternalLink size={10}/>
                          </a>
                        )}
                        {place.swiggy && (
                          <a href={getSwiggyUrl(place)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[70px] bg-[#FC8019]/10 hover:bg-[#FC8019]/20 border border-[#FC8019]/30 text-[#FC8019] py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                            Swiggy <ExternalLink size={10}/>
                          </a>
                        )}
                        {place.reserveTable && (
                          <a href={place.zomato ? getZomatoUrl(place, 'book') : getSwiggyUrl(place)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[70px] bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                            Reserve
                          </a>
                        )}
                        {(!place.reserveTable && place.booking) && (
                          <a href={place.booking !== '#' ? place.booking : `https://www.google.com/search?q=${encodeURIComponent(place.name + ' booking')}`} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[70px] bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                            Book <ExternalLink size={10}/>
                          </a>
                        )}
                        <a href={getDirectionsUrl(place)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[70px] bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors">
                          <Navigation size={10}/> Directions
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* ── Place Detail Modal ── */}
        <AnimatePresence>
          {activePlace && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 p-safe bg-black/60 backdrop-blur-sm"
              onClick={closePlace}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-dark-bg border border-white/10 rounded-2xl md:rounded-3xl shadow-2xl w-full max-w-3xl max-h-full overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header Image */}
                <div className="relative h-48 md:h-64 object-cover shrink-0">
                  <img src={activePlace.image} alt={activePlace.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/50 border border-white/20 text-sm font-bold text-white backdrop-blur-md">
                      {typeIcon[activePlace.type]} {activePlace.type}
                    </span>
                    <span className={`flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-bold backdrop-blur-md ${budgetColor[activePlace.budget]}`}>
                      <IndianRupee size={12}/>{activePlace.budget}
                    </span>
                  </div>
                  
                  <button onClick={closePlace} className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 hover:scale-110 transition-all backdrop-blur-md border border-white/20">
                    <X size={20} />
                  </button>
                  
                  <div className="absolute bottom-4 left-6 right-6">
                    <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white drop-shadow-md mb-2">{activePlace.name}</h2>
                    <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
                      <div className="flex items-center gap-1.5 text-yellow-400 font-bold bg-yellow-400/10 px-2 py-0.5 rounded-lg border border-yellow-400/20">
                        <Star size={14} className="fill-yellow-400" /> {activePlace.rating} <span className="opacity-70 text-xs text-yellow-400/80">({activePlace.reviews.toLocaleString()} revs)</span>
                      </div>
                      <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border border-current text-xs font-bold ${activePlace.diet === 'Veg' ? 'text-green-400' : activePlace.diet === 'Non-Veg' ? 'text-red-400' : 'text-purple-400'}`}>
                        {activePlace.diet === 'Veg' ? '● ' : activePlace.diet === 'Non-Veg' ? '▲ ' : '◆ '}{activePlace.diet}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 md:p-8 space-y-6">
                  {/* Description */}
                  <div className="text-slate-300 leading-relaxed text-base md:text-lg">
                    {activePlace.desc}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 gap-y-6">
                    {/* Specialty */}
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                        <Flame size={20} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-1">Famous For</p>
                        <p className="font-bold text-white mb-0.5">{activePlace.specialty}</p>
                        <p className="text-xs text-slate-400">{activePlace.cuisine} Cuisine</p>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-1">Location</p>
                        <p className="font-bold text-white mb-0.5">{activePlace.district}</p>
                        {getDistLabel(activePlace) && (
                          <p className="text-xs font-semibold text-blue-400">{getDistLabel(activePlace)} from you</p>
                        )}
                      </div>
                    </div>

                    {/* Meta details */}
                    <div className="col-span-1 sm:col-span-2 grid grid-cols-2 gap-4 border-t border-b border-dark-border py-4">
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-slate-400" />
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-500">Hours</p>
                          <p className="text-sm font-medium text-white">{activePlace.openTime}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 border-l border-dark-border pl-4">
                        <IndianRupee size={16} className="text-slate-400" />
                        <div>
                          <p className="text-[10px] uppercase font-bold text-slate-500">Price for two</p>
                          <p className="text-sm font-medium text-white">{activePlace.priceRange}</p>
                        </div>
                      </div>
                    </div>

                    {activePlace.discount && (
                      <div className="col-span-1 sm:col-span-2 flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                        <Tag size={18} className="shrink-0" />
                        <p className="text-sm font-bold">{activePlace.discount}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a href={getDirectionsUrl(activePlace)} target="_blank" rel="noopener noreferrer" className="flex-1 py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-center flex items-center justify-center gap-2 transition-colors">
                      <Navigation size={18} /> Take Me There
                    </a>
                    
                    <div className="flex gap-3 flex-1 flex-wrap">
                      {activePlace.zomato && (
                        <a href={getZomatoUrl(activePlace)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[100px] py-3.5 px-4 rounded-xl bg-[#E23744]/10 hover:bg-[#E23744]/20 border border-[#E23744]/30 text-[#E23744] font-bold text-center flex items-center justify-center gap-2 transition-colors">
                          <ExternalLink size={16} /> Zomato
                        </a>
                      )}
                      {activePlace.swiggy && (
                        <a href={getSwiggyUrl(activePlace)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[100px] py-3.5 px-4 rounded-xl bg-[#FC8019]/10 hover:bg-[#FC8019]/20 border border-[#FC8019]/30 text-[#FC8019] font-bold text-center flex items-center justify-center gap-2 transition-colors">
                          <ExternalLink size={16} /> Swiggy
                        </a>
                      )}
                      {activePlace.reserveTable && (
                        <a href={activePlace.zomato ? getZomatoUrl(activePlace, 'book') : getSwiggyUrl(activePlace)} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[120px] py-3.5 px-4 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 font-bold text-center flex items-center justify-center gap-2 transition-colors">
                          <ScrollText size={16} /> Reserve Table
                        </a>
                      )}
                      {(!activePlace.reserveTable && activePlace.booking) && (
                        <a href={activePlace.booking !== '#' ? activePlace.booking : `https://www.google.com/search?q=${encodeURIComponent(activePlace.name + ' booking')}`} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[100px] py-3.5 px-4 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-400 font-bold text-center flex items-center justify-center gap-2 transition-colors">
                          <ExternalLink size={16} /> Book Now
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Fun Fact ── */}
        <section>
          <div className="relative rounded-3xl overflow-hidden border border-orange-500/20 bg-gradient-to-r from-orange-950/60 via-amber-950/40 to-yellow-950/60 p-8 md:p-12 flex flex-col md:flex-row items-center gap-6">
            <div className="text-6xl md:text-8xl">🍲</div>
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-orange-300 mb-2">Did You Know?</h3>
              <p className="text-slate-300 leading-relaxed max-w-2xl">
                Hyderabadi Biryani was born in the royal kitchens of Nizam Mir Qamar-ud-Din Khan in the early 18th century.
                Today, Hyderabad sells over <span className="text-orange-400 font-bold">1 crore plates of biryani per day</span>,
                making it the biryani capital of the world.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default FoodPage;
