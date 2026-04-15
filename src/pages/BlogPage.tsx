import { ExternalLink, BookOpen, Clock, User, Tag, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const BLOGS = [
  { id:'b001', title:'A Week in Hyderabad: Beyond the Biryani', author:'Priya Sharma', platform:'Medium', readTime:'8 min', tags:['Hyderabad','Food','Culture'], image:'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800', url:'https://medium.com/search?q=hyderabad+travel', excerpt:'From the lanes of Laad Bazaar to the shores of Hussain Sagar — a personal journey through the City of Nizams.' },
  { id:'b002', title:'Ramappa Temple: India\'s Newest UNESCO Site', author:'Rahul Nair', platform:'WordPress', readTime:'6 min', tags:['Warangal','Heritage','UNESCO'], image:'https://upload.wikimedia.org/wikipedia/commons/2/29/Ramappa_Temple_%28Human_Scale%29.jpg', url:'https://www.google.com/search?q=Ramappa+temple+travel+blog', excerpt:'Standing 800 years strong in the heart of Telangana, the Ramappa Temple is a testament to Kakatiya mastery.' },
  { id:'b003', title:'Sammakka Saralamma Jatara: The Tribal Kumbh', author:'Arjun Rao', platform:'Blogspot', readTime:'10 min', tags:['Mulugu','Tribal','Festival'], image:'https://indiacinehub.gov.in/sites/default/files/styles/flexslider_full/public/2024-07/sri-sammakka-saralamma-jatara-medaram.jpg?itok=KHvTIezR', url:'https://www.google.com/search?q=Sammakka+Saralamma+Jatara+blog', excerpt:'A million souls converge in the forest of Medaram. This is Asia\'s largest tribal gathering.' },
  { id:'b004', title:'Pochampally: Weaving Gold from Thread', author:'Meera Devi', platform:'Medium', readTime:'7 min', tags:['Bhongir','Textiles','Handloom'], image:'https://www.kumaransilksonline.com/cdn/shop/articles/silk-gold-zari-weaving_e42f9197-b223-419b-a140-9cefaa03f168.jpg?v=1766576389', url:'https://medium.com/search?q=pochampally+ikat+weaving', excerpt:'Inside the homes of Pochampally\'s master weavers who craft world-famous ikat with nothing but thread and tradition.' },
  { id:'b005', title:'Nagarjunasagar: Where History Meets a Lake', author:'Kiran Kumar', platform:'Tripoto', readTime:'5 min', tags:['Nalgonda','Heritage','Nature'], image:'https://upload.wikimedia.org/wikipedia/commons/c/c9/NagarjunaSagarDam.JPG', url:'https://www.tripoto.com/telangana', excerpt:'The world\'s largest masonry dam and a Buddhist heritage island — Nagarjunasagar is Telangana\'s hidden gem.' },
  { id:'b006', title:'Road Trip: Adilabad to Nirmal', author:'Sneha Reddy', platform:'Medium', readTime:'9 min', tags:['Adilabad','Nature','Road Trip'], image:'https://www.deccanchronicle.com/h-upload/2025/02/16/1891286-mahboobghats2.jpg', url:'https://medium.com/search?q=Adilabad+Telangana+travel', excerpt:'Waterfalls, tribal villages, and misty forests — a 3-day road trip through North Telangana\'s wild heartland.' },
];

const PLATFORM_COLORS: Record<string, string> = {
  Medium: 'bg-black text-white',
  WordPress: 'bg-blue-600 text-white',
  Blogspot: 'bg-orange-500 text-white',
  Tripoto: 'bg-green-600 text-white',
};

export default function BlogPage() {
  return (
    <div className="animate-fade-in min-h-screen">
      {/* Hero */}
      <div className="relative h-56 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=1400" alt="Blog" className="w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-dark-bg"/>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <BookOpen size={36} className="text-brand-400 mx-auto mb-3"/>
            <h1 className="text-4xl font-display font-bold text-white mb-2">Travel Stories</h1>
            <p className="text-slate-300 text-sm">Curated travel blogs and stories from Telangana explorers</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-8">
        {/* External Sources Banner */}
        <div className="glass rounded-2xl p-4 mb-8 flex items-center gap-3 border border-brand-500/20">
          <Globe size={20} className="text-brand-500 shrink-0"/>
          <p className="text-sm text-slate-300">These stories are curated from external platforms like <span className="text-white font-semibold">Medium, WordPress, Tripoto</span>. Links open in a new tab.</p>
        </div>

        {/* Featured Blog */}
        <div className="mb-8">
          <motion.a href={BLOGS[0].url} target="_blank" rel="noreferrer"
            whileHover={{scale:1.01}} transition={{duration:0.2}}
            className="glass rounded-3xl overflow-hidden flex flex-col md:flex-row group block hover:border-brand-500/30 transition-colors">
            <div className="md:w-[460px] h-64 md:h-auto shrink-0 overflow-hidden">
              <img src={BLOGS[0].image} alt={BLOGS[0].title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-2">Featured Story</span>
              <h2 className="text-2xl font-display font-bold text-white mb-3">{BLOGS[0].title}</h2>
              <p className="text-slate-400 leading-relaxed mb-4">{BLOGS[0].excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><User size={13}/>{BLOGS[0].author}</span>
                <span className="flex items-center gap-1"><Clock size={13}/>{BLOGS[0].readTime} read</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${PLATFORM_COLORS[BLOGS[0].platform]}`}>{BLOGS[0].platform}</span>
              </div>
              <div className="flex gap-2 mt-4 flex-wrap">
                {BLOGS[0].tags.map(t=>(
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center gap-1">
                    <Tag size={10}/>{t}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOGS.slice(1).map((b,i)=>(
            <motion.a key={b.id} href={b.url} target="_blank" rel="noreferrer"
              initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.07}}
              className="glass rounded-2xl overflow-hidden group hover-lift block">
              <div className="h-44 overflow-hidden">
                <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={e=>(e.currentTarget.src='https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600')}/>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${PLATFORM_COLORS[b.platform]}`}>{b.platform}</span>
                  <span className="flex items-center gap-1 text-slate-500 text-xs"><Clock size={11}/>{b.readTime}</span>
                </div>
                <h3 className="font-bold text-white mb-2 leading-snug group-hover:text-brand-400 transition-colors">{b.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2 mb-3">{b.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 flex items-center gap-1"><User size={11}/>{b.author}</span>
                  <ExternalLink size={14} className="text-slate-500 group-hover:text-brand-400 transition-colors"/>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Submit CTA */}
        <div className="mt-10 glass rounded-2xl p-8 text-center border border-brand-500/20">
          <h3 className="text-xl font-bold mb-2">Have a Travel Story to Share?</h3>
          <p className="text-slate-400 text-sm mb-4">Write about your Telangana experience on Medium, WordPress, or any platform and share it with us!</p>
          <a href="https://medium.com/new-story" target="_blank" rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2">
            <BookOpen size={16}/> Write on Medium
          </a>
        </div>
      </div>
    </div>
  );
}
