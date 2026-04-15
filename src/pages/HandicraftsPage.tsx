import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const craftsData = [
  // --- TEXTILES ---
  {
    name: "Pochampally Ikat",
    district: "Yadadri Bhuvanagiri",
    category: "Textiles",
    img: "https://i.pinimg.com/originals/bb/e3/d6/bbe3d69bb36d50dd868ee1f7c01630a9.jpg",
    desc: "World famous handwoven silk sarees with unique geometric dye patterns.",
    details: "Known as 'Silk City of India', Pochampally uses the complex 'Chitki' telia rumal technique. It was the first traditional craft from India to receive GI status."
  },
  {
    name: "Gadwal Sarees",
    district: "Jogulamba Gadwal",
    category: "Textiles",
    img: "https://tse3.mm.bing.net/th/id/OIP.NxPVUJePvh6tEuojB83_EwHaLH?pid=Api&h=220&P=0",
    desc: "Silk-cotton blend with heavy golden zari borders.",
    details: "The body is cotton while the border and pallu are silk, joined together by a difficult 'Kupadam' weaving technique."
  },
  {
    name: "Gollabhama Sarees",
    district: "Siddipet",
    category: "Textiles",
    img: "https://tse1.mm.bing.net/th/id/OIP.7LG29ft29HPEbmpNDlrkMgHaHf?pid=Api&h=220&P=0",
    desc: "Famous for the 'Milkmaid' motif hand-woven into the pallu.",
    details: "The weaver meticulously counts threads to create the doll silhouette without using any embroidery machines."
  },
  {
    name: "Narayanpet Sarees",
    district: "Narayanpet",
    category: "Textiles",
    img: "https://tse3.mm.bing.net/th/id/OIP.-Nk9Q-vNjkum48kT4pVxbQHaJQ?pid=Api&h=220&P=0",
    desc: "Distinctive checked patterns with embroidered borders.",
    details: "Historically influenced by the Maratha style, these sarees are known for their durability and affordable elegance."
  },
  {
    name: "Zardozi Embroidery",
    district: "Hyderabad",
    category: "Textiles",
    img: "https://tse3.mm.bing.net/th/id/OIP._xGoUMCEI-EjvaOQKT09oAHaJ4?pid=Api&h=220&P=0",
    desc: "Opulent gold and silver metal embroidery on velvet/silk.",
    details: "Introduced by the Mughals, Hyderabadi Zardozi often includes pearls and precious stones for bridal trousseaus."
  },
  {
    name: "Warangal Durries",
    district: "Warangal",
    category: "Textiles",
    img: "https://tse2.mm.bing.net/th/id/OIP.h-ilsACKPiKENdzJTxARQQHaFB?pid=Api&h=220&P=0",
    desc: "Sturdy hand-woven floor rugs with vibrant patterns.",
    details: "Woven on horizontal looms, these durries are famous for their geometric designs and use of indigo and natural dyes."
  },

  // --- METALWORK ---
  {
    name: "Silver Filigree",
    district: "Karimnagar",
    category: "Metalwork",
    img: "https://www.ibef.org/experienceindia/images/silver-filigree/silver-filigree-1.png",
    desc: "Delicate jewelry and artifacts made of twisted silver wires.",
    details: "Artisans use 99% pure silver to create spider-web-like patterns. This 400-year-old craft was historically patronized by the Nizams."
  },
  {
    name: "Bidriware",
    district: "Hyderabad",
    category: "Metalwork",
    img: "https://tse3.mm.bing.net/th/id/OIP.ZV4Qvw6LHojEApLDnETyKAHaEK?pid=Api&h=220&P=0",
    desc: "Silver inlay on a striking jet-black zinc and copper alloy.",
    details: "The black color comes from a specific soil found only in Bidar fort, which oxidizes the alloy while leaving the silver brilliant."
  },
  {
    name: "Dokra Metal Craft",
    district: "Adilabad",
    category: "Metalwork",
    img: "https://artnewsnviews.com/wp-content/uploads/2024/08/bengal_dokra_s_unique_craftsmanship.jpg",
    desc: "Ancient non-ferrous metal casting using the lost-wax method.",
    details: "Practiced by the Ojha community, every piece is unique because the mold is broken to retrieve the sculpture."
  },
  {
    name: "Pembarthi Brassware",
    district: "Warangal",
    category: "Metalwork",
    img: "https://cdn.shopify.com/s/files/1/0686/9437/6495/files/pembarthi-metal-craft-traditional-brass-art-of-telangana-make-an-image-about-this-topic_0eaab3d8-e57a-4c4a-a591-cab06e762087.png?v=1770280152",
    desc: "Superb sheet metal work used for temple chariots and decor.",
    details: "Historical records show Pembarthi artisans decorated the famous Kakatiya temples with their intricate brass sheets."
  },

  // --- ART & PAINTINGS ---
  {
    name: "Nirmal Paintings",
    district: "Nirmal",
    category: "Art",
    img: "https://img.rooftopapp.com/eyJidWNrZXQiOiJydC1iYWNrYm9uZS1pbWciLCJrZXkiOiJjbXMvMDlfZTE2OTM0NzA5MTE2NTlfNzkyNjAxNDhlNi5qcGcifQ==",
    desc: "Golden-hued paintings on wood using natural minerals.",
    details: "The 'Laharika' technique uses gold powder and herbal juices to create a unique lacquer finish that glows under light."
  },
  {
    name: "Cheriyal Scroll",
    district: "Siddipet",
    category: "Art",
    img: "https://webneel.com/daily/sites/default/files/images/daily/04-2021/11-cheriyal-scroll-painting-pelli-pallaki-nakash.jpg",
    desc: "Narrative scrolls used by wandering bards to tell ancient myths.",
    details: "Painted on khadi cloth treated with starch and white mud, these scrolls can reach up to 40 feet in length."
  },
  {
    name: "Deccani Miniature Art",
    district: "Hyderabad",
    category: "Art",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Farrukh_Beg._Sultan_Ibrahim_Adil_Shah_II_Khan_hawking._Page_from_St._Petersburg_Album._Bijapur_ca.1590-95_%2828%2C7x15%2C6cm%29_Institute_of_Oriental_Studies_St._Petersburg.jpg/500px-thumbnail.jpg",
    desc: "Highly detailed royal paintings from the Qutb Shahi era.",
    details: "Characterized by lush colors and Persian influence, focusing on court scenes, gardens, and hunting expeditions."
  },
  {
    name: "Pothu Raju Masks",
    district: "Hyderabad",
    category: "Art",
    img: "https://baromarket.in/cdn/shop/files/MSK004_1000x1000.png?v=1747379421",
    desc: "Hand-painted masks used during the Bonalu festival.",
    details: "Fierce expressions painted on lightweight materials, representing the brother of the Goddess Mahakali."
  },

  // --- WOOD & TOYS ---
  {
    name: "Nirmal Softwood Toys",
    district: "Nirmal",
    category: "Toys",
    img: "https://tse4.mm.bing.net/th/id/OIP.kRHSDi1l8eDy_zgoQGsDCgHaFj?pid=Api&h=220&P=0",
    desc: "Lightweight toys made from 'Poniki' wood.",
    details: "These toys are famous for their realistic anatomy and bright, lead-free organic colors."
  },

  // --- ACCESSORIES & OTHER ---
  {
    name: "Laad Bazar Lac Bangles",
    district: "Hyderabad",
    category: "Jewelry",
    img: "https://media.istockphoto.com/id/1258158249/photo/indian-lac-bangles-indian-traditional-jewelry.jpg?s=612x612&w=0&k=20&c=AIlPHIECUQ8sO7UdZdlF01KpVSralA8dGDDBPngwN0I=",
    desc: "Stone-studded bangles crafted near the Charminar.",
    details: "Resin-based lac is hand-molded onto a frame and then meticulously studded with crystals and mirrors."
  }
];

