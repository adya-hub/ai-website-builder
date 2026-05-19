"use client";

import { useEffect, useRef, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { GenerationResult } from "@/services/ai/GenerationService";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle2, Layout, Palette, Type } from "lucide-react";
import { useEditor } from "@/context/EditorContext";

interface EditorPreviewProps {
  code: string;
  isLoading: boolean;
  metadata?: GenerationResult;
}

export const EditorPreview = ({ code, isLoading, metadata }: EditorPreviewProps) => {
  const { viewportMode } = useEditor();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [error, setError] = useState<string | null>(null);

  const getViewportWidth = () => {
    switch (viewportMode) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  useEffect(() => {
    if (iframeRef.current) {
      try {
        const doc = iframeRef.current.contentDocument;
        if (doc) {
          doc.open();
          doc.write(`
            <!DOCTYPE html>
            <html>
              <head>
                <script src="https://cdn.tailwindcss.com"></script>
                <style>
                  body { 
                    margin: 0; 
                    background: ${metadata?.designSystem?.colors?.background || '#000'}; 
                    color: white; 
                    font-family: ${metadata?.designSystem?.fonts?.body || 'sans-serif'}; 
                  }
                  ::-webkit-scrollbar { width: 8px; }
                  ::-webkit-scrollbar-track { background: transparent; }
                  ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
                </style>
              </head>
              <body>
                <div id="root">${code}</div>
              </body>
            </html>
          `);
          doc.close();
          setError(null);
        }
      } catch (err) {
        setError("Rendering Error: Check your JSX structure.");
      }
    }
  }, [code, metadata]);

  return (
    <div className="w-full h-full p-8 flex flex-col items-center overflow-auto custom-scrollbar bg-zinc-950/50">
      {/* Browser Mockup Header */}
      <div 
        style={{ width: getViewportWidth() }}
        className="max-w-5xl bg-zinc-900 border border-white/10 rounded-t-xl p-3 flex items-center gap-4 transition-all duration-300 ease-in-out"
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50" />
        </div>
        <div className="flex-1 bg-zinc-950/50 border border-white/5 rounded-md py-1 px-3 text-[10px] text-zinc-500 font-mono truncate">
          {metadata?.title?.toLowerCase().replace(/\s+/g, '-') || 'preview'}.builder.ai
        </div>
        <div className="flex items-center gap-2">
          {isLoading ? (
            <Badge variant="secondary" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 text-[10px] animate-pulse">
              Generating...
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]">
              <CheckCircle2 className="w-3 h-3 mr-1" /> Live
            </Badge>
          )}
        </div>
      </div>

      <div 
        style={{ width: getViewportWidth(), height: viewportMode === 'desktop' ? 'auto' : '600px' }}
        className="max-w-5xl aspect-video bg-white rounded-b-xl shadow-2xl overflow-hidden relative transition-all duration-300 ease-in-out"
      >
        {isLoading && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <div className="bg-zinc-900/90 border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4 max-w-xs text-center">
              <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
              <div>
                <p className="text-white font-medium text-sm">Building {metadata?.category || 'Project'}</p>
                <p className="text-zinc-500 text-[10px] mt-1">Applying design system & sections...</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute bottom-4 right-4 z-20 bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-center gap-2 text-red-400 text-xs backdrop-blur-md">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        <iframe
          ref={iframeRef}
          className="w-full h-full border-none"
          title="Preview"
        />
      </div>
      
      {/* Design System Inspection */}
      <div className="mt-8 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-zinc-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <h4 className="text-[10px] font-bold text-zinc-500 uppercase mb-4 flex items-center gap-2">
            <Layout className="w-3 h-3" /> Structure
          </h4>
          <div className="flex flex-wrap gap-2">
            {metadata?.sections?.map(s => (
              <Badge key={s} variant="outline" className="bg-white/5 border-white/10 text-[9px] font-normal text-zinc-400">
                {s}
              </Badge>
            )) || <Skeleton className="h-4 w-full bg-white/5" />}
          </div>
        </div>

        <div className="rounded-2xl bg-zinc-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <h4 className="text-[10px] font-bold text-zinc-500 uppercase mb-4 flex items-center gap-2">
            <Palette className="w-3 h-3" /> Color Palette
          </h4>
          <div className="flex gap-3">
            {metadata?.designSystem?.colors ? (
              Object.entries(metadata.designSystem.colors).map(([name, hex]: any) => (
                <div key={name} className="flex flex-col items-center gap-1.5">
                  <div className="w-6 h-6 rounded-md shadow-inner border border-white/10" style={{ backgroundColor: hex }} />
                  <span className="text-[8px] text-zinc-500 font-mono">{hex}</span>
                </div>
              ))
            ) : (
              <div className="flex gap-2 w-full">
                <Skeleton className="h-6 w-6 rounded-md bg-white/5" />
                <Skeleton className="h-6 w-6 rounded-md bg-white/5" />
                <Skeleton className="h-6 w-6 rounded-md bg-white/5" />
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-zinc-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <h4 className="text-[10px] font-bold text-zinc-500 uppercase mb-4 flex items-center gap-2">
            <Type className="w-3 h-3" /> Typography
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-zinc-500">Heading</span>
              <span className="text-[10px] font-medium text-white">{metadata?.designSystem?.fonts?.heading || 'Inter'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-zinc-500">Body</span>
              <span className="text-[10px] font-medium text-white">{metadata?.designSystem?.fonts?.body || 'Inter'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
