import { motion } from 'framer-motion';
import { Palette, Scissors, CalendarHeart, ArrowRight } from 'lucide-react';

const CulturePage = () => {
  return (
    <div className="min-h-screen bg-dark-bg pb-24 md:pb-12 text-slate-200">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1596423735880-5c6218174416?auto=format&fit=crop&q=80&w=2560" 
            alt="Culture Hero" 
            className="w-full h-full object-cover grayscale opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-bg/80 to-dark-bg"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto mt-16 mt-md-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white mb-6 uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-yellow-400 drop-shadow-2xl">
              Soul of Deccan
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed">
              Experience the vibrant tapestries of Telangana's art, craft, and festivals.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 -mt-10 relative z-20 space-y-24">
        
        {/* Art & Crafts */}
        <section className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 text-brand-400 font-bold uppercase tracking-widest text-sm mb-2">
              <Palette size={20} />
              <span>Timeless Expression</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-white">Cheriyal Paintings & Nirmal Art</h2>
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              Discover the 400-year-old scroll painting tradition of Cheriyal, vividly narrating Indian mythology in primary colors. Contrast this with the golden hues of Nirmal paintings, crafted from extracted natural dyes on wooden frames.
            </p>
            <button className="text-brand-400 hover:text-brand-300 font-bold flex items-center group">
              View Galleries <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 grid grid-cols-2 gap-4"
          >
            <img src="https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 object-cover w-full shadow-[0_0_20px_rgba(205,184,133,0.15)]" alt="Art 1" />
            <img src="https://images.unsplash.com/photo-1582561424760-0321d6cbefa5?auto=format&fit=crop&q=80&w=400" className="rounded-2xl h-64 object-cover w-full mt-8 shadow-[0_0_20px_rgba(205,184,133,0.15)]" alt="Art 2" />
          </motion.div>
        </section>

        {/* Handlooms */}
        <section className="flex flex-col lg:flex-row-reverse gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 text-brand-300 font-bold uppercase tracking-widest text-sm mb-2">
              <Scissors size={20} />
              <span>Woven Legacy</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-white">Pochampally Ikat & Gadwal</h2>
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              Step into the weaver villages where world-renowned Pochampally Ikat sarees are born. Known for their intricate geometric patterns and tie-dye methods, these textiles are living pieces of history.
            </p>
            <button className="text-brand-400 hover:text-brand-300 font-bold flex items-center group">
              Visit Weavers <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <img src="https://images.unsplash.com/photo-1583391265697-a75d5180ce6c?auto=format&fit=crop&q=80&w=800" className="rounded-2xl w-full h-[400px] object-cover shadow-[0_0_30px_rgba(110,80,52,0.2)]" alt="Textiles" />
          </motion.div>
        </section>

        {/* Festivals */}
        <section className="flex flex-col lg:flex-row gap-12 items-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/3 glass p-10 rounded-3xl space-y-6 border border-yellow-500/20 hover:border-yellow-500/50 transition-colors shadow-[0_0_30px_rgba(234,179,8,0.05)] text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 text-yellow-500 font-bold uppercase tracking-widest text-sm mb-2 justify-center lg:justify-start w-full">
              <CalendarHeart size={20} />
              <span>Celebration</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-white leading-tight">Bathukamma <br />& Bonalu</h2>
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              Experience the floral festival of Bathukamma, honoring the patron goddess of womanhood. Then, witness the raw, mesmerizing energy of Bonalu across the twin cities.
            </p>
            <button className="w-full btn-primary bg-yellow-600 hover:bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)] py-3 font-bold mt-4">
              Explore Event Calendar
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-2/3 h-[500px]"
          >
             <img src="https://images.unsplash.com/photo-1601058269780-87a41ebbe0f0?auto=format&fit=crop&q=80&w=1200" className="rounded-3xl w-full h-full object-cover filter brightness-90 shadow-[0_0_30px_rgba(234,179,8,0.15)]" alt="Festivals" />
          </motion.div>
        </section>

      </div>
    </div>
  );
};

export default CulturePage;
