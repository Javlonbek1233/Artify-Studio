import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Zap, Globe, Layers, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass border-white/10 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6">
              The Future of Digital Expression
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
              Create Art in the <br /> 
              <span className="text-indigo-500">AI Dimension</span>
            </h1>
            <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Experience a revolutionary canvas where human creativity merges with divine algorithms. Build, layers, and showcase your masterpiece.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/editor" 
                className="group relative px-8 py-4 bg-indigo-600 rounded-xl font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
                <span className="relative flex items-center gap-2">
                  Launch Studio <ArrowRight size={20} />
                </span>
              </Link>
              <Link 
                to="/gallery" 
                className="px-8 py-4 glass border-white/10 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
              >
                Explore Showcase
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: <Sparkles className="text-indigo-400" />, 
              title: "AI Synthesis", 
              desc: "Generate stunning foundations using advanced neural networks." 
            },
            { 
              icon: <Layers className="text-purple-400" />, 
              title: "Layer Fluidity", 
              desc: "Professional layer system with non-destructive AI editing." 
            },
            { 
              icon: <Globe className="text-emerald-400" />, 
              title: "Global Gallery", 
              desc: "Share your vision with a community of futuristic creators." 
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 glass border-white/5 rounded-3xl hover:border-indigo-500/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-display font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
