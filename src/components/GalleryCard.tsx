import { Heart, Share2, Eye, User } from "lucide-react";
import { motion } from "motion/react";
import { type Artwork } from "../types";

interface Props {
  artwork: Artwork;
  onLike?: () => void;
}

export default function GalleryCard({ artwork, onLike }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="group relative glass border-white/5 rounded-3xl overflow-hidden hover:border-indigo-500/30 transition-all duration-500"
    >
      {/* Image Preview */}
      <div className="aspect-square relative overflow-hidden bg-zinc-900">
        <img 
          src={artwork.thumbnailUrl || `https://picsum.photos/seed/${artwork.id}/600`} 
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden">
              <User className="w-full h-full p-2 text-white/50" />
            </div>
            <span className="text-sm font-medium text-white/90">{artwork.authorName}</span>
          </div>
          <h3 className="text-lg font-display font-bold text-white mb-4">{artwork.title}</h3>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-xs font-bold text-white/70 hover:text-white transition-colors">
              <Eye size={14} /> 1.2k
            </button>
            <button 
              onClick={(e) => {
                e.preventDefault();
                onLike?.();
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-pink-400 hover:text-pink-300 transition-colors"
            >
              <Heart size={14} fill="currentColor" /> {artwork.likesCount || 0}
            </button>
            <button className="flex items-center gap-1.5 text-xs font-bold text-white/70 hover:text-white transition-colors ml-auto">
              <Share2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
