import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenerativeAI } from '@google/generative-ai';

// ── Gemini Setup ──────────────────────────────────────────────────────────────
const RAW_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
const API_KEY = RAW_KEY && RAW_KEY.startsWith('AIza') ? RAW_KEY : undefined;

const SYSTEM_PROMPT = `You are "Telangana Guide" — a warm, knowledgeable AI travel & culture assistant for Telangana, India.
You help with places, food, festivals, hotels, transport, history, politics, geography, and culture.
Be concise (2-4 sentences unless asked for detail). Use bullet points with •. Answer in the user's language.
If completely off-topic (global news, cooking recipes), gently redirect to Telangana topics.`;

const QUICK_TIPS = [
  'When was Telangana formed?',
  'Best places in Hyderabad?',
  'Famous food of Telangana?',
  'Top heritage sites?',
  'Budget hotels in Hyderabad?',
];

type Message = { sender: 'bot' | 'user'; text: string };

// ── Knowledge Base ────────────────────────────────────────────────────────────
interface KBEntry { keywords: string[]; pattern: RegExp; answer: string }

const KB: KBEntry[] = [
  {
    keywords: ['formed', 'formation', '2014', '29th state', 'when created', 'when established', 'which year', 'year of formation'],
    pattern: /(form|creat|establish|2014|29th|which year)/i,
    answer: 'Telangana was formed on **June 2, 2014**, becoming India\'s 29th state. It was carved out of Andhra Pradesh after a decades-long movement. Hyderabad is its capital. 🎉'
  },
  {
    keywords: ['ex cm', 'ex-cm', 'former cm', 'previous cm', 'past cm', 'kcr', 'chandrashekar rao', 'trs', 'brs', 'who was chief minister'],
    pattern: /(ex.?cm|former cm|previous cm|kcr|chandrashekar|trs|brs)/i,
    answer: 'Former Chief Ministers of Telangana 🏛️\n• **K. Chandrashekar Rao (KCR)** — First CM (2014–2023), founder of TRS/BRS party\n• He led the state movement and served two consecutive terms\n• Lost to Congress in December 2023 elections\n• **A. Revanth Reddy** (INC) is the current CM since Dec 2023'
  },
  {
    keywords: ['current cm', 'chief minister', 'cm of telangana', 'revanth', 'who is cm', 'who governs'],
    pattern: /(current cm|chief minister|cm of|who.*cm|revanth|who governs)/i,
    answer: 'The current Chief Minister of Telangana is **A. Revanth Reddy** (Indian National Congress), who came to power in December 2023 after a landmark election victory over KCR\'s BRS party. 🏛️'
  },
  {
    keywords: ['capital', 'capital city', 'capital of telangana'],
    pattern: /(capital of telangana|capital city)/i,
    answer: 'Hyderabad is the capital of Telangana. 🏙️ It serves as a shared capital with Andhra Pradesh. Known as the "City of Pearls", it\'s India\'s major IT and heritage hub.'
  },
  {
    keywords: ['population', 'how many people', 'people live in telangana'],
    pattern: /(population|how many people)/i,
    answer: 'Telangana has a population of approximately **3.5 crore (35 million)**. Hyderabad alone is home to over 1 crore people, making it the most populous city in the state. 👥'
  },
  {
    keywords: ['district', 'how many districts', 'total districts', 'districts in telangana'],
    pattern: /(how many district|total district|districts in)/i,
    answer: 'Telangana has **33 districts**. Major ones include Hyderabad, Warangal, Nizamabad, Karimnagar, Khammam, Nalgonda, Adilabad, and Rangareddy. 🗺️'
  },
  {
    keywords: ['area', 'size', 'sq km', 'how big', 'how large', 'square kilometre'],
    pattern: /(area|size|sq km|how big|how large)/i,
    answer: 'Telangana covers **1,12,077 sq km**, making it the 12th largest state in India. It lies on the Deccan Plateau in south-central India. 📏'
  },
  {
    keywords: ['best time', 'when to visit', 'weather', 'climate', 'season', 'temperature'],
    pattern: /(best time|when to visit|weather|climate|season)/i,
    answer: 'Best time to visit: **October to March** 🌸\n• Oct–Nov: Bathukamma festival + cool weather\n• Dec–Jan: Pleasant sightseeing (15–25°C)\n• Feb–Mar: Spring blooms\n• Avoid May–June (peak summer, 40°C+)'
  },
  {
    keywords: ['budget hotel', 'cheap hotel', 'affordable stay', 'budget stay', 'oyo', 'zostel', 'hostel', 'cheap accommodation'],
    pattern: /(budget hotel|cheap hotel|affordable|oyo|zostel|hostel)/i,
    answer: 'Budget Stays in Hyderabad 🏨\n• OYO Rooms — ₹500–900/night\n• FabHotel — ₹800–1,500/night\n• Zostel Hyderabad — ₹400/night (dorm)\n• Hotel Sitara Grand — ₹1,200/night\n• Best areas: Abids, Ameerpet, Secunderabad\nBook on MakeMyTrip or Goibibo!'
  },
  {
    keywords: ['luxury hotel', 'five star', '5 star', 'best hotel', 'taj hotel', 'itc kohenur', 'park hyatt'],
    pattern: /(luxury hotel|five star|5.?star|taj falaknuma|itc kohenur|park hyatt)/i,
    answer: 'Luxury Hotels in Hyderabad ✨\n• **Taj Falaknuma Palace** — Heritage hotel (₹25,000+)\n• **ITC Kohenur** — 5-star on the lake (₹12,000+)\n• **Park Hyatt** — HITEC City premium hotel\n• **Trident** — Banjara Hills\nBook directly for best rates!'
  },
  {
    keywords: ['hotel', 'stay', 'accommodation', 'where to stay', 'hotels in hyderabad'],
    pattern: /(hotel|stay|accommodation|where to stay)/i,
    answer: 'Hotels in Hyderabad 🏨\n• Budget (₹500–1,500): OYO, FabHotel, Zostel\n• Mid-range (₹2,000–5,000): Lemon Tree, Treebo, Novotel\n• Luxury (₹8,000+): Taj Falaknuma Palace, ITC Kohenur\n• Best areas: Banjara Hills, HITEC City\nBook via MakeMyTrip for deals!'
  },
  {
    keywords: ['food', 'eat', 'dish', 'cuisine', 'biryani', 'famous food', 'what to eat', 'telangana food'],
    pattern: /(food|eat|dish|cuisine|biryani|what to eat)/i,
    answer: 'Telangana is a foodie\'s paradise! 🍛\n• Hyderabadi Dum Biryani — the crown jewel\n• Sarva Pindi — spiced rice pancake\n• Pesarattu — green moong dosa\n• Gongura Mutton — tangy tamarind-leaf curry\n• Jonna Roti — sorghum flatbread\n• Qubani ka Meetha — apricot dessert'
  },
  {
    keywords: ['charminar', 'char minar'],
    pattern: /(charminar|char minar)/i,
    answer: 'Charminar 🕌 — built in 1591 CE by Sultan Muhammad Quli Qutb Shah. It stands 56m tall with four iconic minarets, the symbol of Hyderabad. The surrounding Laad Bazaar is famous for bangles, pearls, and attar!'
  },
  {
    keywords: ['golconda', 'golkonda', 'golconda fort'],
    pattern: /(golconda|golkonda)/i,
    answer: 'Golconda Fort 🏯\n• 13th-century fortress near Hyderabad\n• Famous acoustics — clap at entrance echoes to the top!\n• Kohinoor diamond originated here\n• Light & sound show at night is spectacular\n• Open 9am–5pm, entry ₹35 (Indian)'
  },
  {
    keywords: ['best places hyderabad', 'places in hyderabad', 'visit hyderabad', 'top places hyderabad', 'things to do hyderabad'],
    pattern: /(best places|top places|places in|things to do).*(hyderabad)/i,
    answer: 'Top Places in Hyderabad 🏰\n• Charminar & Laad Bazaar\n• Golconda Fort (light & sound show)\n• Ramoji Film City (world\'s largest studio)\n• Hussain Sagar Lake & Buddha Statue\n• Salar Jung Museum\n• Chowmahalla Palace\nStay in Banjara Hills or HITEC City!'
  },
  {
    keywords: ['hyderabad', 'hyd', 'city of pearls', 'city of nizams'],
    pattern: /(hyderabad|city of pearls|city of nizams)/i,
    answer: 'Hyderabad — City of Pearls 🏰\nMust-visit:\n• Charminar & Laad Bazaar\n• Golconda Fort\n• Ramoji Film City\n• Hussain Sagar Lake\n• Salar Jung Museum\n• Chowmahalla Palace\nStay in Banjara Hills or HITEC City!'
  },
  {
    keywords: ['ramappa', 'ramappa temple', 'unesco', 'world heritage'],
    pattern: /(ramappa|unesco|world heritage)/i,
    answer: 'Ramappa Temple 🏛️ (Rudresvara Temple)\n• UNESCO World Heritage Site since 2021\n• Built in 1213 CE by the Kakatiya dynasty\n• Near Mulugu, Warangal\n• Famous for "floating bricks" and stunning sculptures'
  },
  {
    keywords: ['warangal', 'kakatiya', 'kakatiya dynasty', 'kakatiya fort'],
    pattern: /(warangal|kakatiya)/i,
    answer: 'Warangal — Kakatiya Kingdom\'s Capital 👑\n• Ramappa Temple — UNESCO World Heritage\n• Warangal Fort — 13th-century ruins\n• Thousand Pillar Temple — stunning carvings\n• Pakhal Lake — nature retreat'
  },
  {
    keywords: ['bathukamma', 'floral festival', 'flower festival'],
    pattern: /(bathukamma)/i,
    answer: 'Bathukamma 🌺 — Telangana\'s most beloved festival!\n• Floral festival celebrating feminine life force\n• Women stack seasonal flowers into a conical structure\n• Celebrated for 9 days before Dasara (Sept–Oct)\n• Public holiday in Telangana!'
  },
  {
    keywords: ['bonalu', 'bonalu festival'],
    pattern: /(bonalu)/i,
    answer: 'Bonalu 🥘 — Grand folk festival!\n• Celebrated July–August (Ashadha Masam)\n• Women carry rice & jaggery offerings on their heads\n• Offered to Goddess Mahakali\n• Biggest celebrations at Golconda & Secunderabad'
  },
  {
    keywords: ['sammakka', 'saralamma', 'jatara', 'tribal festival', 'medaram'],
    pattern: /(sammakka|saralamma|jatara|medaram)/i,
    answer: 'Sammakka Saralamma Jatara 🌿 — Asia\'s largest tribal fair!\n• Held biennially at Medaram forest, Mulugu\n• Over 1 crore devotees in 4 days\n• Celebrates tribal goddesses Sammakka & Saralamma\n• Devotees offer jaggery equal to body weight'
  },
  {
    keywords: ['pochampally', 'ikat', 'ikat weaving', 'handloom'],
    pattern: /(pochampally|ikat|handloom)/i,
    answer: 'Pochampally Ikat 🧵\n• Famous for geometric ikat silk sarees\n• UNESCO intangible cultural heritage\n• Pochampally village, Bhongir district\n• Sarees range ₹2,000–₹50,000+'
  },
  {
    keywords: ['nirmal', 'nirmal toys', 'nirmal art'],
    pattern: /(nirmal toy|nirmal art|nirmal craft)/i,
    answer: 'Nirmal Arts 🎨\n• Hand-painted wooden toys & furniture from Adilabad\n• Natural colors from vegetables & minerals\n• GI Tag protected craft\n• Great authentic souvenir!'
  },
  {
    keywords: ['transport', 'how to reach', 'reach hyderabad', 'airport', 'railway station', 'metro', 'tsrtc bus'],
    pattern: /(transport|how to reach|airport|railway|metro|tsrtc)/i,
    answer: 'Getting to & around Telangana 🚀\n• ✈️ Rajiv Gandhi International Airport (HYD)\n• 🚂 Secunderabad & Hyderabad railway stations\n• 🚌 TSRTC buses across all 33 districts\n• 🚇 Hyderabad Metro (3 lines, affordable)\n• 🚕 Ola/Uber/Rapido within cities'
  },
  {
    keywords: ['waterfall', 'waterfalls', 'nature', 'wildlife', 'sanctuary', 'forest', 'national park'],
    pattern: /(waterfall|nature|wildlife|sanctuary|forest)/i,
    answer: 'Telangana\'s Natural Wonders 🌿\n• Bogatha Waterfalls — Jayashankar Bhupalpally\n• Kuntala Waterfalls — Adilabad (tallest!)\n• Pakhal Lake — Warangal\n• Kinnerasani Wildlife Sanctuary — Khammam\n• Kawal Tiger Reserve — Adilabad\nBest Oct–Jan!'
  },
  {
    keywords: ['shopping', 'market', 'bazaar', 'buy', 'souvenirs', 'pearls shopping'],
    pattern: /(shopping|market|bazaar|souvenirs)/i,
    answer: 'Shopping in Hyderabad 🛍️\n• Pearls: Laad Bazaar near Charminar\n• Bangles: Chudi Bazaar\n• Fabrics: Pochampally ikat, Gadwal silk\n• Handicrafts: Shilparamam village\n• Sweets: Karachi Bakery, Irani Chai at cafes\n• Malls: GVK One, Inorbit'
  },
  {
    keywords: ['it hub', 'technology', 'cyberabad', 'hitec city', 'software companies'],
    pattern: /(it hub|cyberabad|hitec|tech city)/i,
    answer: 'Hyderabad — India\'s Tech Capital 💻\n• HITEC City & Cyberabad — India\'s 2nd largest IT hub\n• Microsoft, Google, Amazon, Apple all have offices here\n• 5 lakh+ IT professionals\n• Known as "Cyberabad" alongside heritage "City of Nizams"'
  },
  {
    keywords: ['nizam', 'nizams', 'nizam history', 'nizam era'],
    pattern: /(nizam|sultanate)/i,
    answer: 'The Nizam Era 👑\n• Nizams ruled Hyderabad 1724–1948\n• Mir Osman Ali Khan was reportedly world\'s richest man\n• Built Chowmahalla Palace, Falaknuma Palace, Osmania University\n• Merged with India on September 17, 1948'
  },
  {
    keywords: ['liberation day', 'september 17', 'operation polo', 'police action', 'hyderabad merger'],
    pattern: /(liberation day|september 17|operation polo|police action)/i,
    answer: 'Hyderabad Liberation Day 🇮🇳 — September 17, 1948\n• Hyderabad was a princely state under Nizam Mir Osman Ali Khan\n• Nizam refused to join India after independence\n• Operation Polo (Police Action) by Indian Army\n• Celebrates Liberation Day every year!'
  },
  {
    keywords: ['economy', 'gdp', 'pharma', 'employment', 'growth rate', 'industries'],
    pattern: /(economy|gdp|pharma|employment|industries)/i,
    answer: 'Telangana\'s Economy 📈\n• One of India\'s fastest-growing states\n• Key sectors: IT, pharmaceuticals, agriculture, textiles\n• "Pharma City" near Hyderabad — world\'s largest pharma hub\n• Kaleshwaram project boosted agriculture'
  },
  {
    keywords: ['university', 'college', 'osmania', 'iiit hyderabad', 'nalsar', 'education'],
    pattern: /(university|college|osmania|iiit|nalsar)/i,
    answer: 'Top Institutions in Telangana 🎓\n• Osmania University — 100+ year old historic university\n• IIIT Hyderabad — premier tech institute\n• University of Hyderabad — national importance\n• BITS Pilani Hyderabad\n• NALSAR Law University'
  },
  {
    keywords: ['river', 'godavari river', 'krishna river', 'musi river', 'manjeera'],
    pattern: /(godavari river|krishna river|musi river|manjeera)/i,
    answer: 'Major Rivers of Telangana 🌊\n• **Godavari** — "Dakshina Ganga", sacred river in the north\n• **Krishna** — southern Telangana, Nagarjunasagar dam\n• **Musi** — flows through Hyderabad\n• **Manjeera** — Sangareddy region\n• Kaleshwaram Project on Godavari is world\'s largest!'
  },
  {
    keywords: ['kaleshwaram', 'kaleshwaram project', 'irrigation project', 'lift irrigation'],
    pattern: /(kaleshwaram|lift irrigation)/i,
    answer: 'Kaleshwaram Project 💧 — Engineering Marvel!\n• World\'s largest multi-stage lift irrigation project\n• Bhupalpally district (Trilingual confluence)\n• Lifts water from Godavari to 13+ districts\n• Cost: ₹80,000 crore — India\'s biggest irrigation investment'
  },
  {
    keywords: ['festival', 'festivals', 'ugadi', 'sankranti', 'telangana festivals', 'celebrations'],
    pattern: /(ugadi|sankranti|telangana festival)/i,
    answer: 'Telangana\'s Festivals 🎊\n• **Ugadi** — Telugu New Year (March–April)\n• **Bathukamma** — Floral festival (Sept–Oct)\n• **Bonalu** — Goddess offering (July–Aug)\n• **Sammakka Jatara** — Tribal fair (biennial, Feb)\n• **Sankranti** — Harvest festival (Jan)\n• **Eid** — Grand celebrations in Old City'
  },
  {
    keywords: ['salar jung', 'salar jung museum', 'chowmahalla', 'falaknuma', 'museum hyderabad'],
    pattern: /(salar jung|chowmahalla|falaknuma palace)/i,
    answer: 'Hyderabad\'s Grand Museums & Palaces 🏛️\n• **Salar Jung Museum** — World\'s largest one-man collection\n• **Chowmahalla Palace** — Nizam\'s official residence\n• **Falaknuma Palace** — Now a Taj hotel, visit for high tea\n• **Purani Haveli Museum** — Nizam antiques'
  },
  {
    keywords: ['safety', 'emergency', 'police number', 'ambulance', 'safe to visit', 'helpline'],
    pattern: /(safety|emergency|police number|ambulance|helpline)/i,
    answer: 'Safety in Telangana 🆘\n• Police: **100** | Ambulance: **108** | Fire: **101**\n• Tourist helpline: 1800-425-4444\n• Hyderabad is generally safe for tourists\n• Use app-based cabs at night\n• Keep ID photocopies'
  },
  {
    keywords: ['tollywood', 'telugu cinema', 'telugu film', 'rrr movie', 'naatu naatu', 'ramoji film city'],
    pattern: /(tollywood|telugu cinema|telugu film|rrr|ramoji film city)/i,
    answer: 'Tollywood 🎬\n• Telugu cinema — world\'s 2nd most productive film industry\n• Ramoji Film City — Guinness Record for world\'s largest studio\n• SS Rajamouli directed RRR & Baahubali\n• RRR won Oscar for "Naatu Naatu" 🏆\n• Stars: Jr NTR, Ram Charan, Allu Arjun, Prabhas'
  },
  {
    keywords: ['language', 'telugu language', 'official language', 'classical language', 'spoken language'],
    pattern: /(official language|classical language|telugu language)/i,
    answer: 'Telugu — A Classical Language 📜\n• One of India\'s 6 classical languages (2000+ year history)\n• Called "Italian of the East" for its melodious nature\n• 3rd most spoken in India (~9 crore speakers)\n• Rich literature: Nannaya, Tikkana, Pothana'
  },
];

