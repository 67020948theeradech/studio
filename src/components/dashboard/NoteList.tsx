
"use client";

import { Note } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { Search, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function NoteList({
  notes,
  selectedNoteId,
  onSelectNote,
  searchQuery,
  onSearchChange,
}: NoteListProps) {
  const [filterTag, setFilterTag] = useState<string | null>(null);

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !filterTag || note.tags.includes(filterTag);
    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags)));

  return (
    <div className="flex flex-col h-full border-r border-border bg-background">
      <div className="p-4 space-y-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search (Cmd+K)"
            className="pl-9 bg-secondary/30 border-none focus-visible:ring-1 focus-visible:ring-primary h-10"
          />
        </div>

        {allTags.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
            <button
              onClick={() => setFilterTag(null)}
              className={cn(
                "px-2 py-1 text-xs font-bold uppercase tracking-wider border transition-colors whitespace-nowrap",
                !filterTag ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-muted"
              )}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setFilterTag(tag === filterTag ? null : tag)}
                className={cn(
                  "px-2 py-1 text-xs font-bold uppercase tracking-wider border transition-colors whitespace-nowrap flex items-center gap-1",
                  tag === filterTag ? "bg-accent text-background border-accent" : "border-border text-muted-foreground hover:border-muted"
                )}
              >
                <Tag className="w-3 h-3" />
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {filteredNotes.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground italic text-sm">
            No notes found.
          </div>
        ) : (
          filteredNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => onSelectNote(note.id)}
              className={cn(
                "p-4 border-b border-border cursor-pointer transition-all hover:bg-secondary/50",
                selectedNoteId === note.id ? "bg-secondary border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
              )}
            >
              <h3 className="font-bold text-sm mb-1 truncate uppercase">
                {note.title || "Untitled Note"}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2 font-light">
                {note.content}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {note.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-[10px] bg-muted px-1 font-bold uppercase text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                  {note.tags.length > 2 && (
                    <span className="text-[10px] text-muted-foreground">+{note.tags.length - 2}</span>
                  )}
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {formatDistanceToNow(note.updatedAt, { addSuffix: true })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
