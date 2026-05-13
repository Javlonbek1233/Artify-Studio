import { motion } from "motion/react";
import { ShoppingBag, Zap, Shield, TrendingUp, ArrowUpRight } from "lucide-react";

export default function NFTHub() {
  const nfts = [
    { title: "Quantum Essence #01", price: "2.5 ETH", artist: "OxCypher", img: "https://picsum.photos/seed/nft1/800" },
    { title: "Neural Drift #88", price: "0.8 ETH", artist: "AITechnician", img: "https://picsum.photos/seed/nft2/800" },
    { title: "Digital Soul #12", price: "1.2 ETH", artist: "MonaLisa2.0", img: "https://picsum.photos/seed/nft3/800" },
    { title: "Infinite Void", price: "4.0 ETH", artist: "AbstractAI", img: "https://picsum.photos/seed/nft4/800" },
  ];

  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-widest mb-4">
            <Zap size={16} /> Exclusive Digital Assets
          </div>
          <h1 className="text-6xl font-display font-bold mb-6 italic leading-tight">
            The NFT <span className="text-indigo-500">Nexus</span>
          </h1>
          <p className="text-zinc-500 text-lg leading-relaxed">
            Mint your Artify Studio creations directly to the blockchain. Own your vision, trade with collectors, and lead the decentralized art movement.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="p-6 glass border-white/5 rounded-3xl text-center min-w-[160px]">
            <p className="text-white/40 text-xs font-bold uppercase mb-2">Volume</p>
            <p className="text-2xl font-display font-bold">1.2k ETH</p>
          </div>
          <div className="p-6 glass border-white/5 rounded-3xl text-center min-w-[160px]">
            <p className="text-white/40 text-xs font-bold uppercase mb-2">Owners</p>
            <p className="text-2xl font-display font-bold">450+</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {nfts.map((nft, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group glass border-white/5 rounded-[32px] overflow-hidden hover:border-indigo-500/40 transition-all shadow-2xl"
          >
            <div className="aspect-[4/5] relative">
              <img src={nft.img} className="w-full h-full object-cover" alt="" />
              <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-[10px] font-bold border-white/20">
                LISTED
              </div>
            </div>
            <div className="p-6">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">{nft.artist}</p>
              <h3 className="text-lg font-bold mb-4">{nft.title}</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-white/30 uppercase font-bold">Price</p>
                  <p className="font-mono text-indigo-400 font-bold">{nft.price}</p>
                </div>
                <button className="p-3 bg-white text-black rounded-xl hover:bg-indigo-400 hover:text-white transition-all">
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
        {[
          { icon: <Shield size={24} />, title: "Secure Minting", desc: "Verifiable ownership powered by Ethereum." },
          { icon: <TrendingUp size={24} />, title: "Live Marketplace", desc: "Real-time trading and secondary sales." },
          { icon: <ArrowUpRight size={24} />, title: "Metaverse Ready", desc: "Export your art to 3D virtual galleries." }
        ].map((item, i) => (
          <div key={i} className="flex gap-6 p-8 bg-zinc-900/50 rounded-3xl border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
              {item.icon}
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
