import { Bus } from "@/data/mockData";
import { Bus as BusIcon, MapPin } from "lucide-react";
import { crowdDot } from "@/data/mockData";

interface Props {
  buses: Bus[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export const BusMap = ({ buses, selectedId, onSelect }: Props) => {
  return (
    <div className="relative w-full h-[420px] md:h-[520px] rounded-2xl overflow-hidden shadow-card border">
      {/* Faux map background */}
      <div className="absolute inset-0 bg-[hsl(210_40%_94%)] dark:bg-[hsl(217_33%_12%)]">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M 5 0 L 0 0 0 5" fill="none" stroke="hsl(var(--border))" strokeWidth="0.15" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
          {/* Roads */}
          <path d="M 0 30 Q 30 35 50 28 T 100 32" stroke="hsl(var(--primary)/0.5)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M 10 0 Q 20 40 35 60 T 60 100" stroke="hsl(var(--primary)/0.4)" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M 0 70 L 100 65" stroke="hsl(var(--primary)/0.4)" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M 70 0 L 75 100" stroke="hsl(var(--primary)/0.35)" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          {/* Stops */}
          {[[20,32],[55,28],[78,32],[35,60],[60,68],[75,65]].map(([x,y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="0.9" fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth="0.4" />
            </g>
          ))}
        </svg>
      </div>

      {/* Bus markers */}
      {buses.map(b => (
        <button
          key={b.id}
          onClick={() => onSelect?.(b.id)}
          className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-linear group"
          style={{ left: `${b.lng}%`, top: `${b.lat}%` }}
        >
          <span className={`absolute inset-0 rounded-full ${crowdDot(b.crowd)} animate-pulse-ring`} />
          <span className={`relative grid place-items-center h-9 w-9 rounded-full shadow-elegant border-2 border-background ${
            selectedId === b.id ? "gradient-primary scale-110" : "bg-card"
          }`}>
            <BusIcon className={`h-4 w-4 ${selectedId === b.id ? "text-primary-foreground" : "text-primary"}`} />
          </span>
          <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[10px] font-bold whitespace-nowrap px-1.5 py-0.5 rounded bg-background/90 border opacity-0 group-hover:opacity-100 transition">
            {b.number}
          </span>
        </button>
      ))}

      {/* Legend */}
      <div className="absolute bottom-3 left-3 glass rounded-lg p-2 text-xs space-y-1">
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-success" /> Low crowd</div>
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-warning" /> Medium</div>
        <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-destructive" /> High</div>
      </div>
      <div className="absolute top-3 right-3 glass rounded-lg px-3 py-1.5 text-xs flex items-center gap-1.5 font-medium">
        <MapPin className="h-3 w-3 text-primary" /> Live · Demo
      </div>
    </div>
  );
};