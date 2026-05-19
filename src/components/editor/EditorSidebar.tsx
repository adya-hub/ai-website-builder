"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Send, History, Code2, Layers } from "lucide-react";
import { GenerationService, GenerationResult } from "@/services/ai/GenerationService";
import { ComponentTree } from "./ComponentTree";
import { FileExplorer } from "./FileExplorer";
import { useEditor } from "@/context/EditorContext";

interface EditorSidebarProps {
  onUpdate: (data: GenerationResult) => void;
  setIsLoading: (loading: boolean) => void;
  isLoading: boolean;
}

export const EditorSidebar = ({ onUpdate, setIsLoading, isLoading }: EditorSidebarProps) => {
  const { activeResult } = useEditor();
  const [prompt, setPrompt] = useState("");
  const [streamingText, setStreamingText] = useState("");
  const [history, setHistory] = useState<GenerationResult[]>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setStreamingText("");

    try {
      const result = await GenerationService.generateWebsite(prompt, (chunk) => {
        setStreamingText(prev => prev + chunk);
      });
      
      if (result) {
        onUpdate(result);
        setHistory(prev => [result, ...prev]);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="w-80 border-r border-white/5 bg-zinc-950 flex flex-col z-10">
      <Tabs defaultValue="chat" className="flex-1 flex flex-col">
        <div className="p-2 border-b border-white/5">
          <TabsList className="grid w-full grid-cols-4 bg-zinc-900">
            <TabsTrigger value="chat" className="text-[10px]">AI</TabsTrigger>
            <TabsTrigger value="layers" className="text-[10px]">Layers</TabsTrigger>
            <TabsTrigger value="files" className="text-[10px]">Files</TabsTrigger>
            <TabsTrigger value="history" className="text-[10px]">Log</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="chat" className="flex-1 flex flex-col m-0 overflow-hidden">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-xl text-xs text-indigo-200 leading-relaxed">
                <p className="font-semibold mb-1 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" /> AI Designer Ready
                </p>
                What are we building today?
              </div>

              {isLoading && (
                <div className="bg-zinc-900/50 p-4 rounded-xl border border-indigo-500/20 text-[10px] space-y-3">
                  <div className="flex items-center gap-2 text-indigo-400">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
                    <span className="font-bold uppercase tracking-widest">Generating locally on device...</span>
                  </div>
                  <p className="text-zinc-500 text-[9px] leading-relaxed">
                    Optimizing for MacBook M2 • Using 8GB RAM Performance Mode
                  </p>
                  {streamingText && (
                    <div className="font-mono text-zinc-600 truncate border-t border-white/5 pt-2">
                      {streamingText}
                    </div>
                  )}
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-white/5 bg-zinc-950/50 backdrop-blur-xl">
            <form onSubmit={handleSubmit} className="relative">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask AI to build..."
                className="bg-white/5 border-white/10 text-sm h-12 pr-12 rounded-xl focus-visible:ring-indigo-500/50"
                disabled={isLoading}
              />
              <Button 
                type="submit" 
                size="icon" 
                className="absolute right-1.5 top-1.5 h-9 w-9 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
                disabled={isLoading || !prompt.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </TabsContent>

        <TabsContent value="layers" className="flex-1 flex flex-col m-0 overflow-hidden">
          <ComponentTree />
        </TabsContent>

        <TabsContent value="files" className="flex-1 flex flex-col m-0 overflow-hidden">
          <FileExplorer />
        </TabsContent>

        <TabsContent value="history" className="flex-1 m-0 p-4">
          <div className="space-y-4">
            {history.map((item, i) => (
              <div key={i} className="p-3 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-all cursor-pointer">
                <span className="font-medium text-[10px] text-white">{item.title}</span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </aside>
  );
};
