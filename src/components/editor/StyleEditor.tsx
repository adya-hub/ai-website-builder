"use client";

import { useEditor } from "@/context/EditorContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import { 
  Palette, 
  Type, 
  Maximize, 
  Layers, 
  CornerUpLeft, 
  CornerUpRight,
  AlignLeft,
  AlignCenter,
  AlignRight,
  MoveHorizontal,
  MoveVertical
} from "lucide-react";

export const StyleEditor = () => {
  const { selectedElementId } = useEditor();

  if (!selectedElementId) {
    return (
      <aside className="w-72 border-l border-white/5 bg-zinc-950 flex flex-col items-center justify-center p-8 text-center">
        <div className="p-4 rounded-full bg-zinc-900 text-zinc-500 mb-4">
          <Layers className="w-8 h-8" />
        </div>
        <p className="text-xs text-zinc-500">Select an element on the canvas to edit its styles.</p>
      </aside>
    );
  }

  return (
    <aside className="w-72 border-l border-white/5 bg-zinc-950 flex flex-col z-10">
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <h2 className="font-semibold text-xs flex items-center gap-2 uppercase tracking-widest text-zinc-500">
          Styles
        </h2>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500"><CornerUpLeft className="w-3 h-3" /></Button>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-500"><CornerUpRight className="w-3 h-3" /></Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {/* Layout Section */}
          <section className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase flex items-center gap-2">
              <Maximize className="w-3 h-3" /> Layout
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Display</Label>
                <select className="w-full bg-zinc-900 border-white/5 rounded-md text-[10px] py-1.5 px-2 text-white">
                  <option>Flex</option>
                  <option>Grid</option>
                  <option>Block</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Direction</Label>
                <div className="flex bg-zinc-900 rounded-md p-0.5">
                  <Button variant="ghost" size="sm" className="h-6 flex-1 text-zinc-400"><MoveVertical className="w-3 h-3" /></Button>
                  <Button variant="ghost" size="sm" className="h-6 flex-1 text-white bg-zinc-800"><MoveHorizontal className="w-3 h-3" /></Button>
                </div>
              </div>
            </div>
          </section>

          {/* Spacing Section */}
          <section className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase flex items-center gap-2">
              <Layers className="w-3 h-3" /> Spacing
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Padding</Label>
                <Input className="bg-zinc-900 border-white/5 h-8 text-[10px]" placeholder="16px" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Margin</Label>
                <Input className="bg-zinc-900 border-white/5 h-8 text-[10px]" placeholder="0px" />
              </div>
            </div>
          </section>

          {/* Typography Section */}
          <section className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase flex items-center gap-2">
              <Type className="w-3 h-3" /> Typography
            </h3>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Font Size</Label>
                <Input className="bg-zinc-900 border-white/5 h-8 text-[10px]" placeholder="16px" />
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" className="h-8 flex-1 bg-zinc-900 border border-white/5"><AlignLeft className="w-3 h-3" /></Button>
                <Button variant="ghost" size="sm" className="h-8 flex-1 bg-zinc-900 border border-white/5"><AlignCenter className="w-3 h-3" /></Button>
                <Button variant="ghost" size="sm" className="h-8 flex-1 bg-zinc-900 border border-white/5"><AlignRight className="w-3 h-3" /></Button>
              </div>
            </div>
          </section>

          {/* Appearance Section */}
          <section className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase flex items-center gap-2">
              <Palette className="w-3 h-3" /> Appearance
            </h3>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Background</Label>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded bg-indigo-500 border border-white/10 shrink-0" />
                  <Input className="bg-zinc-900 border-white/5 h-8 text-[10px]" placeholder="#6366f1" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[9px] text-zinc-500">Radius</Label>
                <Input className="bg-zinc-900 border-white/5 h-8 text-[10px]" placeholder="8px" />
              </div>
            </div>
          </section>
        </div>
      </ScrollArea>
    </aside>
  );
};
