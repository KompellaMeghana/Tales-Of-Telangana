import { useState } from 'react';
import { CalendarDays, MapPin, Search, ChevronRight, Star, X, Flame, Ticket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EVENTS = [
  // ── MAJOR FESTIVALS ─────────────────────────────────────────────────────────
  { 
    id: 'e001', 
    name: 'Bathukamma Festival', 
    district: 'Hyderabad & State-wide', 
    date: 'Oct 2–11, 2025', 
    month: 9,
    category: 'Festival', 
    description: 'The floral festival of Telangana where women arrange flowers in concentric layers and perform group dances. A UNESCO-recognized intangible cultural heritage celebrated across all of Telangana.',
    image: '/event_bathukamma.png', 
    highlight: true,
    venue: 'Public Gardens & Tank Bund',
    isFree: true,
    history: 'Bathukamma means "Mother Goddess come Alive". It honors the relationship between earth, water, and humans.',
    rituals: ['Floral Arrangement', 'Group Songs', 'Immersion in Lakes'],
    tips: ['Visit Tank Bund on the final day', 'Participate in local colony celebrations']
  },
  { 
    id: 'e002', 
    name: 'Bonalu Festival', 
    district: 'Hyderabad', 
    date: 'Jul 13–27, 2025', 
    month: 6,
    category: 'Festival', 
    description: 'A major Hindu festival of Telangana where Goddess Mahakali is worshipped with offerings of food, processions, and folk music across the Old City. Thousands carry sacred pots on their heads.',
    image: '/event_bonalu.png', 
    highlight: true,
    venue: 'Golconda Fort & Ujjaini Mahakali Temple',
    isFree: true,
    history: 'Started during the plague in 1813; people believed worshipping Mahakali would ward off the disease.',
    rituals: ['Bonam Offering', 'Pothuraju Dance', 'Rangam (Oracle)'],
    tips: ['Wear traditional attire', 'Visit the Secunderabad Mahakali temple early morning']
  },
  { 
    id: 'e003', 
    name: 'Sammakka Saralamma Jatara', 
    district: 'Mulugu', 
    date: 'Feb 12–15, 2026', 
    month: 1,
    category: 'Jatara', 
    description: 'The world\'s largest tribal fair held biennially at Medaram. Over 1 crore devotees gather to worship the tribal goddesses Sammakka and Saralamma across four sacred days.',
    image: '/event_sammakka.png', 
    highlight: true,
    venue: 'Medaram Village, Mulugu',
    isFree: true,
    history: 'Commemorates the fight of a mother and daughter duo against the reigning Kakatiya kings against an unjust tax.',
    rituals: ['Jaggery Offering (Bangaru)', 'Holy Dip in Jampanna Vagu', 'Tribal Rituals'],
    tips: ['Book accommodation months in advance', 'Use the dedicated bus services']
  },
  { 
    id: 'e008', 
    name: 'Telangana Formation Day', 
    district: 'All Districts', 
    date: 'Jun 2, 2026', 
    month: 5,
    category: 'State Celebration', 
    description: 'Statewide celebrations marking the formation of Telangana state on June 2, 2014. Grand cultural programs, parades, and illumination events across all 33 districts.',
    image: '/event_formation_day.png', 
    highlight: true,
    venue: 'Secretariat & District HQs',
    isFree: true,
    history: 'Commemorates the 2014 attainment of statehood after a decade-long movement.',
    rituals: ['Flag Hoisting', 'Cultural Parades', 'Awards Ceremony'],
    tips: ['See the illumination of public buildings in Hyderabad']
  },
  // ── CULTURAL FESTIVALS ────────────────────────────────────────────────────────
  { 
    id: 'e004', 
    name: 'Deccan Festival', 
    district: 'Hyderabad', 
    date: 'Feb 20–24, 2026', 
    month: 1,
    category: 'Cultural', 
    description: 'A five-day cultural extravaganza showcasing the Nizam-era heritage through qawwali performances, mushairas, craft exhibitions, and traditional cuisine at the iconic Chowmahalla Palace.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/ce/Chowmahalla_Palace_01.jpg', 
    highlight: false,
    venue: 'Chowmahalla Palace & Shilparamam',
    isFree: false,
    history: 'Organized by the Telangana Tourism Department to keep the Qutb Shahi and Nizam cultural traditions alive for future generations.',
    rituals: ['Ghazal Nights', 'Nawab Food Stalls', 'Craft Mela'],
    tips: ['Attend the evening Qawwali at the Tombs']
  },
  { 
    id: 'e006', 
    name: 'Hyderabad Literary Festival', 
    district: 'Hyderabad', 
    date: 'Jan 24–26, 2026', 
    month: 0,
    category: 'Cultural', 
    description: 'A premier literary gathering bringing together award-winning authors, poets, and thinkers from across India for panel discussions, book launches, and workshops on literature and culture.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ac/Salar_Jung_Museum%2C_Hyderabad%2C_India.jpg', 
    highlight: false,
    venue: 'Salar Jung Museum & Vidyaranya High School',
    isFree: true,
    history: 'A multi-disciplinary festival that goes beyond books to celebrate music, art, and cinema of Hyderabad.',
    rituals: ['Author Talks', 'Workshops', 'Language Spotlights'],
    tips: ['Register online in advance', 'Check the workshop schedule']
  },
  {
    id: 'e013',
    name: 'Hyderabad Food Festival',
    district: 'Hyderabad',
    date: 'Dec 20–25, 2025',
    month: 11,
    category: 'Cultural',
    description: 'A grand culinary celebration of Hyderabad\'s iconic food heritage — from Dum Biryani and Haleem to Irani chai and Osmania biscuits. Top restaurants, street food stalls, and live cook-offs.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Hyderabadi_Mutton_Haleem.jpg',
    highlight: false,
    venue: 'Necklace Road & Shilparamam',
    isFree: true,
    history: 'Started to celebrate Hyderabad as the culinary capital of India, where Mughal and Telugu cuisines blended for 400 years.',
    rituals: ['Biryani Cook-off', 'Haleem Tasting', 'Street Food Walk'],
    tips: ['Come hungry!', 'Try the midnight biryani at Shah Ghouse']
  },
  {
    id: 'e014',
    name: 'Shilparamam Crafts Festival',
    district: 'Hyderabad',
    date: 'Nov 1–10, 2025',
    month: 10,
    category: 'Cultural',
    description: 'A vibrant crafts mela at the arts and crafts village showcasing artisans from all 33 districts of Telangana. Ikat weaving, Nirmal paintings, Bidri work, and tribal jewellery on display.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Entrance_of_Shilparamam%2C_Jubileehills.jpg/960px-Entrance_of_Shilparamam%2C_Jubileehills.jpg',
    highlight: false,
    venue: 'Shilparamam, Hi-Tech City',
    isFree: false,
    history: 'Established to provide a dedicated platform for traditional artisans across Telangana to market their GI-tagged crafts.',
    rituals: ['Live Weaving Demos', 'Craft Workshops', 'Folk Performances'],
    tips: ['Buy directly from artisans for authentic prices', 'Workshop registration opens online']
  },
  // ── HERITAGE EVENTS ──────────────────────────────────────────────────────────
  { 
    id: 'e005', 
    name: 'Ramappa Temple Utsavalu', 
    district: 'Mulugu', 
    date: 'Jan 12–14, 2026', 
    month: 0,
    category: 'Heritage', 
    description: 'Annual cultural festival at the UNESCO World Heritage Ramappa Temple celebrating the magnificent Kakatiya art, dance, and music in the 800-year-old temple complex.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Ramappa_Temple_%28Human_Scale%29.jpg', 
    highlight: false,
    venue: 'Ramappa Temple, Palampet',
    isFree: true,
    history: 'Celebrates the 800-year legacy of the architectural marvel built by General Recherla Rudra under King Ganapati Deva.',
    rituals: ['Perini Shiva Tandavam Dance', 'Classical Music', 'Light Show'],
    tips: ['Great for photography', 'Stay at Haritha Resorts nearby']
  },
  { 
    id: 'e007', 
    name: 'Golconda Sound & Light Show', 
    district: 'Hyderabad', 
    date: 'Daily (year-round)', 
    month: -1,
    category: 'Heritage', 
    description: 'A spectacular sound and light show at the magnificent Golconda Fort narrating its 400-year history through dramatic lighting, music, and narration in both English and Telugu.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Golconda_Fort_005.jpg', 
    highlight: false,
    venue: 'Golconda Fort, Hyderabad',
    isFree: false,
    history: 'The show highlights the dramatic rise and fall of the Qutb Shahi dynasty and the secrets of the Golconda diamond mines.',
    rituals: ['Evening Spectacle', 'Historical Narration'],
    tips: ['Carry a light jacket in winter', 'Reach 30 mins early for good seats']
  },
  { 
    id: 'e009', 
    name: 'Warangal Heritage Week', 
    district: 'Warangal', 
    date: 'Dec 1–7, 2025', 
    month: 11,
    category: 'Heritage', 
    description: 'A week-long celebration of the Kakatiya dynasty\'s glorious legacy with guided fort tours, classical Perini dance performances at the Warangal Fort, and Kakatiya craft melas.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Shiv_Linga_at_Warangal_Fort_Complex.jpg', 
    highlight: false,
    venue: 'Warangal Fort & Hanamkonda',
    isFree: true,
    history: 'Promotes local tourism and awareness about the magnificent medieval Deccan history under the Kakatiya kings.',
    rituals: ['Heritage Walks', 'Photo Exhibitions', 'Local Cuisine Fairs'],
    tips: ['Join the guided heritage walk on Sunday morning']
  },
  {
    id: 'e015',
    name: 'Qutb Shahi Heritage Festival',
    district: 'Hyderabad',
    date: 'Mar 15–17, 2026',
    month: 2,
    category: 'Heritage',
    description: 'A heritage festival at the magnificent Qutb Shahi Tombs celebrating the Indo-Iranian architectural legacy. Ghazal performances, heritage walks, and Nizam-era food stalls in lantern-lit surroundings.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Qutb_Shahi_Tomb_5.jpg',
    highlight: false,
    venue: 'Qutb Shahi Tombs, Ibrahim Bagh',
    isFree: false,
    history: 'The Qutb Shahi rulers reigned for 170 years and left an indelible mark on Hyderabad through architecture, poetry, and cuisine.',
    rituals: ['Lantern Walk', 'Ghazal Evening', 'Persian Poetry Recital'],
    tips: ['Book tickets online', 'The tombs look magical under floodlights']
  },
  {
    id: 'e016',
    name: 'Charminar Festival of Lights',
    district: 'Hyderabad',
    date: 'Nov 7–9, 2025',
    month: 10,
    category: 'Heritage',
    description: 'The iconic Charminar is illuminated with thousands of lights during the Ramzan season, turning the Old City into a magical spectacle. Laad Bazaar comes alive with special shopping and food stalls.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg',
    highlight: false,
    venue: 'Charminar & Laad Bazaar',
    isFree: true,
    history: 'A tradition dating back to Nizam-era celebrations when the old city would be illuminated during Eid and special occasions.',
    rituals: ['Light Viewing', 'Bangle Shopping', 'Street Food'],
    tips: ['Visit after 8 PM for full illumination effect', 'Try Hyderabadi Haleem at nearby stalls']
  },
  // ── JATARA / TRIBAL ────────────────────────────────────────────────────────────
  { 
    id: 'e010', 
    name: 'Nagoba Jatara', 
    district: 'Adilabad', 
    date: 'Jan 28 – Feb 1, 2026', 
    month: 0,
    category: 'Jatara', 
    description: 'A sacred tribal festival of the Mesaram clan of Gond tribes held at Keslapur village in Adilabad. One of the most spiritually significant tribal festivals in all of Telangana.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/Nagoba_Temple.jpg', 
    highlight: false,
    venue: 'Keslapur Village, Adilabad',
    isFree: true,
    history: 'Dedicated to the Serpent God Nagoba, attracting Gond tribal communities from Telangana, Maharashtra, and Chhattisgarh.',
    rituals: ['Maha Puja', 'Tribal Koya Dances', 'Beting Ceremony', 'Serpent Worship'],
    tips: ['Excellent for tribal photography', 'Respect tribal customs and dress modestly']
  },
  {
    id: 'e017',
    name: 'Medaram Jatara (Sammakka)',
    district: 'Mulugu',
    date: 'Feb 12–15, 2028',
    month: 1,
    category: 'Jatara',
    description: 'The biennial Sammakka Saralamma Jatara at Medaram is the world\'s largest tribal congregation. Held in the deep forests, tribal deities are worshipped with jaggery offerings and sacred river dips.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Sammakka_gadde_at_sammakka_saarakka_jatara.jpg/960px-Sammakka_gadde_at_sammakka_saarakka_jatara.jpg',
    highlight: false,
    venue: 'Medaram, Mulugu District',
    isFree: true,
    history: 'The Jatara honors the martyrdom of Sammakka and Saralamma who resisted the Kakatiya rulers. It symbolizes tribal resistance and divine feminine power.',
    rituals: ['Bangaru (Gold) Offering', 'Jampanna Vagu Dip', 'Tribal Procession'],
    tips: ['Plan for overnight stays', 'State government arranges free buses']
  },
  {
    id: 'e018',
    name: 'Kondagattu Hanuman Jayanti',
    district: 'Jagtial',
    date: 'Apr–May (Chaitra Purnima)',
    month: 3,
    category: 'Religious',
    description: 'A massive gathering of devotees in saffron robes at the Kondagattu Anjaneya Swamy Temple. Lakhs of devotees perform Deeksha and trek to the hilltop for Hanuman Jayanti.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/Kondagattu_temple_near_Karimnagar%2C_India.jpg',
    highlight: false,
    venue: 'Kondagattu, Jagtial',
    isFree: true,
    history: 'The temple is believed to be over 400 years old, built by a cowherd who found the self-manifested idol of Lord Hanuman.',
    rituals: ['Hanuman Deeksha', 'Hill Trek', 'Saffron Robes', 'Mass Bhajans'],
    tips: ['Reach early to avoid crowds', 'Special Telangana TSRTC buses run during festival']
  },
  // ── RELIGIOUS / TEMPLE FESTIVALS ────────────────────────────────────────────
  {
    id: 'e019',
    name: 'Vaikunta Ekadasi at Bhadrachalam',
    district: 'Bhadradri Kothagudem',
    date: 'Jan 10, 2026',
    month: 0,
    category: 'Religious',
    description: 'The holiest Vaishnava festival at the revered Bhadrachalam Rama temple on the banks of Godavari. Hundreds of thousands gather for the Vaikunta Dwara darshan on this auspicious night.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Bhadrachalam_temple_View_from_Lord_Narasimha_Temple_in_2015_%28cropped%29.JPG',
    highlight: false,
    venue: 'Bhadrachalam Temple, Godavari',
    isFree: true,
    history: 'Vaikunta Ekadasi marks the day when the gates of Vaikunta (Lord Vishnu\'s abode) open. Devotees believe darshan on this day grants moksha.',
    rituals: ['Vaikunta Dwara Darshan', 'All-Night Bhajans', 'Godavari Dip', 'Rathotsavam'],
    tips: ['Book special darshan tickets in advance', 'The Godavari river view at dawn is spectacular']
  },
  {
    id: 'e020',
    name: 'Maha Shivaratri at Vemulawada',
    district: 'Rajanna Sircilla',
    date: 'Feb 26, 2026',
    month: 1,
    category: 'Religious',
    description: 'Lakhs of devotees descend on the Vemulawada Sri Raja Rajeswara Swamy temple — called \'Dakshina Kashi\' — for the grand Maha Shivaratri celebrations with all-night vigils and abhishekams.',
    image: '/event_vemulawada.png',
    highlight: false,
    venue: 'Vemulawada Temple, Rajanna Sircilla',
    isFree: true,
    history: 'Vemulawada is one of the most revered Shiva temples in South India, sometimes called the Dakshina Kashi of Telangana.',
    rituals: ['All-Night Vigil', 'Rudrabhishekam', 'Mass Procession', 'Lingam Worship'],
    tips: ['Book accommodation in Karimnagar', 'State arranges special buses from all districts']
  },
  {
    id: 'e021',
    name: 'Yadadri Temple Brahmotsavam',
    district: 'Yadadri Bhuvanagiri',
    date: 'Mar 15–22, 2026',
    month: 2,
    category: 'Religious',
    description: 'The grand Brahmotsavam festival at the newly renovated Yadadri Lakshmi Narasimha Swamy temple — the most sacred Vaishnava temple in Telangana — with elaborate rituals, chariot processions, and cultural programs.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Yadadri_Temple_on_the_hilltop.jpg',
    highlight: false,
    venue: 'Yadadri Temple, Yadagirigutta',
    isFree: true,
    history: 'Yadadri is one of the 108 Divya Desams of Lord Vishnu. The temple was recently renovated at a cost of ₹1800 crore with golden vimana.',
    rituals: ['Golden Chariot Procession', 'Sahasra Deepotsavam', 'Suprabhatam', 'Pushpa Yagam'],
    tips: ['Book darshan tickets on TTD website', 'The golden vimana glows at sunrise — photograph then']
  },
  // ── NATURE & SEASONAL ────────────────────────────────────────────────────────
  { 
    id: 'e011', 
    name: 'Nizamabad Marigold Festival', 
    district: 'Nizamabad', 
    date: 'Nov 15–30, 2025', 
    month: 10,
    category: 'Nature', 
    description: 'Nizamabad district comes alive with vast seas of golden marigold fields stretching to the horizon during harvest season. Farmers open their fields for visitors, photography, and hands-on flower picking.',
    image: '/event_marigold.png', 
    highlight: false,
    venue: 'Bodhan Road Marigold Fields, Nizamabad',
    isFree: true,
    history: 'Nizamabad produces 70% of India\'s marigold exports. What began as a farm visit trend became a celebrated seasonal festival attracting thousands of visitors.',
    rituals: ['Flower Picking', 'Photography Tours', 'Farm-to-Table Meals'],
    tips: ['Visit early morning for the best golden light', 'November–December is peak marigold season']
  },
  {
    id: 'e022',
    name: 'Kuntala Waterfall Utsav',
    district: 'Adilabad',
    date: 'Aug–Sep (Monsoon)',
    month: 7,
    category: 'Nature',
    description: 'Telangana\'s highest waterfall at its monsoon peak — 147 feet of pure thundering water surrounded by lush Sahyadri forests. A seasonal celebration with tribal communities and nature walks.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Kuntala-waterfalls1.jpg',
    highlight: false,
    venue: 'Kuntala Waterfall, Adilabad',
    isFree: true,
    history: 'Kuntala is Telangana\'s largest and most powerful waterfall, swelling dramatically during the southwest monsoon when tribal communities gather to celebrate.',
    rituals: ['Nature Trek', 'Tribal Village Visit', 'Photography Walk'],
    tips: ['Best visited after heavy rainfall', 'Wear sturdy footwear for rocky terrain']
  },
  {
    id: 'e023',
    name: 'Pakhal Lake Bird Festival',
    district: 'Warangal',
    date: 'Dec–Jan (Winter)',
    month: 11,
    category: 'Nature',
    description: 'The 13th-century Kakatiya-era Pakhal Lake becomes a paradise for birdwatchers as thousands of migratory birds arrive from Central Asia and Siberia during winter months.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Pakhal_Lake_Telangana.jpg',
    highlight: false,
    venue: 'Pakhal Lake Wildlife Sanctuary, Warangal',
    isFree: false,
    history: 'Built by the Kakatiyas in 1213 AD, Pakhal Lake is now a wildlife sanctuary attracting over 120 species of resident and migratory birds each winter.',
    rituals: ['Bird Watching', 'Boat Rides', 'Nature Photography'],
    tips: ['Carry binoculars', 'Dawn and dusk are the best times for bird activity']
  },
  // ── SPORTS & MODERN ─────────────────────────────────────────────────────────
  { 
    id: 'e012', 
    name: 'Hyderabad Marathon', 
    district: 'Hyderabad', 
    date: 'Aug 24, 2025', 
    month: 7,
    category: 'Sports', 
    description: 'The Hyderabad 10K Run & Half Marathon attracting thousands of runners through iconic city landmarks including the scenic Hussain Sagar Lake and historic Tank Bund.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/de/HussainSagar_Moon_Rise.jpg', 
    highlight: false,
    venue: 'Necklace Road to Gachibowli',
    isFree: false,
    history: 'Established to promote health, fitness, and the spirit of community in Hyderabad, India\'s premier technology hub.',
    rituals: ['10K Run', 'Half Marathon', 'Fun Run'],
    tips: ['Register early for discounted slots', 'Carry your own water bottle']
  },
  {
    id: 'e024',
    name: 'Hyderabad Polo & Golf Season',
    district: 'Hyderabad',
    date: 'Oct–Mar (Season)',
    month: 9,
    category: 'Sports',
    description: 'The annual Hyderabad polo season at the historic Hyderabad Polo Club — one of India\'s oldest — continues the Nizam-era sporting legacy with tournaments, galas, and equestrian events.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Polo_jaipur.jpg',
    highlight: false,
    venue: 'Hyderabad Polo & Race Club, Secunderabad',
    isFree: false,
    history: 'The Hyderabad Polo Club dates back to the Nizam era of the 18th century, making it one of the oldest polo clubs in Asia.',
    rituals: ['Polo Matches', 'Fashion Gala', 'Equestrian Show'],
    tips: ['Semi-formal attire is appreciated', 'Check club website for match schedules']
  },
];

const CATEGORIES = ['All','Festival','Jatara','Cultural','Heritage','Religious','Nature','Sports','State Celebration'];

const MONTHS = [
  'All Months', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState(-1);
  const [activeEvent, setActiveEvent] = useState<any>(null);

  const filtered = EVENTS.filter(e => {
    const matchesCat = cat === 'All' || e.category === cat;
    const matchesMonth = selectedMonth === -1 || e.month === selectedMonth || e.month === -1;
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
                         e.district.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesMonth && matchesSearch;
  });

  const featured = EVENTS.filter(e => e.highlight);

  const getCalendarLink = (e: any) => {
    const title = encodeURIComponent(e.name);
    const details = encodeURIComponent(e.description);
    const location = encodeURIComponent(`${e.venue}, ${e.district}`);
    return `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}&sf=true&output=xml`;
  };

  const categoryColors: Record<string, string> = {
    'Festival': 'bg-pink-500',
    'Jatara': 'bg-orange-500',
    'Cultural': 'bg-purple-500',
    'Heritage': 'bg-amber-600',
    'Religious': 'bg-yellow-500',
    'Nature': 'bg-green-500',
    'Sports': 'bg-blue-500',
    'State Celebration': 'bg-red-500',
  };

  return (
    <div className="animate-fade-in min-h-screen pb-20">
      {/* Hero */}
      <div className="relative h-[420px] overflow-hidden">
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/9f/Bathukamma_festival.jpg"
          alt="Events & Festivals" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-dark-bg" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
            <span className="text-brand-400 text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Cultural Heritage</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 drop-shadow-2xl">Events & Festivals</h1>
            <p className="text-slate-200 text-lg max-w-2xl font-medium leading-relaxed">
              Experience the vibrant soul of Telangana through its grand jataras, 
              floral festivals, heritage celebrations, and modern sporting events.
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="bg-brand-500/20 border border-brand-500/40 text-brand-400 px-4 py-1.5 rounded-full text-sm font-bold">
                <Flame size={14} className="inline mr-1" />{EVENTS.length} Events
              </span>
              <span className="bg-white/10 border border-white/20 text-white px-4 py-1.5 rounded-full text-sm font-bold">
                All 33 Districts
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 -mt-10 relative z-10">
        {/* Month Selector */}
        <div className="glass rounded-3xl p-6 mb-10 shadow-2xl border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <CalendarDays size={20} className="text-brand-500" />
            <h2 className="text-lg font-bold text-white">Event Calendar</h2>
            <span className="ml-auto text-slate-500 text-sm">{filtered.length} events found</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
            {MONTHS.map((m, i) => (
              <button
                key={m}
                onClick={() => setSelectedMonth(i - 1)}
                className={`px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                  selectedMonth === i - 1 
                  ? 'bg-brand-500 text-black shadow-lg shadow-brand-500/20 scale-105' 
                  : 'bg-dark-card/50 text-slate-400 hover:text-white border border-white/5 hover:border-brand-500/30'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Section */}
        {selectedMonth === -1 && !search && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-display font-bold text-white flex items-center gap-3">
                <Star size={28} className="text-brand-500 fill-brand-500/20"/>
                Major Celebrations
              </h2>
              <span className="text-slate-500 text-sm">{featured.length} featured events</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((e, idx) => (
                <motion.div 
                  key={e.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setActiveEvent(e)}
                  className="group relative h-[380px] rounded-[2rem] overflow-hidden cursor-pointer shadow-2xl"
                >
                  <img src={e.image} alt={e.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className={`text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${categoryColors[e.category] || 'bg-brand-500'}`}>
                      {e.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-3 mb-2 group-hover:text-brand-400 transition-colors">{e.name}</h3>
                    <div className="flex items-center flex-col gap-1 text-slate-300 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span className="flex items-center gap-1.5"><CalendarDays size={12} className="text-brand-500"/>{e.date}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={12} className="text-brand-500"/>{e.district}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Search & Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 items-end lg:items-center">
          <div className="relative flex-1 group w-full">
            <Search size={22} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-500 transition-colors"/>
            <input 
              value={search} 
              onChange={e => setSearch(e.target.value)}
              placeholder="Search festivals, districts, or traditions..."
              className="w-full pl-14 pr-6 py-5 bg-dark-card/50 rounded-[2rem] border-2 border-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-brand-500/50 backdrop-blur-xl transition-all shadow-inner"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 w-full lg:w-auto no-scrollbar">
            {CATEGORIES.map(c => (
              <button 
                key={c} 
                onClick={() => setCat(c)}
                className={`px-5 py-4 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
                  cat === c 
                  ? 'bg-brand-500 text-black' 
                  : 'bg-dark-card border border-white/5 text-slate-400 hover:text-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Events Count Banner */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px flex-1 bg-white/5" />
          <span className="text-slate-500 text-sm font-medium px-4">
            Showing {filtered.length} of {EVENTS.length} events
          </span>
          <div className="h-px flex-1 bg-white/5" />
        </div>

        {/* Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-24 text-slate-500 bg-dark-card/20 rounded-[3rem] border-2 border-dashed border-white/5">
              <CalendarDays size={64} className="mx-auto mb-6 opacity-20"/>
              <p className="text-2xl font-display font-bold">No events found for this selection</p>
              <button onClick={() => {setCat('All'); setSelectedMonth(-1); setSearch('');}} className="text-brand-500 mt-4 hover:underline">Clear all filters</button>
            </div>
          )}
          {filtered.map((e, idx) => (
            <motion.div 
              key={e.id} 
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onClick={() => setActiveEvent(e)}
              className="glass rounded-3xl overflow-hidden flex flex-col sm:flex-row group hover:border-brand-500/30 transition-all duration-300 cursor-pointer shadow-xl"
            >
              <div className="sm:w-44 h-48 sm:h-auto shrink-0 overflow-hidden relative">
                <img src={e.image} alt={e.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <div className={`absolute top-4 left-4 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md ${categoryColors[e.category] || 'bg-brand-500'}`}>
                   {e.category}
                </div>
                {e.isFree && (
                  <div className="absolute bottom-3 left-3 bg-green-500/90 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded">FREE</div>
                )}
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors leading-tight">{e.name}</h3>
                  <div className="flex flex-col gap-2 mb-4">
                    <span className="flex items-center gap-2 text-slate-400 text-sm">
                      <CalendarDays size={14} className="text-brand-500"/>
                      {e.date}
                    </span>
                    <span className="flex items-center gap-2 text-slate-400 text-sm">
                      <MapPin size={14} className="text-brand-500"/>
                      {e.district}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{e.description}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-brand-500 text-xs font-bold flex items-center gap-1">
                    Explore Details <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {activeEvent && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setActiveEvent(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-4xl bg-dark-card rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col md:flex-row max-h-[90vh]"
            >
              <div className="md:w-2/5 relative h-64 md:h-auto">
                <img src={activeEvent.image} alt={activeEvent.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card md:bg-gradient-to-r md:from-transparent md:to-dark-card" />
                <div className={`absolute top-6 left-6 text-white text-xs font-black uppercase px-3 py-1.5 rounded-full ${categoryColors[activeEvent.category] || 'bg-brand-500'}`}>
                  {activeEvent.category}
                </div>
              </div>
              <div className="flex-1 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                <button 
                  onClick={() => setActiveEvent(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
                >
                  <X size={20} />
                </button>
                
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-2 mb-6">{activeEvent.name}</h2>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="space-y-1">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Date & Time</p>
                    <p className="text-white font-medium flex items-center gap-2"><CalendarDays size={16} className="text-brand-500" /> {activeEvent.date}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">District</p>
                    <p className="text-white font-medium flex items-center gap-2"><MapPin size={16} className="text-brand-500" /> {activeEvent.district}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Venue</p>
                    <p className="text-brand-400 font-medium">{activeEvent.venue}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Entry</p>
                    <p className={`font-bold uppercase text-sm ${activeEvent.isFree ? 'text-green-400' : 'text-orange-400'}`}>
                      {activeEvent.isFree ? 'Free Admission' : 'Ticketed Event'}
                    </p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-white font-bold mb-3 border-l-4 border-brand-500 pl-4 uppercase tracking-wider text-sm">About the Celebration</h4>
                    <p className="text-slate-300 leading-relaxed italic border-l-2 border-white/5 pl-4">{activeEvent.description}</p>
                  </div>
                  {activeEvent.history && (
                    <div>
                      <h4 className="text-white font-bold mb-3 border-l-4 border-brand-500/50 pl-4 uppercase tracking-wider text-sm">Historical Context</h4>
                      <p className="text-slate-400 leading-relaxed pl-4">{activeEvent.history}</p>
                    </div>
                  )}
                  <div className="bg-white/5 rounded-3xl p-6">
                    <h4 className="text-brand-400 font-bold mb-3 flex items-center gap-2 text-sm uppercase"><Star size={16}/> Rituals & Activities</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeEvent.rituals?.map((r: string) => (
                        <span key={r} className="px-3 py-1 bg-brand-500/10 text-brand-400 rounded-lg text-xs font-bold border border-brand-500/20">{r}</span>
                      ))}
                    </div>
                  </div>
                  {activeEvent.tips && (
                    <div className="bg-amber-500/5 rounded-3xl p-6 border border-amber-500/10">
                      <h4 className="text-amber-400 font-bold mb-3 text-sm uppercase">Visitor Tips</h4>
                      <ul className="space-y-2">
                        {activeEvent.tips.map((t: string) => (
                          <li key={t} className="text-slate-400 text-sm flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">•</span> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-4 mt-6">
                    {!activeEvent.isFree && (
                      <a 
                        href={`https://in.bookmyshow.com/explore/home/hyderabad`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full bg-[#E03A4C] hover:bg-[#F25162] text-white py-4 rounded-2xl font-black transition-all transform active:scale-95 shadow-xl shadow-[#E03A4C]/20"
                      >
                        <Ticket size={20} />
                        Get Tickets on BookMyShow
                      </a>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <a 
                        href={getCalendarLink(activeEvent)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-3 w-full bg-brand-500 hover:bg-brand-400 text-black py-4 rounded-2xl font-black transition-all transform active:scale-95 shadow-xl shadow-brand-500/10"
                      >
                        <CalendarDays size={20} />
                        ADD TO CALENDAR
                      </a>
                      <button className="flex items-center justify-center gap-3 w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-4 rounded-2xl font-bold transition-all">
                        <Star size={20} />
                        SAVE TO WISHLIST
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
