import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const initialMedia = [
  {
    id: 1,
    src: "https://upload.wikimedia.org/wikipedia/commons/f/f7/A_typical_charminar_evening.jpg",
    title: "Charminar Twilight",
    author: "Rahul",
    location: "Hyderabad",
    likes: 245,
    type: "Heritage",
    span: "row-span-2",
    content: "The bangles in Laad Bazaar glowed as the sun set behind the four minarets. A moment frozen in the amber of the evening sky.",
  },
  {
    id: 2,
    src: "https://upload.wikimedia.org/wikipedia/commons/5/56/Golconda_Fort_005.jpg",
    title: "Golconda Echoes",
    author: "Priya",
    location: "Hyderabad",
    likes: 182,
    type: "Architecture",
    span: "row-span-1",
    content: "Climbing the 360 steps was worth it for the acoustic clap at the entrance.",
  },

  {
    id: 6,
    src: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Nirmal_toys3.jpg",
    title: "Nirmal Toys",
    author: "Sonia",
    location: "Nirmal",
    likes: 95,
    type: "Craft",
    span: "row-span-2",
    content: "The lightweight wood and natural colors make these toys truly unique.",
  },
];

type MediaItem = typeof initialMedia[0];

export default function ExplorerHubPage() {
  const [view, setView] = useState<"gallery" | "stories">("gallery");
  const [items, setItems] = useState<MediaItem[]>(initialMedia);
  const [isWriting, setIsWriting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);
  const [newPost, setNewPost] = useState({ title: "", location: "", content: "", img: "" });
  const [likedIds, setLikedIds] = useState<number[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setNewPost({ ...newPost, img: URL.createObjectURL(file) });
  };

  const publishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;
    if (isSubmitting) return;

    // Prevent duplicate posts with the same title
    const titleExists = items.some(
      (item) => item.title.trim().toLowerCase() === newPost.title.trim().toLowerCase()
    );
    if (titleExists) {
      setSubmitError("⚠️ A post with this title already exists.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const post: MediaItem = {
      id: Date.now(),
      src: newPost.img || "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1000",
      title: newPost.title,
      location: newPost.location || "Telangana",
      author: "Guest Explorer",
      likes: 0,
      type: view === "gallery" ? "Photo" : "Story",
      span: Math.random() > 0.5 ? "row-span-2" : "row-span-1",
      content: newPost.content,
    };

    setItems([post, ...items]);
    setIsWriting(false);
    setIsSubmitting(false);
    setNewPost({ title: "", location: "", content: "", img: "" });
  };

  const toggleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, likes: likedIds.includes(id) ? item.likes - 1 : item.likes + 1 }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans pb-20">

      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.4em] text-brand-400 bg-brand-500/10 px-4 py-1.5 rounded-full border border-brand-500/20 mb-6">
            {view === "gallery" ? "Visual Archive" : "Traveler Chronicles"}
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-6 drop-shadow-2xl">
            {view === "gallery" ? (
              <>Snapshots of <span className="text-brand-400">Heritage</span></>
            ) : (
              <>Voices of the <span className="text-brand-400">Plateau</span></>
            )}
          </h1>
          <p className="text-slate-400 text-base max-w-xl leading-relaxed">
            {view === "gallery"
              ? "A curated visual journey through Telangana's timeless landscapes and culture."
              : "Real stories from explorers who wandered the Deccan Plateau."}
          </p>
        </motion.div>

        {/* CONTROLS ROW */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-8">
          {/* TOGGLE */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 p-1 rounded-2xl">
            <button
              onClick={() => setView("gallery")}
              className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === "gallery"
                ? "bg-brand-500/20 text-brand-300 border border-brand-500/40"
                : "text-slate-500 hover:text-slate-300"
                }`}
            >
              📷 Photo Gallery
            </button>
            <button
              onClick={() => setView("stories")}
              className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${view === "stories"
                ? "bg-brand-500/20 text-brand-300 border border-brand-500/40"
                : "text-slate-500 hover:text-slate-300"
                }`}
            >
              📖 Community Stories
            </button>
          </div>

          {/* NEW POST BUTTON */}
          <button
            onClick={() => setIsWriting(true)}
            className="ml-auto flex items-center gap-2 px-6 py-2.5 bg-brand-500/20 border border-brand-500/40 text-brand-300 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-500/30 transition-all"
          >
            <span className="text-base">+</span> New Post
          </button>
        </div>

        {/* COUNT */}
        <p className="text-xs text-slate-500 font-medium mt-4">
          <span className="text-brand-400 font-bold">{items.length}</span> {view === "gallery" ? "photos" : "stories"} in the archive
        </p>
      </section>

      {/* MASONRY GRID */}
      <main className="max-w-7xl mx-auto px-4 md:px-6">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 ${view === "gallery" ? "auto-rows-[220px]" : "auto-rows-[300px]"
            }`}
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.04, duration: 0.35 }}
                onClick={() => setActiveItem(item)}
                className={`${item.span} relative group rounded-3xl overflow-hidden cursor-pointer border border-white/8 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-500`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://placehold.co/600x400/1a1a2e/CDB885?text=No+Image";
                  }}
                />

                {/* TYPE BADGE */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-dark-bg/80 backdrop-blur-sm text-brand-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-500/20">
                    {item.type}
                  </span>
                </div>

                {/* LIKE BUTTON */}
                <button
                  onClick={(e) => toggleLike(item.id, e)}
                  className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-sm font-black border transition-all ${likedIds.includes(item.id)
                    ? "bg-red-500/80 border-red-400 text-white"
                    : "bg-dark-bg/70 border-white/10 text-white/60 hover:border-red-400"
                    }`}
                >
                  ♥
                </button>

                {/* HOVER OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-end">
                  <span className="text-brand-400 text-[9px] font-black uppercase tracking-widest mb-1">
                    📍 {item.location}
                  </span>
                  <h3 className="text-white text-xl font-black leading-tight">{item.title}</h3>

                  {view === "stories" && (
                    <p className="text-white/70 text-xs mt-2 line-clamp-2 italic font-medium">
                      "{item.content}"
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                    <p className="text-white/60 text-[10px] font-bold tracking-wider">
                      @{item.author}
                    </p>
                    <span className="text-white/80 text-[10px] font-black bg-white/15 px-3 py-1 rounded-full">
                      ♥ {item.likes}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* ── NEW POST MODAL ── */}
      <AnimatePresence>
        {isWriting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-2xl flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ y: 40, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onSubmit={publishPost}
              className="w-full max-w-3xl rounded-3xl p-8 md:p-12 relative shadow-2xl overflow-y-auto max-h-[90vh]"
              style={{ background: "linear-gradient(135deg, #12121e 0%, #1a1a2e 100%)", border: "1px solid rgba(205,184,133,0.15)" }}
            >
              {/* CLOSE */}
              <button
                type="button"
                onClick={() => { setIsWriting(false); setSubmitError(""); setIsSubmitting(false); }}
                className="absolute top-8 right-8 w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-brand-400 hover:border-brand-500/50 font-bold transition-all"
              >
                ✕
              </button>

              <div className="mb-8">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-400 bg-brand-500/10 px-4 py-1.5 rounded-full border border-brand-500/20">
                  Sharing Zone
                </span>
                <h2 className="text-4xl font-black tracking-tighter text-slate-50 mt-4">
                  Draft Your {view === "gallery" ? "Photo" : "Story"}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  placeholder="Post Title *"
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-200 text-sm font-bold placeholder-slate-500 focus:outline-none focus:border-brand-500/60 transition-all"
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  required
                />
                <input
                  placeholder="Location"
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-slate-200 text-sm font-medium placeholder-slate-500 focus:outline-none focus:border-brand-500/60 transition-all"
                  onChange={(e) => setNewPost({ ...newPost, location: e.target.value })}
                />
              </div>

              {/* FILE UPLOAD */}
              <label className="flex items-center justify-center w-full h-40 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-brand-500/40 hover:bg-white/3 transition-all mb-4 overflow-hidden">
                {newPost.img ? (
                  <img src={newPost.img} className="h-full w-full object-cover" alt="preview" />
                ) : (
                  <div className="text-center">
                    <p className="text-3xl mb-2">📷</p>
                    <span className="text-slate-500 font-black uppercase text-[10px] tracking-widest">
                      Click to Upload Media
                    </span>
                  </div>
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
              </label>

              <textarea
                placeholder={
                  view === "gallery"
                    ? "Add a short caption..."
                    : "Write your full travel experience here..."
                }
                className="w-full h-48 px-6 py-5 bg-white/5 border border-white/10 rounded-2xl text-slate-300 text-sm font-medium placeholder-slate-500 focus:outline-none focus:border-brand-500/60 transition-all mb-6 resize-none leading-relaxed"
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                required
              />

              {submitError && (
                <p className="text-red-400 text-xs font-semibold text-center mb-3">{submitError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all border ${
                  isSubmitting
                    ? "bg-white/5 border-white/10 text-slate-500 cursor-not-allowed"
                    : "bg-brand-500/20 border-brand-500/40 text-brand-300 hover:bg-brand-500/30"
                }`}
              >
                {isSubmitting ? "Publishing…" : "🚀 Publish Now"}
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── LIGHTBOX / DETAIL VIEW ── */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveItem(null)}
            className="fixed inset-0 z-[200] bg-slate-950/95 backdrop-blur-3xl flex items-center justify-center p-4 md:p-10"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col md:flex-row relative"
              style={{ background: "linear-gradient(135deg, #12121e 0%, #1a1a2e 100%)", border: "1px solid rgba(205,184,133,0.15)" }}
            >
              {/* CLOSE */}
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-5 left-5 z-10 w-10 h-10 bg-dark-bg/80 backdrop-blur-sm border border-white/10 rounded-full font-black text-slate-300 hover:text-brand-400 hover:border-brand-500/50 flex items-center justify-center transition-all"
              >
                ✕
              </button>

              {/* IMAGE */}
              <div className="md:w-[55%] h-56 md:h-auto overflow-hidden shrink-0">
                <img
                  src={activeItem.src}
                  className="w-full h-full object-cover"
                  alt={activeItem.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://placehold.co/600x800/1a1a2e/CDB885?text=No+Image";
                  }}
                />
              </div>

              {/* CONTENT */}
              <div className="flex-1 p-8 md:p-12 overflow-y-auto flex flex-col">
                {/* TYPE + LOCATION */}
                <div className="flex items-center gap-2 flex-wrap mb-5 mt-6 md:mt-0">
                  <span className="px-3 py-1 bg-brand-500/20 text-brand-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-500/30">
                    {activeItem.type}
                  </span>
                  <span className="px-3 py-1 bg-white/5 text-slate-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                    📍 {activeItem.location}
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-black text-slate-50 tracking-tighter leading-tight mb-6">
                  {activeItem.title}
                </h2>

                {/* AUTHOR */}
                <div className="flex items-center gap-3 pb-6 mb-6 border-b border-white/8">
                  <div className="w-10 h-10 bg-brand-500/20 border border-brand-500/30 rounded-full flex items-center justify-center text-base">
                    👤
                  </div>
                  <div>
                    <p className="font-black text-slate-200 text-sm">@{activeItem.author}</p>
                    <p className="text-slate-500 text-xs">Explorer</p>
                  </div>
                  <span className="ml-auto text-[10px] font-black text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/8">
                    ♥ {activeItem.likes}
                  </span>
                </div>

                {/* STORY CONTENT */}
                <p className="text-slate-300 text-base font-medium leading-relaxed italic flex-grow">
                  "{activeItem.content}"
                </p>

                {/* APPRECIATE */}
                <button
                  onClick={() => toggleLike(activeItem.id, { stopPropagation: () => { } } as React.MouseEvent)}
                  className={`mt-8 w-full py-3.5 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all border ${likedIds.includes(activeItem.id)
                    ? "bg-red-500/20 border-red-500/40 text-red-400"
                    : "bg-brand-500/20 border-brand-500/40 text-brand-300 hover:bg-brand-500/30"
                    }`}
                >
                  {likedIds.includes(activeItem.id) ? "♥ Appreciated" : "♥ Appreciate"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
