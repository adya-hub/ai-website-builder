"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Save, Share2, Eye, Layout, Monitor, Tablet, Smartphone, Cpu, WifiOff } from "lucide-react";
import Link from "next/link";
import { saveProject } from "@/actions/projects";
import { useState } from "react";
import { useEditor } from "@/context/EditorContext";
import { DeploymentModal } from "./DeploymentModal";

interface EditorToolbarProps {
  code: string;
  title: string;
}

export const EditorToolbar = ({ code, title }: EditorToolbarProps) => {
  const { viewportMode, setViewportMode } = useEditor();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveProject({
        name: title,
        html_code: code,
        thumbnail_emoji: "🚀"
      });
      alert("Project saved successfully!");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <header className="h-14 border-b border-white/5 bg-zinc-950 flex items-center justify-between px-4 z-20">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-sm text-white">
          <div className="p-1.5 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="hidden sm:inline font-semibold">{title}</span>
        </Link>

        <div className="flex items-center gap-2 px-2 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 ml-2">
          <Cpu className="w-3 h-3 text-indigo-400" />
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Local AI Mode</span>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 ml-1">
          <WifiOff className="w-3 h-3 text-emerald-400" />
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Offline</span>
        </div>
        
        <div className="h-4 w-px bg-white/10 mx-2" />
        
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white h-8 text-xs">
            <Layout className="w-3.5 h-3.5 mr-1.5" /> Pages
          </Button>
          <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white h-8 text-xs">
            Assets
          </Button>
        </div>
      </div>

      <div className="flex bg-zinc-900 rounded-lg p-1 border border-white/5">
        <Button 
          variant="ghost" 
          size="sm" 
          className={`h-7 px-3 rounded-md transition-all ${viewportMode === 'desktop' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}
          onClick={() => setViewportMode('desktop')}
        >
          <Monitor className="w-3.5 h-3.5" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className={`h-7 px-3 rounded-md transition-all ${viewportMode === 'tablet' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}
          onClick={() => setViewportMode('tablet')}
        >
          <Tablet className="w-3.5 h-3.5" />
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className={`h-7 px-3 rounded-md transition-all ${viewportMode === 'mobile' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'}`}
          onClick={() => setViewportMode('mobile')}
        >
          <Smartphone className="w-3.5 h-3.5" />
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="border-white/5 bg-white/5 text-zinc-300 hover:text-white h-8 text-xs">
          <Eye className="w-3.5 h-3.5 mr-1.5" /> Preview
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="border-white/5 bg-white/5 text-zinc-300 hover:text-white h-8 text-xs"
          onClick={handleSave}
          disabled={isSaving}
        >
          <Save className="w-3.5 h-3.5 mr-1.5" /> {isSaving ? "Saving..." : "Save"}
        </Button>
        
        <DeploymentModal>
          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 text-xs font-medium px-4 shadow-lg shadow-indigo-500/20">
            <Share2 className="w-3.5 h-3.5 mr-1.5" /> Publish
          </Button>
        </DeploymentModal>
      </div>
    </header>
  );
};
