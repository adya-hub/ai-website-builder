"use client";

import { useEditor } from "@/context/EditorContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  ChevronRight, 
  ChevronDown, 
  Layers, 
  MousePointer2, 
  Eye, 
  EyeOff,
  GripVertical
} from "lucide-react";
import { useState } from "react";
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const SortableItem = ({ id, name, isSelected, onSelect }: any) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      className={`group flex items-center gap-2 p-1.5 rounded-md cursor-pointer transition-colors ${
        isSelected ? 'bg-indigo-500/20 text-indigo-400' : 'hover:bg-white/5 text-zinc-400'
      }`}
      onClick={() => onSelect(id)}
    >
      <div {...attributes} {...listeners} className="opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="w-3 h-3 text-zinc-600" />
      </div>
      <Layers className="w-3.5 h-3.5 shrink-0" />
      <span className="text-[11px] font-medium truncate flex-1">{name}</span>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-1 hover:text-white"><Eye className="w-3 h-3" /></button>
      </div>
    </div>
  );
};

export const ComponentTree = () => {
  const { activeResult, selectedElementId, setSelectedElementId, reorderSections } = useEditor();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ "page": true });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = activeResult.sections.indexOf(active.id);
      const newIndex = activeResult.sections.indexOf(over.id);
      reorderSections(oldIndex, newIndex);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-white/5 bg-zinc-950 flex items-center justify-between">
        <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
          <Layers className="w-3 h-3" /> Layers
        </h3>
        <span className="text-[9px] text-zinc-600">{activeResult.sections.length} sections</span>
      </div>
      
      <ScrollArea className="flex-1 p-2">
        <div className="space-y-1">
          <div 
            className="flex items-center gap-2 p-1.5 rounded-md hover:bg-white/5 cursor-pointer text-white"
            onClick={() => setExpanded(prev => ({ ...prev, "page": !prev.page }))}
          >
            {expanded["page"] ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            <span className="text-[11px] font-bold uppercase tracking-tighter">Page Root</span>
          </div>

          {expanded["page"] && (
            <div className="ml-4 border-l border-white/5 pl-2 space-y-1">
              <DndContext 
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext 
                  items={activeResult.sections}
                  strategy={verticalListSortingStrategy}
                >
                  {activeResult.sections.map((section) => (
                    <SortableItem 
                      key={section} 
                      id={section} 
                      name={section} 
                      isSelected={selectedElementId === section}
                      onSelect={setSelectedElementId}
                    />
                  ))}
                </SortableContext>
              </DndContext>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
