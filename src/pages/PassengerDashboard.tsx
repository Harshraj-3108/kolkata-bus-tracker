import { AppHeader } from "@/components/AppHeader";
import { BusMap } from "@/components/BusMap";
import { SmartSearch } from "@/components/SmartSearch";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  initialBuses, busStops, crowdColor, busStatus, statusColor,
  generateSearchResults, passengerTrips, frequentRoutes,
  type Bus, type SearchResult,
} from "@/data/mockData";
import { useEffect, useMemo, useState } from "react";
import {
  Bell, Clock, MapPin, Navigation, Sparkles, TrendingUp, Users,
  Star, History, Heart, ArrowRight, CheckCircle2, XCircle, Zap, Bus as BusIcon,
} from "lucide-react";
import { toast } from "sonner";

interface RouteKey { from: string; to: string }

const PassengerDashboard = () => {
  const [buses, setBuses] = useState<Bus[]>(initialBuses);
  const [selected, setSelected] = useState<string>(initialBuses[0].id);
  const [tick, setTick] = useState(0);

  const [recent, setRecent] = useState<RouteKey[]>([
    { from: "Central Square", to: "Airport Terminal 1" },
    { from: "University Gate", to: "City Mall" },
  ]);
  const [favourites, setFavourites] = useState<RouteKey[]>([
    { from: "Central Square", to: "Airport Terminal 1" },
  ]);
  const [results, setResults] = useState<SearchResult[] | null>(null);
  const [searched, setSearched] = useState<RouteKey | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setBuses(prev => prev.map(b => {
        if (!b.active) return b;
        const dx = (Math.random() - 0.5) * 4;
        const dy = (Math.random() - 0.5) * 4;
        return {
          ...b,
          lat: Math.min(92, Math.max(8, b.lat + dy)),
          lng: Math.min(92, Math.max(8, b.lng + dx)),
          speed: Math.max(15, Math.min(60, b.speed + (Math.random() - 0.5) * 6)),
        };
      }));
      setTick(t => t + 1);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      toast("🚌 Favourite route alert", { description: "BUS-101 (Central Sq → Airport) arriving in 2 mins" });
    }, 3500);
    return () => clearTimeout(id);
  }, []);

  const handleSearch = (from: string, to: string) => {
    setResults(generateSearchResults(from, to));
    setSearched({ from, to });
    setRecent(r => {
      const exists = r.find(x => x.from === from && x.to === to);
      const next = exists ? r : [{ from, to }, ...r].slice(0, 5);
      return next;
    });
    toast.success(`Found ${3} buses for ${from} → ${to}`);
  };

  const isFav = (k: RouteKey) => favourites.some(f => f.from === k.from && f.to === k.to);
  const toggleFav = (k: RouteKey) => {
    setFavourites(f => isFav(k) ? f.filter(x => !(x.from === k.from && x.to === k.to)) : [...f, k]);
    toast(isFav(k) ? "Removed from favourites" : "Added to favourites ⭐");
  };

  const selectedBus = useMemo(() => buses.find(b => b.id === selected)!, [buses, selected]);
  const eta = useMemo(() => Math.max(1, Math.round((100 - selectedBus.lat) / (selectedBus.speed / 10))), [selectedBus]);
  const selectedStatus = busStatus(selectedBus);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader role="Passenger" showLogout />
      <div className="container py-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Plan Your Trip</h1>
            <p className="text-sm text-muted-foreground">Search, save favourites and track buses live.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" /> Updated {tick}s ago
          </div>
        </div>

        <SmartSearch onSearch={handleSearch} recent={recent} />

        {results && searched && (
          <Card className="p-5 shadow-card animate-fade-in">
            <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Results</div>
                <div className="font-bold text-lg flex items-center gap-2">
                  {searched.from} <ArrowRight className="h-4 w-4 text-muted-foreground" /> {searched.to}
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => toggleFav(searched)}>
                <Heart className={`h-4 w-4 mr-1 ${isFav(searched) ? "fill-destructive text-destructive" : ""}`} />
                {isFav(searched) ? "Saved" : "Save route"}
              </Button>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {results.map((r, i) => (
                <div key={i} className="rounded-xl border p-4 hover:border-primary hover:shadow-elegant transition group">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-lg">{r.busNumber}</div>
                    <Badge className={crowdColor(r.crowd)}>{r.crowd}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{r.route}</div>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">ETA</div>
                      <div className="text-xl font-bold text-primary">{r.etaMin}m</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Trip</div>
                      <div className="font-semibold">{r.durationMin}m</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Fare</div>
                      <div className="font-semibold">₹{r.fare}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <BusMap buses={buses} selectedId={selected} onSelect={setSelected} />

            <Card className="p-5 shadow-card animate-fade-in">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">Selected bus</span>
                    <Badge className={statusColor(selectedStatus)}>{selectedStatus}</Badge>
                  </div>
                  <div className="mt-1 text-2xl font-bold">{selectedBus.number}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                    <Navigation className="h-3.5 w-3.5" /> {selectedBus.route}
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">ETA</div>
                    <div className="text-2xl font-bold text-primary">{eta}m</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Speed</div>
                    <div className="text-2xl font-bold">{Math.round(selectedBus.speed)}<span className="text-xs font-normal"> km/h</span></div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground">Crowd</div>
                    <Badge className={`mt-1 ${crowdColor(selectedBus.crowd)}`}>{selectedBus.crowd}</Badge>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <History className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Trip History</h3>
              </div>
              <div className="divide-y">
                {passengerTrips.map(t => (
                  <div key={t.id} className="flex items-center justify-between py-2.5">
                    <div className="flex items-center gap-3">
                      {t.status === "Completed"
                        ? <CheckCircle2 className="h-5 w-5 text-success" />
                        : <XCircle className="h-5 w-5 text-destructive" />}
                      <div>
                        <div className="text-sm font-medium flex items-center gap-1.5">
                          {t.from} <ArrowRight className="h-3 w-3 text-muted-foreground" /> {t.to}
                        </div>
                        <div className="text-xs text-muted-foreground">{t.date} • {t.bus}</div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">{t.status === "Completed" ? `${t.durationMin}m` : "—"}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Star className="h-4 w-4 text-warning" />
                <h3 className="font-semibold">Favourite Routes</h3>
              </div>
              {favourites.length === 0 ? (
                <p className="text-xs text-muted-foreground">Save a route from search results for one-click access.</p>
              ) : (
                <div className="space-y-2">
                  {favourites.map((f, i) => (
                    <div key={i} className="rounded-lg border p-3 hover:border-primary transition group">
                      <div className="flex items-center justify-between">
                        <button onClick={() => handleSearch(f.from, f.to)} className="text-left flex-1">
                          <div className="text-sm font-semibold flex items-center gap-1.5">
                            {f.from} <ArrowRight className="h-3 w-3 text-muted-foreground" /> {f.to}
                          </div>
                          <div className="text-[11px] text-success flex items-center gap-1 mt-0.5">
                            <Bell className="h-3 w-3" /> Smart alerts on
                          </div>
                        </button>
                        <button onClick={() => toggleFav(f)} aria-label="Remove favourite">
                          <Heart className="h-4 w-4 fill-destructive text-destructive" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Suggested for you</h3>
              </div>
              <div className="space-y-2">
                {frequentRoutes.map((r, i) => (
                  <button
                    key={i}
                    onClick={() => handleSearch(r.from, r.to)}
                    className="w-full text-left rounded-lg p-2.5 hover:bg-accent transition flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-medium flex items-center gap-1.5">
                        {r.from} <ArrowRight className="h-3 w-3 text-muted-foreground" /> {r.to}
                      </div>
                      <div className="text-[11px] text-muted-foreground">Used {r.count}× this month</div>
                    </div>
                    <BusIcon className="h-4 w-4 text-primary" />
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Notifications</h3>
              </div>
              <div className="space-y-2">
                <div className="rounded-lg bg-accent p-3 text-sm">
                  <div className="font-medium text-accent-foreground">⭐ Favourite arriving in 2 mins</div>
                  <div className="text-xs text-muted-foreground mt-0.5">BUS-101 → Central Square</div>
                </div>
                <div className="rounded-lg bg-warning/15 p-3 text-sm">
                  <div className="font-medium text-warning">Delay on saved route</div>
                  <div className="text-xs text-muted-foreground mt-0.5">BUS-309 delayed by 6 mins</div>
                </div>
              </div>
            </Card>

            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Smart Suggestions</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="rounded-xl border p-3 text-left hover:border-primary transition">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><TrendingUp className="h-3 w-3" /> Fastest</div>
                  <div className="font-bold mt-1">BUS-204</div>
                  <div className="text-xs text-muted-foreground">+3 mins faster</div>
                </button>
                <button className="rounded-xl border p-3 text-left hover:border-primary transition">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Users className="h-3 w-3" /> Least crowded</div>
                  <div className="font-bold mt-1">BUS-101</div>
                  <div className="text-xs text-muted-foreground">Plenty of seats</div>
                </button>
              </div>
            </Card>

            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Nearby Stops</h3>
              </div>
              <div className="space-y-2">
                {busStops.map(s => (
                  <div key={s.id} className="flex items-center justify-between rounded-lg p-2 hover:bg-muted/60 transition">
                    <div>
                      <div className="font-medium text-sm">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.distanceKm} km away</div>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-semibold text-primary">
                      <Clock className="h-3 w-3" /> {s.etaMin}m
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerDashboard;