const CATEGORY_ICONS: Record<string, string> = {
  All: "🏺",
  Textiles: "🧵",
  Metalwork: "⚒️",
  Art: "🎨",
  Toys: "🪆",
  Jewelry: "💎",
};

export default function HandicraftsPage() {
  const [search, setSearch] = useState("");
  const [selectedCraft, setSelectedCraft] = useState<typeof craftsData[0] | null>(null);
  const [filterCat, setFilterCat] = useState("All");

  const filtered = craftsData.filter(c =>
    (filterCat === "All" || c.category === filterCat) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const categories = ["All", ...Array.from(new Set(craftsData.map(c => c.category)))];

  return (
    <div className="min-h-screen text-slate-100 font-sans">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.4em] text-brand-400 bg-brand-500/10 px-4 py-1.5 rounded-full border border-brand-500/20 mb-6">
            Cultural Archive · Telangana Handicrafts
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-4 drop-shadow-2xl">
            Timeless <span className="text-brand-400">Hands</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mt-4 leading-relaxed">
            Discover the living legacy of Telangana's master artisans — from silk weavers to metal smiths.
          </p>
        </motion.div>

        {/* SEARCH BAR */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-8 mb-6"
        >
          <div className="relative max-w-md">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Search craft by name..."
              className="w-full pl-11 pr-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-sm font-medium text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-500/60 focus:bg-white/8 transition-all"
              onChange={(e) => setSearch(e.target.value)}
              value={search}
            />
          </div>
        </motion.div>

        {/* CATEGORY FILTERS */}
        <div className="flex gap-3 overflow-x-auto pb-2 mt-2" style={{ scrollbarWidth: 'none' }}>
          {categories.map((cat, i) => (
            <motion.button
              key={cat}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * i }}
              onClick={() => setFilterCat(cat)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                filterCat === cat
                  ? "bg-brand-500/20 text-brand-300 border-brand-500/50 shadow-lg shadow-brand-500/10"
                  : "bg-white/5 border-white/10 text-slate-400 hover:border-brand-500/30 hover:text-brand-400"
              }`}
            >
              <span>{CATEGORY_ICONS[cat] || "🏺"}</span>
              {cat}
            </motion.button>
          ))}
        </div>
      </section>

      {/* RESULTS COUNT */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 mb-4">
        <p className="text-xs text-slate-500 font-medium">
          Showing <span className="text-brand-400 font-bold">{filtered.length}</span> craft{filtered.length !== 1 ? 's' : ''}
          {filterCat !== "All" ? ` in ${filterCat}` : ""}
        </p>
      </div>

      {/* DISCOVERY GRID */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-24 text-slate-500"
              >
                <p className="text-4xl mb-4">🏺</p>
                <p className="font-bold text-lg">No crafts found</p>
                <p className="text-sm mt-1">Try adjusting your search or filter</p>
              </motion.div>
            )}
            {filtered.map((craft, idx) => (
              <motion.div
                key={craft.name}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                onClick={() => setSelectedCraft(craft)}
                className="group cursor-pointer glass rounded-3xl overflow-hidden border border-white/8 hover:border-brand-500/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-400"
              >
                {/* IMAGE */}
                <div className="h-56 overflow-hidden relative bg-dark-card">
                  <img
                    src={craft.img}
                    alt={craft.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/600x400/1a1a2e/CDB885?text=${encodeURIComponent(craft.name)}`;
                    }}
                  />
                  {/* GRADIENT OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-70 group-hover:opacity-50 transition-all duration-500" />

                  {/* CATEGORY BADGE */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-dark-bg/80 backdrop-blur-sm text-brand-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-500/20">
                      {CATEGORY_ICONS[craft.category]} {craft.category}
                    </span>
                  </div>

                  {/* DETAIL ARROW */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <div className="w-9 h-9 bg-brand-500/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                      →
                    </div>
                  </div>
                </div>

                {/* CARD BODY */}
                <div className="p-5">
                  <p className="text-[10px] text-brand-400 font-black uppercase tracking-widest mb-1.5">
                    📍 {craft.district}
                  </p>
                  <h3 className="text-lg font-black tracking-tight mb-2 text-slate-100 group-hover:text-brand-300 transition-colors leading-tight">
                    {craft.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{craft.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* DETAIL DRAWER */}
      <AnimatePresence>
        {selectedCraft && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedCraft(null)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-[100]"
            />

            {/* DRAWER PANEL */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
              className="fixed top-0 right-0 w-full md:w-[560px] h-full z-[110] overflow-y-auto"
              style={{ background: 'linear-gradient(135deg, #12121e 0%, #1a1a2e 100%)', borderLeft: '1px solid rgba(205, 184, 133, 0.15)' }}
            >
              <div className="p-8 md:p-10">
                {/* BACK BUTTON */}
                <button
                  onClick={() => setSelectedCraft(null)}
                  className="mb-8 text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-3 text-slate-400 hover:text-brand-400 transition-all group"
                >
                  <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-500/50 group-hover:bg-brand-500/10 transition-all">←</span>
                  Back to Archive
                </button>

                {/* CRAFT IMAGE */}
                <div className="rounded-3xl overflow-hidden h-72 mb-8 border border-white/10 shadow-2xl shadow-black/40">
                  <img
                    src={selectedCraft.img}
                    className="w-full h-full object-cover"
                    alt={selectedCraft.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://placehold.co/600x400/1a1a2e/CDB885?text=${encodeURIComponent(selectedCraft.name)}`;
                    }}
                  />
                </div>

                {/* TAGS */}
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                  <span className="px-4 py-1.5 bg-brand-500/20 text-brand-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-500/30">
                    {CATEGORY_ICONS[selectedCraft.category]} {selectedCraft.category}
                  </span>
                  <span className="px-4 py-1.5 bg-white/5 text-slate-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                    📍 {selectedCraft.district}
                  </span>
                </div>

                {/* CRAFT NAME */}
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-none mb-8 text-slate-50">
                  {selectedCraft.name}
                </h2>

                {/* DETAIL SECTIONS */}
                <div className="space-y-8">
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-400 mb-3 pb-2 border-b border-brand-500/20">
                      Overview
                    </h4>
                    <p className="text-slate-300 text-lg leading-relaxed font-medium italic">
                      {selectedCraft.desc}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-400 mb-3 pb-2 border-b border-brand-500/20">
                      Historical Significance
                    </h4>
                    <p className="text-slate-400 text-base leading-relaxed">
                      {selectedCraft.details}
                    </p>
                  </div>
                </div>


              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
