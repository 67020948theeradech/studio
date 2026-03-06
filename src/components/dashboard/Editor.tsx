
"use client";

import { Note } from "@/lib/types";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Sparkles, X, Share2, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { suggestTags } from "@/ai/flows/ai-tag-suggestion";
import { useToast } from "@/hooks/use-toast";

interface EditorProps {
  note: Note;
  onUpdate: (id: string, updates: Partial<Note>) => void;
  onDelete: (id: string) => void;
}

export function Editor({ note, onUpdate, onDelete }: EditorProps) {
  const [content, setContent] = useState(note.content);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setContent(note.content);
  }, [note.id]);

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    const lines = newContent.split("\n");
    const firstLine = lines[0]?.trim();
    onUpdate(note.id, {
      content: newContent,
      title: firstLine || "Untitled",
      updatedAt: Date.now(),
    });
  };

  const handleSuggestTags = async () => {
    if (!content.trim()) return;
    setIsSuggesting(true);
    try {
      const result = await suggestTags({ noteContent: content });
      const newTags = Array.from(new Set([...note.tags, ...result.tags]));
      onUpdate(note.id, { tags: newTags });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "Could not fetch tags at this time.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const removeTag = (tagToRemove: string) => {
    onUpdate(note.id, {
      tags: note.tags.filter((t) => t !== tagToRemove),
    });
  };

  const addTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const input = e.currentTarget;
      const tag = input.value.trim().toLowerCase();
      if (tag && !note.tags.includes(tag)) {
        onUpdate(note.id, { tags: [...note.tags, tag] });
        input.value = "";
      }
    }
  };

  const exportMarkdown = () => {
    const element = document.createElement("a");
    const file = new Blob([`# ${note.title}\n\n${note.content}\n\nTags: ${note.tags.join(", ")}`], { type: "text/markdown" });
    element.href = URL.createObjectURL(file);
    element.download = `${note.title.toLowerCase().replace(/\s+/g, "-")}.md`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSuggestTags}
            disabled={isSuggesting}
            className="text-accent hover:text-accent hover:bg-accent/10 font-bold uppercase text-xs tracking-widest"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {isSuggesting ? "Analyzing..." : "AI Suggest Tags"}
          </Button>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <div className="flex flex-wrap gap-2">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-secondary text-[10px] font-black uppercase border border-border"
              >
                {tag}
                <button onClick={() => removeTag(tag)}>
                  <X className="w-3 h-3 hover:text-destructive" />
                </button>
              </span>
            ))}
            <input
              type="text"
              placeholder="+ Add tag..."
              onKeyDown={addTag}
              className="bg-transparent border-none focus:ring-0 text-[10px] uppercase font-bold w-20 outline-none placeholder:text-muted-foreground/50"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={exportMarkdown} title="Export Markdown">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onDelete(note.id)} className="text-muted-foreground hover:text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 p-6 sm:p-12 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-primary leading-tight">
            {note.title || "Untiled Note"}
          </h1>
          <div className="flex items-center gap-4 mt-4 font-mono text-xs text-muted-foreground">
            <span>CREATED: {new Date(note.createdAt).toLocaleDateString()}</span>
            <span>LAST MODIFIED: {new Date(note.updatedAt).toLocaleTimeString()}</span>
          </div>
        </div>
        <Textarea
          value={content}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Start typing your vision..."
          className="w-full h-[calc(100vh-400px)] resize-none border-none bg-transparent focus-visible:ring-0 text-xl font-light leading-relaxed p-0 placeholder:text-muted-foreground/20"
          autoFocus
        />
      </div>
    </div>
  );
}
