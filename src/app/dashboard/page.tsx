
"use client";

import { useState, useEffect, useMemo } from "react";
import { Note } from "@/lib/types";
import { QuickAdd } from "@/components/dashboard/QuickAdd";
import { NoteList } from "@/components/dashboard/NoteList";
import { Editor } from "@/components/dashboard/Editor";
import { LogOut, LayoutGrid, BarChart3, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Dashboard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Persistence
  useEffect(() => {
    const savedNotes = localStorage.getItem("stark_notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("stark_notes", JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const addNote = (content: string) => {
    const lines = content.split("\n");
    const title = lines[0]?.trim() || "Untitled Note";
    const newNote: Note = {
      id: crypto.randomUUID(),
      title,
      content,
      tags: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setSelectedNoteId(newNote.id);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (selectedNoteId === id) setSelectedNoteId(null);
  };

  const selectedNote = useMemo(() => 
    notes.find((n) => n.id === selectedNoteId), 
    [notes, selectedNoteId]
  );

  const stats = useMemo(() => ({
    total: notes.length,
    tags: new Set(notes.flatMap(n => n.tags)).size,
    latest: notes[0]?.title || "N/A"
  }), [notes]);

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
        searchInput?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!isLoaded) return null;

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden font-body">
      {/* Mini Sidebar */}
      <aside className="w-16 border-r border-border flex flex-col items-center py-6 gap-8 bg-secondary/10">
        <div className="w-10 h-10 bg-primary flex items-center justify-center font-black text-white text-xl">S</div>
        <nav className="flex-1 flex flex-col gap-6">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary"><LayoutGrid className="w-6 h-6"/></Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary"><BarChart3 className="w-6 h-6"/></Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary"><Settings className="w-6 h-6"/></Button>
        </nav>
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive"><LogOut className="w-6 h-6"/></Button>
        </Link>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <QuickAdd onAdd={addNote} />
        
        <div className="flex-1 flex overflow-hidden">
          {/* Notes List */}
          <div className="w-80 flex-shrink-0 flex flex-col overflow-hidden">
            <NoteList
              notes={notes}
              selectedNoteId={selectedNoteId}
              onSelectNote={setSelectedNoteId}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            {/* Stats Footer */}
            <div className="p-4 bg-secondary/20 border-t border-border font-mono text-[10px] uppercase tracking-widest text-muted-foreground space-y-1">
              <div className="flex justify-between"><span>TOTAL NOTES:</span> <span className="text-foreground">{stats.total}</span></div>
              <div className="flex justify-between"><span>UNIQUE TAGS:</span> <span className="text-foreground">{stats.tags}</span></div>
            </div>
          </div>

          {/* Editor Area */}
          <main className="flex-1 overflow-hidden">
            {selectedNote ? (
              <Editor
                note={selectedNote}
                onUpdate={updateNote}
                onDelete={deleteNote}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="w-32 h-32 border-2 border-dashed border-border flex items-center justify-center opacity-20">
                  <LayoutGrid className="w-12 h-12" />
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase text-muted-foreground/30">No Note Selected</h2>
                  <p className="text-muted-foreground/20 font-light">Capture a new thought or select from the list.</p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
