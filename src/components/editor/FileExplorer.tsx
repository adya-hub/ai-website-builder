"use client";

import { useEditor } from "@/context/EditorContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  FileCode, 
  Folder, 
  ChevronRight, 
  ChevronDown, 
  FileJson, 
  Settings,
  Code2
} from "lucide-react";
import { useState } from "react";

export const FileExplorer = () => {
  const { activeResult } = useEditor();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ "src": true, "app": true });

  const toggle = (id: string) => setExpanded(prev => ({ ...prev, [id]: !prev[id] }));

  const FileItem = ({ name, icon: Icon = FileCode, indent = 0 }: any) => (
    <div className="flex items-center gap-2 p-1.5 rounded-md hover:bg-white/5 cursor-pointer group" style={{ marginLeft: indent * 12 }}>
      <Icon className="w-3.5 h-3.5 text-zinc-500 group-hover:text-indigo-400" />
      <span className="text-[11px] text-zinc-400 group-hover:text-white transition-colors">{name}</span>
    </div>
  );

  const FolderItem = ({ id, name, indent = 0 }: any) => (
    <div 
      className="flex items-center gap-2 p-1.5 rounded-md hover:bg-white/5 cursor-pointer group" 
      style={{ marginLeft: indent * 12 }}
      onClick={() => toggle(id)}
    >
      {expanded[id] ? <ChevronDown className="w-3 h-3 text-zinc-600" /> : <ChevronRight className="w-3 h-3 text-zinc-600" />}
      <Folder className="w-3.5 h-3.5 text-indigo-500/50" />
      <span className="text-[11px] text-zinc-300 font-medium">{name}</span>
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-white/5 bg-zinc-950 flex items-center justify-between">
        <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
          <Code2 className="w-3 h-3" /> Files
        </h3>
      </div>
      
      <ScrollArea className="flex-1 p-2">
        <div className="space-y-0.5">
          <FileItem name="package.json" icon={FileJson} />
          <FileItem name="tailwind.config.js" icon={Settings} />
          
          <FolderItem id="src" name="src" />
          {expanded["src"] && (
            <>
              <FolderItem id="app" name="app" indent={1} />
              {expanded["app"] && (
                <>
                  <FileItem name="layout.tsx" indent={2} />
                  <FileItem name="page.tsx" indent={2} />
                  <FileItem name="globals.css" indent={2} />
                </>
              )}
              <FolderItem id="components" name="components" indent={1} />
              {expanded["components"] && (
                <>
                  <FileItem name="MainContent.tsx" indent={2} />
                  <FileItem name="Navbar.tsx" indent={2} />
                  <FileItem name="Footer.tsx" indent={2} />
                </>
              )}
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
