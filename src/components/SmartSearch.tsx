import { useMemo, useState } from "react";
import { Search, MapPin, Locate, ArrowRight, Clock, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { locations } from "@/data/mockData";

interface Props {
  onSearch: (from: string, to: string) => void;
  recent: { from: string; to: string }[];
}

export const SmartSearch = ({ onSearch, recent }: Props) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [focus, setFocus] = useState<"from" | "to" | null>(null);

  const sugFrom = useMemo(() => locations.filter(l => l.toLowerCase().includes(from.toLowerCase()) && l !== from).slice(0, 5), [from]);
  const sugTo = useMemo(() => locations.filter(l => l.toLowerCase().includes(to.toLowerCase()) && l !== to).slice(0, 5), [to]);

  const useCurrent = () => setFrom("Current Location");
  const swap = () => { setFrom(to); setTo(from); };

  const submit = () => {
    if (!from.trim() || !to.trim()) return;
    onSearch(from, to);
  };

  return (
    <div className="rounded-2xl glass p-4 shadow-card relative">
      <div className="grid md:grid-cols-[1fr_auto_1fr_auto] gap-2 items-stretch">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-success" />
          <Input
            value={from}
            onFocus={() => setFocus("from")}
            onBlur={() => setTimeout(() => setFocus(null), 150)}
            onChange={e => setFrom(e.target.value)}
            placeholder="From"
            className="pl-9 bg-background"
          />
          {focus === "from" && (sugFrom.length > 0 || from === "") && (
            <div className="absolute z-20 mt-1 w-full rounded-xl border bg-popover shadow-lg overflow-hidden">
              <button onMouseDown={useCurrent} className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-left">
                <Locate className="h-4 w-4 text-primary" /> Use current location
              </button>
              {sugFrom.map(s => (
                <button key={s} onMouseDown={() => setFrom(s)} className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-left">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" /> {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <Button variant="ghost" size="icon" onClick={swap} className="self-center hidden md:inline-flex" aria-label="Swap">
          <ArrowRight className="h-4 w-4" />
        </Button>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-destructive" />
          <Input
            value={to}
            onFocus={() => setFocus("to")}
            onBlur={() => setTimeout(() => setFocus(null), 150)}
            onChange={e => setTo(e.target.value)}
            placeholder="To"
            className="pl-9 bg-background"
          />
          {focus === "to" && sugTo.length > 0 && (
            <div className="absolute z-20 mt-1 w-full rounded-xl border bg-popover shadow-lg overflow-hidden">
              {sugTo.map(s => (
                <button key={s} onMouseDown={() => setTo(s)} className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-left">
                  <MapPin className="h-3.5 w-3.5 text-muted-foreground" /> {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <Button onClick={submit} className="gradient-primary border-0 shadow-elegant">
          <Search className="h-4 w-4 mr-1" /> Search
        </Button>
      </div>

      {recent.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> Recent:</span>
          {recent.slice(0, 3).map((r, i) => (
            <button
              key={i}
              onClick={() => { setFrom(r.from); setTo(r.to); onSearch(r.from, r.to); }}
              className="text-xs px-2.5 py-1 rounded-full bg-muted hover:bg-accent transition flex items-center gap-1"
            >
              {r.from} <ArrowRight className="h-3 w-3" /> {r.to}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