// ── Scored matcher ────────────────────────────────────────────────────────────
const findKBAnswer = (q: string): string | null => {
  const lower = q.toLowerCase();
  let bestScore = 0;
  let bestAnswer: string | null = null;

  for (const entry of KB) {
    const score = entry.keywords.filter(kw => lower.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = entry.answer;
    }
  }
  if (bestAnswer) return bestAnswer;

  // Pattern fallback
  for (const entry of KB) {
    if (entry.pattern.test(lower)) return entry.answer;
  }
  return null;
};

const getFallbackResponse = (q: string): string => {
  const kb = findKBAnswer(q);
  if (kb) return kb;
  return 'Namaskaram! 🙏 I can help you with:\n• History & formation\n• Places & heritage sites\n• Food & festivals\n• Hotels & transport\n• Culture & arts\nWhat would you like to know about Telangana?';
};

// ── Typing indicator ──────────────────────────────────────────────────────────
const TypingDots = () => (
  <div className="flex items-center gap-1 px-4 py-3">
    {[0, 1, 2].map(i => (
      <motion.div
        key={i}
        className="w-2 h-2 rounded-full bg-brand-400"
        animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
      />
    ))}
  </div>
);

// ── Formatted bot message ─────────────────────────────────────────────────────
const BotMessage = ({ text }: { text: string }) => {
  const lines = text.split('\n').filter(l => l.trim());
  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        const clean = line.trim();
        const isBullet = clean.startsWith('•') || clean.startsWith('-');
        const content = isBullet ? clean.replace(/^[•\-]\s*/, '') : clean;
        const formatted = content.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        return isBullet ? (
          <div key={i} className="flex gap-2 text-sm leading-relaxed">
            <span className="text-brand-400 shrink-0 mt-0.5">•</span>
            <span className="text-slate-200" dangerouslySetInnerHTML={{ __html: formatted }} />
          </div>
        ) : (
          <p key={i} className="text-sm leading-relaxed text-slate-200" dangerouslySetInnerHTML={{ __html: formatted }} />
        );
      })}
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const ChatbotOverlay = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'Namaskaram! 🙏 I\'m your Telangana AI Guide. Ask me anything about history, places, food, festivals, hotels, or culture!' }
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const callGemini = async (question: string): Promise<string> => {
    if (!API_KEY) return getFallbackResponse(question);
    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash', systemInstruction: SYSTEM_PROMPT });
      const history = messages.slice(-8).map(m => ({
        role: m.sender === 'user' ? 'user' as const : 'model' as const,
        parts: [{ text: m.text }],
      }));
      const chat = model.startChat({ history });
      const result = await chat.sendMessage(question);
      return result.response.text();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('quota') || msg.includes('429')) return '⏳ I\'m busy right now! Try again in a moment.';
      return getFallbackResponse(question);
    }
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isTyping) return;
    const question = text.trim();
    setInputVal('');
    setMessages(prev => [...prev, { sender: 'user', text: question }]);
    setIsTyping(true);
    const answer = await callGemini(question);
    setIsTyping(false);
    setMessages(prev => [...prev, { sender: 'bot', text: answer }]);
  };

  const handleReset = () => {
    setMessages([{ sender: 'bot', text: 'Namaskaram! 🙏 Fresh start! Ask me anything about Telangana.' }]);
    setInputVal('');
  };

  return (
    <>
      {/* FAB */}
      <motion.button
        onClick={() => setIsOpen(o => !o)}
        animate={{ scale: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="fixed bottom-20 md:bottom-8 right-6 z-50 flex items-center gap-2 bg-gradient-to-br from-brand-600 to-brand-800 text-white px-4 py-3 rounded-2xl shadow-[0_8px_32px_rgba(205,184,133,0.35)] hover:shadow-[0_8px_40px_rgba(205,184,133,0.5)] border border-brand-500/40 transition-shadow"
      >
        <Sparkles size={18} className="text-brand-200" />
        <span className="text-sm font-black uppercase tracking-wider hidden md:block">AI Guide</span>
        <MessageSquare size={20} className="md:hidden" />
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="fixed bottom-24 md:bottom-24 right-4 md:right-8 w-[92vw] max-w-[420px] h-[580px] z-50 flex flex-col rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(160deg, #12101e 0%, #1a1730 100%)',
              border: '1px solid rgba(205,184,133,0.2)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
            }}
          >
            {/* Header */}
            <div className="relative p-5 border-b border-white/8 shrink-0">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                      <Bot size={20} className="text-brand-400" />
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#12101e] ${API_KEY ? 'bg-emerald-400' : 'bg-brand-400'}`} />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-sm tracking-wide flex items-center gap-1.5">
                      Telangana AI Guide <Sparkles size={12} className="text-brand-400" />
                    </h3>
                    <p className="text-[10px] text-slate-500 font-medium">
                      {API_KEY ? 'Powered by Gemini AI ✦' : 'Smart Knowledge Mode ✦'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={handleReset} title="New conversation"
                    className="w-8 h-8 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-slate-400 hover:text-brand-400 transition-all">
                    <RefreshCw size={14} />
                  </button>
                  <button onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-6 h-6 rounded-lg bg-brand-500/20 border border-brand-500/20 flex items-center justify-center shrink-0 mb-0.5">
                      <Bot size={12} className="text-brand-400" />
                    </div>
                  )}
                  <div className={`max-w-[82%] rounded-2xl px-4 py-3 ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-br from-brand-600 to-brand-700 text-white rounded-br-sm'
                      : 'bg-white/6 border border-white/8 rounded-bl-sm'
                  }`}>
                    {msg.sender === 'bot' ? <BotMessage text={msg.text} /> : <p className="text-sm">{msg.text}</p>}
                  </div>
                </motion.div>
              ))}

              <AnimatePresence>
                {isTyping && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="flex items-end gap-2">
                    <div className="w-6 h-6 rounded-lg bg-brand-500/20 border border-brand-500/20 flex items-center justify-center shrink-0">
                      <Bot size={12} className="text-brand-400" />
                    </div>
                    <div className="bg-white/6 border border-white/8 rounded-2xl rounded-bl-sm">
                      <TypingDots />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div ref={bottomRef} />
            </div>

            {/* Quick suggestions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide shrink-0">
                {QUICK_TIPS.map(tip => (
                  <button key={tip} onClick={() => handleSend(tip)} disabled={isTyping}
                    className="whitespace-nowrap text-[10px] font-bold bg-brand-500/10 border border-brand-500/25 text-brand-300 px-3 py-1.5 rounded-full hover:bg-brand-500/20 transition-all disabled:opacity-40 shrink-0">
                    {tip}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/8 shrink-0">
              <form onSubmit={e => { e.preventDefault(); handleSend(inputVal); }} className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  placeholder="Ask about Telangana…"
                  disabled={isTyping}
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-sm text-white placeholder-slate-500 outline-none focus:border-brand-500/60 transition-all disabled:opacity-50"
                />
                <button type="submit" disabled={!inputVal.trim() || isTyping}
                  className="w-11 h-11 bg-gradient-to-br from-brand-500 to-brand-600 text-white rounded-2xl flex items-center justify-center disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 transition-all active:scale-95 shrink-0">
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotOverlay;
