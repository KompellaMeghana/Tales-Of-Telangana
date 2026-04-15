import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy as TrophyIcon, Star, ArrowLeft, Heart, Utensils, MapPin, Eye } from 'lucide-react';
import { useUser } from '../contexts';
import { DISTRICTS, PLACES } from '../data';

// ─── 1. TRIVIA GAME ──────────────────────────────────────────────────────────
const TRIVIA_QUESTIONS = [
  { q: "Who built the Charminar in 1591?", a: "Muhammad Quli Qutb Shah", options: ["Nizam Ali Khan", "Muhammad Quli Qutb Shah", "Aurangzeb", "Sikandar Jah"], exp: "Muhammad Quli Qutb Shah, the fifth ruler of the Qutb Shahi dynasty, commissioned the Charminar to commemorate the end of a deadly plague." },
  { q: "Which temple is known for its 'floating bricks'?", a: "Ramappa Temple", options: ["Thousand Pillar Temple", "Yadadri Temple", "Ramappa Temple", "Birla Mandir"], exp: "The Ramappa Temple uses 'floating bricks' in its roof construction, which are light enough to float on water, reducing the weight on the temple pillars." },
  { q: "What is the highest waterfall in Telangana?", a: "Kuntala Waterfall", options: ["Bogatha Waterfall", "Kuntala Waterfall", "Pochera Waterfall", "Ethipothala Waterfall"], exp: "Kuntala Waterfall in Adilabad drops from a height of 147 feet, making it the highest waterfall in Telangana, especially magnificent during monsoons." },
  { q: "Telangana is the only state with a dedicated temple for which goddess?", a: "Saraswati", options: ["Lakshmi", "Durga", "Saraswati", "Parvati"], exp: "The Gnana Saraswati Temple in Basar is one of only two temples in India dedicated to the Goddess of Learning, Saraswati, and the only one in Telangana." },
  { q: "Which project is the world's largest multi-stage lift irrigation project?", a: "Kaleshwaram", options: ["Nagarjuna Sagar", "Kaleshwaram", "Sriram Sagar", "Mallanna Sagar"], exp: "The Kaleshwaram Lift Irrigation Project diverts Godavari river water to the arid regions of Telangana and holds multiple world engineering records." },
  { q: "The famous 'Pink City' of sarees in Telangana is?", a: "Pochampally", options: ["Gadwal", "Narayanpet", "Pochampally", "Dharmavaram"], exp: "Bhoodan Pochampally is renowned globally for its intricate Ikat silk sarees and is often referred to as the Silk City or Pink City of India." },
  { q: "Which fort was once the capital of the Qutb Shahi dynasty?", a: "Golconda Fort", options: ["Warangal Fort", "Golconda Fort", "Bhongir Fort", "Medak Fort"], exp: "Golconda Fort flourished as the capital of the Qutb Shahi dynasty and was a legendary center of diamond trading, including the famous Koh-i-Noor." },
  { q: "What is the official state animal of Telangana?", a: "Jinka (Spotted Deer)", options: ["Blackbuck", "Jinka (Spotted Deer)", "Tiger", "Elephant"], exp: "The Jinka (Spotted Deer) is the state animal of Telangana, historically celebrated in local folklore and deeply intertwined with the region's ecology." },
  { q: "Which lake is famous for its 18-meter tall Buddha statue?", a: "Hussain Sagar", options: ["Osman Sagar", "Hussain Sagar", "Shamirpet Lake", "Laknavaram Lake"], exp: "Hussain Sagar lake features an 18-meter tall monolithic statue of Lord Buddha standing on Gibraltar Rock, sculpted from a single white granite rock." },
  { q: "Which district is known for the Medaram Jatara tribal fair?", a: "Mulugu", options: ["Warangal", "Adilabad", "Mulugu", "Khammam"], exp: "Mulugu district hosts the biennial Sammakka Saralamma Jatara, which is considered the largest tribal congregation in the world with over a crore devotees." },
];

