"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Layout, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { AuthModal } from "@/components/auth/AuthModal";

export const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-lg text-white group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="tracking-tight">Builder.ai</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-zinc-500">
            <Link href="/#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            <Link href="/builder" className="hover:text-white transition-colors">AI Builder</Link>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <AuthModal>
            <Button variant="ghost" className="text-zinc-500 hover:text-white text-sm font-medium">
              Log in
            </Button>
          </AuthModal>
          <AuthModal>
            <Button className="bg-white text-black hover:bg-zinc-200 rounded-full px-6 h-10 text-[13px] font-bold shadow-xl transition-all active:scale-95">
              Start Building <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </AuthModal>
        </div>
      </div>
    </motion.nav>
  );
};
