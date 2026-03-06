
"use client";

import { useState, useRef, useEffect } from "react";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";

interface QuickAddProps {
  onAdd: (content: string) => void;
}

export function QuickAdd({ onAdd }: QuickAddProps) {
  const [content, setContent] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onAdd(content);
      setContent("");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "n") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <form onSubmit={handleSubmit} className="w-full border-b border-border bg-background p-4">
      <div className="relative flex items-center group">
        <Plus className="absolute left-3 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <Input
          ref={inputRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="New idea... (Cmd+N)"
          className="pl-11 h-14 text-lg font-medium border-2 border-transparent focus-visible:border-primary focus-visible:ring-0 bg-secondary/50"
        />
        {content && (
          <div className="absolute right-4 text-xs font-mono text-muted-foreground uppercase tracking-widest pointer-events-none">
            Enter to save
          </div>
        )}
      </div>
    </form>
  );
}
