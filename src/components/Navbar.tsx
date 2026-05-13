import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from "firebase/auth";
import { Palette, LogIn, LogOut, Image, Layout, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center justify-between px-6">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Palette className="text-white w-5 h-5" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
          Artify Studio
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
        <Link to="/gallery" className="hover:text-white transition-colors">Showcase</Link>
        <Link to="/editor" className="hover:text-white transition-colors">Studio</Link>
        <Link to="/nft" className="hover:text-white transition-colors text-indigo-400">NFT Hub</Link>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <Link to="/profile" className="w-10 h-10 rounded-full border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-colors">
              <img src={user.photoURL || ""} alt={user.displayName || ""} />
            </Link>
            <button 
              onClick={() => signOut(auth)}
              className="p-2 text-white/50 hover:text-white transition-colors"
            >
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <button 
            onClick={login}
            className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full font-medium text-sm hover:bg-neutral-200 transition-colors"
          >
            <LogIn size={16} />
            Connect
          </button>
        )}
      </div>
    </nav>
  );
}
