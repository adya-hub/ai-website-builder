import Link from "next/link";
import { Sparkles } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-white">
            <div className="p-1.5 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span>AI Builder</span>
          </Link>
          
          <div className="flex gap-8 text-sm text-zinc-500">
            <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
            <Link href="#" className="hover:text-white transition-colors">Discord</Link>
          </div>
          
          <p className="text-sm text-zinc-600">
            © 2026 AI Builder Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
