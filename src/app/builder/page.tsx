"use client";

import { useState, Suspense } from "react";
import { EditorSidebar } from "@/components/editor/EditorSidebar";
import { EditorPreview } from "@/components/editor/EditorPreview";
import { EditorToolbar } from "@/components/editor/EditorToolbar";
import { GenerationResult } from "@/services/ai/GenerationService";
import { EditorProvider } from "@/context/EditorContext";
import { StyleEditor } from "@/components/editor/StyleEditor";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function BuilderPage() {
  const [activeResult, setActiveResult] = useState<GenerationResult>({
    title: "New Project",
    description: "Describe your vision and I'll build it",
    jsx: `
      <div class="flex flex-col items-center justify-center min-h-[400px] text-center p-12">
        <div class="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
        </div>
        <h1 class="text-3xl font-bold mb-4 tracking-tight">Your Canvas is Ready</h1>
        <p class="text-zinc-500 max-w-sm">Use the AI Assistant on the left to generate sections, components, or entire landing pages.</p>
      </div>
    `,
    category: "General",
    designSystem: {
      colors: { background: "#000000", primary: "#6366f1" },
      fonts: { heading: "Inter", body: "Inter" }
    },
    sections: ["Hero"]
  });
  
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdate = (result: GenerationResult) => {
    setActiveResult(result);
  };

  return (
    <EditorProvider initialResult={activeResult}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col h-screen bg-black overflow-hidden selection:bg-indigo-500/30"
      >
        {/* Toolbar */}
        <EditorToolbar code={activeResult.jsx} title={activeResult.title} />

        <div className="flex flex-1 overflow-hidden relative">
          {/* Left Sidebar */}
          <EditorSidebar 
            onUpdate={handleUpdate} 
            setIsLoading={setIsLoading} 
            isLoading={isLoading} 
          />

          {/* Canvas Area */}
          <main className="flex-1 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center">
            <ErrorBoundary>
              <Suspense fallback={<BuilderLoadingSkeleton />}>
                <EditorPreview code={activeResult.jsx} isLoading={isLoading} metadata={activeResult} />
              </Suspense>
            </ErrorBoundary>
          </main>

          {/* Right Sidebar */}
          <StyleEditor />
        </div>
      </motion.div>
    </EditorProvider>
  );
}

function BuilderLoadingSkeleton() {
  return (
    <div className="w-full max-w-5xl space-y-8 p-12">
      <Skeleton className="h-12 w-[250px] bg-zinc-900" />
      <Skeleton className="h-[400px] w-full bg-zinc-900 rounded-3xl" />
      <div className="grid grid-cols-3 gap-6">
        <Skeleton className="h-32 bg-zinc-900 rounded-2xl" />
        <Skeleton className="h-32 bg-zinc-900 rounded-2xl" />
        <Skeleton className="h-32 bg-zinc-900 rounded-2xl" />
      </div>
    </div>
  );
}
