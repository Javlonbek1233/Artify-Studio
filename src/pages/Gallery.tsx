import { useState, useEffect } from "react";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import { type Artwork } from "../types";
import GalleryCard from "../components/GalleryCard";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Gallery() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("recent");

  useEffect(() => {
    async function fetchArt() {
      try {
        const q = query(collection(db, "artworks"), orderBy("createdAt", "desc"), limit(20));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Artwork));
        
        // Mock data if Firestore is empty for demo
        if (data.length === 0) {
          const mockData: Artwork[] = Array.from({ length: 12 }).map((_, i) => ({
            id: `mock-${i}`,
            title: ["Neon Genesis", "Ether Dreams", "Quantum Pulse", "Neural Flow"][i % 4],
            authorName: ["System", "Creator", "AI_Entity"][i % 3],
            authorId: "1",
            likesCount: Math.floor(Math.random() * 1000),
            thumbnailUrl: `https://picsum.photos/seed/${i + 100}/800`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            canvasData: "",
            isPublic: true,
            categories: ["Digital"]
          }));
          setArtworks(mockData);
        } else {
          setArtworks(data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchArt();
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
      <header className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <h1 className="text-5xl font-display font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/40">
              Community <br /> <span className="text-indigo-400">Masterpieces</span>
            </h1>
            <p className="text-zinc-500 text-lg max-w-xl">
              Explore the pinnacle of human-AI collaboration. From generative landscapes to neural portraits.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-indigo-400 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search art, artists..."
                className="pl-12 pr-6 py-4 glass border-white/10 rounded-2xl w-full md:w-80 focus:outline-none focus:border-indigo-500/50 transition-all font-medium"
              />
            </div>
            <button className="p-4 glass border-white/10 rounded-2xl hover:bg-white/5 transition-colors">
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar">
          {["All Art", "Cyberpunk", "Abstract", "Neural", "Landscape", "Portraits", "Experimental"].map((cat, i) => (
            <button 
              key={cat}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
                i === 0 
                  ? "bg-white text-black border-white" 
                  : "bg-white/5 text-white/50 border-white/5 hover:border-white/20 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square glass rounded-3xl animate-pulse bg-white/5" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {artworks.map((artwork, i) => (
            <GalleryCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      )}

      <div className="mt-20 p-12 glass border-indigo-500/20 rounded-[40px] relative overflow-hidden text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-indigo-500/40 blur-[80px] rounded-full" />
        <Sparkles className="mx-auto text-indigo-400 mb-6" size={40} />
        <h2 className="text-3xl font-display font-bold mb-4 italic">Next Vision is Yours</h2>
        <p className="text-zinc-500 mb-8 max-w-lg mx-auto">Join the new era of artists and start creating with our AI-powered canvas.</p>
        <button className="bg-indigo-600 px-8 py-4 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all">
          Start Creating Now
        </button>
      </div>
    </div>
  );
}

function cn(...inputs: any) {
  return inputs.filter(Boolean).join(" ");
}
