"use client";

import React, { createContext, useContext, useState, useCallback } from 'react';
import { GenerationResult } from '@/services/ai/GenerationService';

interface EditorContextType {
  activeResult: GenerationResult;
  setActiveResult: (result: GenerationResult) => void;
  selectedElementId: string | null;
  setSelectedElementId: (id: string | null) => void;
  viewportMode: 'desktop' | 'tablet' | 'mobile';
  setViewportMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  updateSection: (index: number, newContent: string) => void;
  reorderSections: (oldIndex: number, newIndex: number) => void;
  deleteSection: (index: number) => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export const EditorProvider = ({ children, initialResult }: { children: React.ReactNode, initialResult: GenerationResult }) => {
  const [activeResult, setActiveResult] = useState<GenerationResult>(initialResult);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const updateSection = useCallback((index: number, newContent: string) => {
    setActiveResult(prev => {
      // This is a simplified version. In a real app, we'd parse the JSX and update the specific node.
      // For now, we'll assume sections are discrete blocks in a list.
      return { ...prev }; 
    });
  }, []);

  const reorderSections = useCallback((oldIndex: number, newIndex: number) => {
    setActiveResult(prev => {
      const newSections = [...prev.sections];
      const [removed] = newSections.splice(oldIndex, 1);
      newSections.splice(newIndex, 0, removed);
      return { ...prev, sections: newSections };
    });
  }, []);

  const deleteSection = useCallback((index: number) => {
    setActiveResult(prev => {
      const newSections = prev.sections.filter((_, i) => i !== index);
      return { ...prev, sections: newSections };
    });
  }, []);

  return (
    <EditorContext.Provider value={{
      activeResult,
      setActiveResult,
      selectedElementId,
      setSelectedElementId,
      viewportMode,
      setViewportMode,
      updateSection,
      reorderSections,
      deleteSection
    }}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) throw new Error('useEditor must be used within an EditorProvider');
  return context;
};
