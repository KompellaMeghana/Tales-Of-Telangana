import { useState } from 'react';
import { ShoppingBag, Star, MapPin, ExternalLink, Search, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const CRAFTS = [
  { id:'a001', name:'Pochampally Ikat Saree', district:'Bhongir (Yadadri)', category:'Textiles', price:'₹2,500 – ₹25,000', rating:4.8, image:'https://i.pinimg.com/originals/bb/e3/d6/bbe3d69bb36d50dd868ee1f7c01630a9.jpg', description:'World-famous double ikat handloom sarees with geometric patterns. GI-tagged, UNESCO recognized craft tradition of weaving communities.', shop:'Pochampally Handloom', gi:true },
  { id:'a002', name:'Nirmal Lacquerware & Paintings', district:'Nirmal', category:'Paintings', price:'₹500 – ₹15,000', rating:4.7, image:'https://img.rooftopapp.com/eyJidWNrZXQiOiJydC1iYWNrYm9uZS1pbWciLCJrZXkiOiJjbXMvMDlfZTE2OTM0NzA5MTE2NTlfNzkyNjAxNDhlNi5qcGcifQ==', description:'Vibrant Nirmal paintings inspired by Mughal art with natural colors on softwood. GI-tagged craft unique to Nirmal district.', shop:'Nirmal Industries', gi:true },
  { id:'a003', name:'Bidriware', district:'Hyderabad', category:'Metal Craft', price:'₹800 – ₹50,000', rating:4.9, image:'https://tse3.mm.bing.net/th/id/OIP.ZV4Qvw6LHojEApLDnETyKAHaEK?pid=Api&h=220&P=0', description:'Ancient craft of inlaying silver on blackened zinc-copper alloy. Each piece is hand-crafted and unique — a Nizam-era legacy art.', shop:'Hyderabad Bidri House', gi:true },
  { id:'a004', name:'Pembarthi Metal Craft', district:'Jangaon', category:'Metal Craft', price:'₹1,200 – ₹30,000', rating:4.6, image:'https://www.incredibleindia.gov.in/content/dam/incredible-india/images/rural-tourism/pembarthi/crafted%20metal%20artifacts-pembarthi-telangana-rural-ff.jpeg', description:'Intricately embossed brassware from Pembarthi village — used in temples and as household ware. Known for repoussé technique.', shop:'Pembarthi Artisans', gi:true },
  { id:'a005', name:'Karimnagar Silver Filigree', district:'Karimnagar', category:'Jewellery', price:'₹3,000 – ₹1,00,000', rating:4.8, image:'https://www.ibef.org/experienceindia/images/silver-filigree/silver-filigree-1.png', description:'Exquisite silver wire work crafted into intricate jewelry and decorative items. Ancient craft passed down through generations.', shop:'Karimnagar Silversmiths', gi:true },
  { id:'a006', name:'Warangal Dhurries (Durries)', district:'Warangal', category:'Textiles', price:'₹1,500 – ₹20,000', rating:4.5, image:'https://gaatha.org/wp-content/uploads/design7-1.jpg.webp', description:'Hand-woven cotton flat-woven rugs with traditional geometric patterns. Long-lasting and eco-friendly floor coverings.', shop:'Warangal Weavers Coop', gi:false },
  { id:'a007', name:'Hyderabad Laad Bangles', district:'Hyderabad', category:'Jewellery', price:'₹200 – ₹5,000', rating:4.7, image:'https://media.istockphoto.com/id/1258158249/photo/indian-lac-bangles-indian-traditional-jewelry.jpg?s=612x612&w=0&k=20&c=AIlPHIECUQ8sO7UdZdlF01KpVSralA8dGDDBPngwN0I=', description:'Traditional lacquer bangles adorned with rhinestones and beads. Made in the historic Laad Bazaar near Charminar for over 400 years.', shop:'Laad Bazaar, Hyderabad', gi:false },
  { id:'a008', name:'Etikoppaka Wooden Toys', district:'Visakhapatnam border', category:'Toys & Decor', price:'₹100 – ₹3,000', rating:4.6, image:'https://www.gitagged.com/wp-content/uploads/2024/01/ETIKOPPA-RAMA-SITA-SET-4P-1-1.jpg', description:'Eco-friendly lacquered wooden toys made from Ankudu wood using natural dyes. Safe for children, gifted generation to generation.', shop:'Etikoppaka Crafts', gi:false },
  { id:'a009', name:'Adilabad Dokra Art', district:'Adilabad', category:'Tribal Craft', price:'₹800 – ₹12,000', rating:4.5, image:'https://artnewsnviews.com/wp-content/uploads/2024/08/bengal_dokra_s_unique_craftsmanship.jpg', description:'Ancient lost-wax brass casting technique practiced by Gond tribes. Each figurine depicts tribal deities and everyday village life.', shop:'Adilabad Tribal Emporium', gi:false },
  { id:'a010', name:'Gattu Bommallu (String Puppets)', district:'Nirmal', category:'Performing Arts', price:'₹500 – ₹8,000', rating:4.4, image:'https://i.ytimg.com/vi/hqBsmdhzDnI/hqdefault.jpg', description:'Traditional string puppets (tholubommalata) with painted faces used in shadow puppet theatre performances across Telangana.', shop:'Nirmal Puppets', gi:false },
];

const CATEGORIES = ['All','Textiles','Metal Craft','Paintings','Jewellery','Tribal Craft','Toys & Decor','Performing Arts'];

export default function ArtisanPage() {
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');

  const filtered = CRAFTS.filter(c=>
    (cat==='All' || c.category===cat) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || c.district.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="animate-fade-in min-h-screen">
      {/* Hero */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Ikat_saree.jpg" alt="Artisans"
          className="w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-dark-bg"/>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}}>
            <ShoppingBag size={36} className="text-brand-400 mx-auto mb-3"/>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">Artisan Marketplace</h1>
            <p className="text-slate-300 text-sm max-w-lg">Discover and support authentic GI-tagged crafts made by Telangana's master artisans</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-8">
        {/* GI Banner */}
        <div className="glass rounded-2xl p-4 mb-6 flex items-center gap-4 border border-brand-500/20">
          <Tag size={24} className="text-brand-500 shrink-0"/>
          <p className="text-sm text-slate-300"><span className="text-brand-400 font-bold">GI-Tagged crafts</span> carry a Geographical Indication mark — a certification of authenticity and region of origin, protecting artisans' heritage.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Search crafts or districts…"
              className="w-full pl-11 pr-4 py-3 bg-dark-card rounded-xl border border-dark-border text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"/>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map(c=>(
              <button key={c} onClick={()=>setCat(c)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${cat===c?'bg-brand-500 text-black':'bg-dark-card border border-dark-border text-slate-300 hover:border-brand-500/50'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c,i)=>(
            <motion.div key={c.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}}
              className="glass rounded-2xl overflow-hidden group hover-lift">
              <div className="h-52 overflow-hidden relative">
                <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={e=>(e.currentTarget.src=`https://placehold.co/600x400/1a1a2e/CDB885?text=${encodeURIComponent(c.category)}`)}/>
                {c.gi && (
                  <div className="absolute top-3 left-3 bg-brand-500 text-black text-xs font-bold px-2 py-1 rounded-full">GI Tagged</div>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-xs text-brand-400 font-bold uppercase tracking-wider">{c.category}</span>
                    <h3 className="text-lg font-bold text-white leading-tight">{c.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold shrink-0 ml-2">
                    <Star size={13} className="fill-yellow-400"/>{c.rating}
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{c.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Price Range</p>
                    <p className="text-brand-400 font-bold text-sm">{c.price}</p>
                  </div>
                  <a href={`https://www.google.com/search?q=${encodeURIComponent('Buy authentic ' + c.name + ' from ' + c.district + ' online')}`}
                    target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-500/20 border border-brand-500/30 text-brand-400 text-sm font-bold hover:bg-brand-500/30 transition-colors">
                    <ExternalLink size={14}/> Buy
                  </a>
                </div>
                <div className="flex items-center gap-1 mt-3 text-xs text-slate-500">
                  <MapPin size={11}/>{c.district} · {c.shop}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