const TriviaGame = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = TRIVIA_QUESTIONS[current].options[idx] === TRIVIA_QUESTIONS[current].a;
    setIsCorrect(correct);
    if (correct) setScore(s => s + 10);
  };

  const nextQuestion = () => {
    if (current < TRIVIA_QUESTIONS.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setIsCorrect(null);
    } else {
      setFinished(true);
      onComplete(score);
    }
  };

  if (finished) return (
    <div className="text-center p-8 bg-brand-500/10 rounded-3xl border border-brand-500/20">
      <TrophyIcon size={64} className="mx-auto text-yellow-400 mb-4" />
      <h3 className="text-3xl font-display font-bold mb-2">Quiz Complete!</h3>
      <p className="text-slate-400 mb-6 font-mono text-xl">Score: {score}/100</p>
      <button onClick={() => { setCurrent(0); setScore(0); setFinished(false); }} className="btn-primary">Try Again</button>
    </div>
  );

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center px-4">
        <span className="text-xs font-black uppercase text-brand-400">Question {current + 1}/10</span>
        <span className="text-xs font-black uppercase text-yellow-400">Points: {score}</span>
      </div>
      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div className="h-full bg-brand-500" initial={{ width: 0 }} animate={{ width: `${((current + 1) / 10) * 100}%` }} />
      </div>
      <div className="glass p-8 rounded-3xl min-h-[400px] flex flex-col justify-center transition-all duration-300">
        <h4 className="text-2xl font-display font-medium mb-10 text-center leading-relaxed italic">
          "{TRIVIA_QUESTIONS[current].q}"
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRIVIA_QUESTIONS[current].options.map((opt, i) => {
            const isTargetCorrect = opt === TRIVIA_QUESTIONS[current].a;
            
            let btnClass = 'bg-white/5 border-white/10 hover:border-brand-500 hover:bg-brand-500/10';
            if (selected !== null) {
              if (selected === i) {
                 btnClass = isCorrect ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-red-500/20 border-red-500 text-red-400';
              } else if (isTargetCorrect) {
                 btnClass = 'bg-green-500/10 border-green-500/50 text-green-400 animate-pulse';
              } else {
                 btnClass = 'bg-white/5 border-white/10 opacity-40';
              }
            }

            return (
              <button
                key={opt}
                onClick={() => handleSelect(i)}
                disabled={selected !== null}
                className={`p-5 rounded-2xl text-left font-bold transition-all border ${btnClass}`}
              >
                {opt}
              </button>
            )
          })}
        </div>

        <AnimatePresence>
          {selected !== null && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 border-t border-white/10 pt-6">
              <div className={`p-4 rounded-xl mb-6 ${isCorrect ? 'bg-green-500/10 border border-green-500/30' : 'bg-amber-500/10 border border-amber-500/30'}`}>
                <h5 className={`font-black uppercase tracking-wider text-xs mb-2 ${isCorrect ? 'text-green-400' : 'text-amber-400'}`}>
                  {isCorrect ? '✅ Correct' : '👀 Did you know?'}
                </h5>
                <p className="text-slate-300 text-sm leading-relaxed">{TRIVIA_QUESTIONS[current].exp}</p>
              </div>
              <button onClick={nextQuestion} className="btn-primary w-full py-4 text-sm tracking-widest uppercase font-black">
                {current < TRIVIA_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ─── 2. MEMORY MATCH ─────────────────────────────────────────────────────────
const MEMORY_ITEMS = [
  { id: 1, name: 'Charminar', img: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Charminar_Hyderabad_1.jpg' },
  { id: 2, name: 'Ramappa', img: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Ramappa_Temple_%28Human_Scale%29.jpg' },
  { id: 3, name: 'Buddha', img: 'https://upload.wikimedia.org/wikipedia/commons/d/de/HussainSagar_Moon_Rise.jpg' },
  { id: 4, name: 'Golconda', img: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Golconda_Fort_005.jpg' },
  { id: 5, name: 'Yadadri', img: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Yadadri_Temple_on_the_hilltop.jpg' },
  { id: 6, name: 'Kuntala', img: 'https://upload.wikimedia.org/wikipedia/commons/a/aa/Kuntala-waterfalls1.jpg' },
  { id: 7, name: 'Medak', img: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Medak-church.png' },
  { id: 8, name: 'Warangal', img: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Shiv_Linga_at_Warangal_Fort_Complex.jpg' },
];

const MemoryGame = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [cards, setCards] = useState<{ id: number; name: string; img: string; flipped: boolean; matched: boolean; tempId: number }[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    const doubledItems = [...MEMORY_ITEMS, ...MEMORY_ITEMS].map((item, idx) => ({ 
      ...item, flipped: false, matched: false, tempId: idx 
    })).sort(() => Math.random() - 0.5);
    setCards(doubledItems);
  }, []);

  const handleFlip = (idx: number) => {
    if (flipped.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    const newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);
    setFlipped([...flipped, idx]);

    if (flipped.length === 1) {
      setMoves(m => m + 1);
      const firstIdx = flipped[0];
      if (cards[firstIdx].id === cards[idx].id) {
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[firstIdx].matched = true;
          matchedCards[idx].matched = true;
          setCards(matchedCards);
          setFlipped([]);
          if (matchedCards.every(c => c.matched)) onComplete(Math.max(10, 100 - moves * 5));
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[firstIdx].flipped = false;
          resetCards[idx].flipped = false;
          setCards(resetCards);
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center px-4">
        <span className="text-xs font-black uppercase text-brand-400">Matches: {cards.filter(c => c.matched).length / 2} / 8</span>
        <span className="text-xs font-black uppercase text-white/50">Moves: {moves}</span>
      </div>
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {cards.map((card, i) => (
          <motion.div
            key={card.tempId}
            onClick={() => handleFlip(i)}
            className="aspect-square relative cursor-pointer"
            whileHover={{ scale: card.flipped || card.matched ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`w-full h-full transition-all duration-500 style-3d ${card.flipped || card.matched ? 'rotate-y-180' : ''}`}>
              <div className="absolute inset-0 bg-brand-500/10 border border-brand-500/30 rounded-xl backface-hidden flex items-center justify-center">
                <Star size={24} className="text-brand-500/40" />
              </div>
              <div className={`absolute inset-0 rotate-y-180 backface-hidden rounded-xl overflow-hidden border-2 transition-colors ${card.matched ? 'border-green-500' : 'border-brand-500'}`}>
                <img src={card.img} alt={card.name} className={`w-full h-full object-cover transition-all duration-500 ${card.matched ? 'opacity-40 sepia-[0.5]' : ''}`} />
                {card.matched && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-green-500 text-black flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.5)]">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ─── 3. DISTRICT UNSCRAMBLE ──────────────────────────────────────────────────
const DistrictUnscramble = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [target, setTarget] = useState("");
  const [scrambled, setScrambled] = useState("");
  const [input, setInput] = useState("");
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState("");

  const next = () => {
    const dist = DISTRICTS[Math.floor(Math.random() * DISTRICTS.length)].toUpperCase();
    setTarget(dist);
    setScrambled(dist.split('').sort(() => Math.random() - 0.5).join(''));
    setInput("");
    setMsg("");
  };

  useEffect(() => next(), []);

  const check = () => {
    if (input.toUpperCase() === target) {
      setMsg("✅ Correct!");
      setCount(c => c + 1);
      setTimeout(() => {
        if (count < 4) next();
        else onComplete(50);
      }, 1000);
    } else {
      setMsg("❌ Try again!");
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-8 p-8 glass rounded-3xl text-center">
      <div className="flex justify-center gap-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`h-2 w-8 rounded-full ${i < count ? 'bg-brand-500' : 'bg-white/10'}`} />
        ))}
      </div>
      <h3 className="text-xs uppercase tracking-[0.3em] text-brand-500 font-black">Unscramble the District</h3>
      <div className="text-5xl font-display font-black tracking-widest text-white/20 select-none">
        {scrambled}
      </div>
      <div className="space-y-4">
        <input 
          value={input} 
          onChange={e => setInput(e.target.value)} 
          placeholder="TYPE HERE..."
          className="w-full bg-black/40 border-2 border-brand-500/20 rounded-2xl p-5 text-xl font-bold text-center uppercase tracking-widest focus:border-brand-500 outline-none transition-all placeholder:text-white/10"
          onKeyDown={e => e.key === 'Enter' && check()}
        />
        <button onClick={check} className="btn-primary w-full py-4 text-xs font-black uppercase tracking-widest">Verify</button>
      </div>
      <p className={`h-6 font-bold text-sm ${msg.startsWith('✅') ? 'text-green-400' : 'text-red-400'}`}>{msg}</p>
    </div>
  );
};

// ─── 4. BIRYANI CATCHER ──────────────────────────────────────────────────────
const BiryaniCatcher = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [lives, setLives] = useState(3);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let basketX = canvas.width / 2 - 40;
    let items: { x: number; y: number; type: 'biryani' | 'chili'; speed: number }[] = [];
    let animationId: number;
    let frame = 0;

    const spawn = () => {
      items.push({
        x: Math.random() * (canvas.width - 40),
        y: -40,
        type: Math.random() > 0.2 ? 'biryani' : 'chili',
        speed: 2 + Math.random() * 3
      });
    };

    const loop = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Basket
      ctx.fillStyle = '#CDB885';
      ctx.beginPath();
      ctx.roundRect(basketX, canvas.height - 30, 80, 20, 10);
      ctx.fill();

      // Items
      if (frame % 60 === 0) spawn();
      
      items = items.filter(item => {
        item.y += item.speed;
        
        // Draw Item
        ctx.font = '24px serif';
        ctx.fillText(item.type === 'biryani' ? '🍲' : '🌶️', item.x, item.y);

        // Collision
        if (item.y > canvas.height - 50 && item.x > basketX - 10 && item.x < basketX + 80) {
          if (item.type === 'biryani') setScore(s => s + 5);
          else setLives(l => {
            if (l <= 1) setIsGameOver(true);
            return l - 1;
          });
          return false;
        }

        if (item.y > canvas.height) {
          if (item.type === 'biryani') setLives(l => {
            if (l <= 1) setIsGameOver(true);
            return l - 1;
          });
          return false;
        }
        return true;
      });

      if (!isGameOver) animationId = requestAnimationFrame(loop);
      else onComplete(score);
    };

    const handleTouch = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      basketX = e.touches[0].clientX - rect.left - 40;
    };
    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      basketX = e.clientX - rect.left - 40;
    };

    canvas.addEventListener('mousemove', handleMouse);
    canvas.addEventListener('touchmove', handleTouch);
    loop();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', handleMouse);
      canvas.removeEventListener('touchmove', handleTouch);
    };
  }, [isGameOver]);

  return (
    <div className="relative glass rounded-3xl overflow-hidden bg-black/40 border-white/5 max-w-sm mx-auto">
      <div className="absolute top-4 left-4 right-4 flex justify-between z-10 pointer-events-none">
        <div className="text-yellow-400 font-black text-xl">✨ {score}</div>
        <div className="flex gap-1">{[...Array(3)].map((_, i) => <Heart key={i} size={20} className={i < lives ? 'text-red-500 fill-red-500' : 'text-white/20'} />)}</div>
      </div>
      <canvas ref={canvasRef} width={340} height={500} className="w-full cursor-none" />
      <AnimatePresence>
        {isGameOver && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 text-center z-20">
            <h3 className="text-4xl font-display font-black mb-4 uppercase">Burnt!</h3>
            <p className="text-slate-400 mb-6">You collected {score} Biryanis but the spice was too much!</p>
            <button onClick={() => window.location.reload()} className="btn-primary">Restart</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── 5. LANDMARK SPOTTER ─────────────────────────────────────────────────────
const LandmarkSpotter = ({ onComplete }: { onComplete: (score: number) => void }) => {
  const [current, setCurrent] = useState<{ p: any, options: any[] } | null>(null);
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState("");
  const [streak, setStreak] = useState(0);

  const next = () => {
    const p = PLACES[Math.floor(Math.random() * PLACES.length)];
    const options = [p.name, ...PLACES.filter(pl => pl.id !== p.id).sort(() => Math.random() - 0.5).slice(0, 3).map(pl => pl.name)].sort(() => Math.random() - 0.5);
    setCurrent({ p, options });
    setMsg("");
  };

  useEffect(() => next(), []);

  const handleGuess = (name: string) => {
    if (msg) return;
    if (name === current?.p.name) {
      setMsg("✅ Brillilant!");
      setStreak(s => s + 1);
      setCount(c => c + 1);
      setTimeout(() => {
        if (count < 4) next();
        else onComplete(60);
      }, 1200);
    } else {
      setMsg(`❌ No, it's ${current?.p.name}`);
      setStreak(0);
      setTimeout(next, 2000);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="flex justify-between items-center px-4">
        <span className="text-xs font-black uppercase text-brand-400 tracking-widest">{count}/5 Landmarks</span>
        <span className="text-xs font-black uppercase text-yellow-400">Streak: {streak} 🔥</span>
      </div>
      <div className="glass rounded-[2rem] overflow-hidden border-white/10 shadow-2xl relative group">
        <div className="aspect-video w-full overflow-hidden">
          <img src={current?.p.image} className="w-full h-full object-cover blur-[10px] scale-110 group-hover:blur-0 transition-all duration-700" alt="Landmark" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-white/50 border border-white/5 whitespace-nowrap">
          Hover to Reveal Detail
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {current?.options.map(opt => (
          <button 
            key={opt} 
            onClick={() => handleGuess(opt)} 
            className={`p-6 rounded-2xl font-bold transition-all border ${msg ? (opt === current.p.name ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-white/5 text-white/30') : 'bg-white/5 border-white/10 hover:border-brand-500 hover:bg-brand-500/10'}`}
          >
            {opt}
          </button>
        ))}
      </div>
      <p className="text-center h-4 font-black uppercase text-xs tracking-widest text-brand-400">{msg}</p>
    </div>
  );
};

// ─── MAIN HUB PAGE ───────────────────────────────────────────────────────────
export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const { userState, addPoints } = useUser();

  const games = [
    { id: 'trivia', title: 'Trivia Quest', icon: <TrophyIcon />, color: 'from-amber-500/20 to-yellow-500/10', desc: 'Expert level state history', component: TriviaGame },
    { id: 'memory', title: 'Heritage Match', icon: <Eye />, color: 'from-purple-500/20 to-blue-500/10', desc: 'Visual recognition challenge', component: MemoryGame },
    { id: 'scramble', title: 'District Unscramble', icon: <MapPin />, color: 'from-cyan-500/20 to-emerald-500/10', desc: 'Master all 33 districts', component: DistrictUnscramble },
    { id: 'catcher', title: 'Biryani Catcher', icon: <Utensils />, color: 'from-rose-500/20 to-orange-500/10', desc: 'Fast reflex skill game', component: BiryaniCatcher },
    { id: 'spotter', title: 'Landmark Spotter', icon: <Eye />, color: 'from-indigo-500/20 to-violet-500/10', desc: 'Guess the heritage site', component: LandmarkSpotter },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-4 md:px-8 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-900/40 via-dark-bg to-dark-bg">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center">
          <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-black uppercase tracking-[0.3em] mb-4">
            <Gamepad2 size={14} /> Play & Learn
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-black mb-6 uppercase tracking-tight text-white shadow-brand-500/20">
            Heritage <span className="text-brand-500">Playground</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Master the "Tales of Telangana" through interactive play. Win games to earn rare badges and level up your Explorer status.
          </p>
        </header>

        <main>
          {activeGame ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <button 
                onClick={() => setActiveGame(null)} 
                className="flex items-center gap-2 text-brand-400 hover:text-brand-300 font-bold mb-10 transition-colors bg-white/5 px-5 py-2.5 rounded-xl border border-white/5"
              >
                <ArrowLeft size={18} /> BACK TO HUB
              </button>
              {(() => {
                const Game = games.find(g => g.id === activeGame)?.component;
                return Game ? <Game onComplete={(score) => { 
                  addPoints(score);
                  setActiveGame(null);
                }} /> : null;
              })()}
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {games.map((g, i) => (
                <motion.div
                  key={g.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setActiveGame(g.id)}
                  className={`group relative p-8 rounded-[2.5rem] border border-white/10 overflow-hidden cursor-pointer transition-all hover:border-brand-500/50 bg-gradient-to-br ${g.color}`}
                >
                  <div className="absolute top-0 right-0 p-8 text-6xl text-white/5 group-hover:text-brand-500/20 transition-all pointer-events-none">
                    {g.icon}
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-brand-400 group-hover:bg-brand-500 group-hover:text-black transition-all">
                      {g.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-black text-white group-hover:text-brand-400 transition-colors uppercase">{g.title}</h3>
                      <p className="text-slate-400 text-sm mt-2">{g.desc}</p>
                    </div>
                    <div className="pt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-500 bg-brand-500/10 inline-block px-3 py-1 rounded-full border border-brand-500/20">
                      Earn +25 XP
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
