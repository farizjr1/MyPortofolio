import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Plus, ChevronLeft, ChevronRight } from "lucide-react";

interface ChipsInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}

/**
 * Editable list of small labels (chips): type + Enter/comma or the + button
 * to add, X to remove, arrows to reorder. Labels are fully free text.
 */
export default function ChipsInput({ value, onChange, placeholder }: ChipsInputProps) {
  const [draft, setDraft] = useState("");
  const items = Array.isArray(value) ? value : [];

  const add = () => {
    const label = draft.trim().replace(/,+$/, "").trim();
    if (!label) return;
    if (!items.some((i) => i.toLowerCase() === label.toLowerCase())) {
      onChange([...items, label]);
    }
    setDraft("");
  };

  const remove = (index: number) => onChange(items.filter((_, i) => i !== index));

  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="space-y-2">
      {items.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center gap-0.5 rounded-full border border-border bg-secondary/60 py-0.5 pl-2.5 pr-1 text-xs font-medium"
            >
              {item}
              <button
                type="button"
                aria-label={`Geser ${item} ke kiri`}
                className="rounded-full p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                disabled={index === 0}
                onClick={() => move(index, -1)}
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label={`Geser ${item} ke kanan`}
                className="rounded-full p-0.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                disabled={index === items.length - 1}
                onClick={() => move(index, 1)}
              >
                <ChevronRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label={`Hapus ${item}`}
                className="rounded-full p-0.5 text-muted-foreground hover:text-destructive"
                onClick={() => remove(index)}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2">
        <Input
          value={draft}
          placeholder={placeholder ?? "Ketik label lalu Enter, mis. React"}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            }
          }}
        />
        <Button type="button" variant="outline" size="icon" className="shrink-0" onClick={add} aria-label="Tambah label">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
