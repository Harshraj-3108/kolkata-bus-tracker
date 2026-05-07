import { AppHeader } from "@/components/AppHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import {
  Play, Square, Radio, Gauge, Route, Users, MapPin, UserX,
  Star, TrendingUp, CheckCircle2, History, ArrowRight, XCircle, UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import { crowdColor, statusColor, driverTrips, type CrowdLevel } from "@/data/mockData";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";

const levels: CrowdLevel[] = ["Low", "Medium", "High"];
const reasons = ["Sick", "Emergency", "Personal", "Other"];

const DriverPanel = () => {
  const [active, setActive] = useState(false);
  const [crowd, setCrowd] = useState<CrowdLevel>("Low");
  const [pings, setPings] = useState(0);
  const [duration, setDuration] = useState(0);
  const [absent, setAbsent] = useState(false);
  const [reason, setReason] = useState(reasons[0]);
  const [absentOpen, setAbsentOpen] = useState(false);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setPings(p => p + 1);
      setDuration(d => d + 1);
    }, 2000);
    return () => clearInterval(id);
  }, [active]);

  const start = () => { setActive(true); setPings(0); setDuration(0); toast.success("Trip started — broadcasting location"); };
  const end = () => { setActive(false); toast("Trip ended", { description: `Sent ${pings} location updates` }); };

  const markAbsent = () => {
    setAbsent(true);
    setActive(false);
    setAbsentOpen(false);
    toast.error(`Marked absent: ${reason}`, { description: "Substitute driver being assigned…" });
    setTimeout(() => toast.success("Replacement driver assigned: Vikram T."), 1800);
  };
  const returnDuty = () => { setAbsent(false); toast.success("Marked back on duty"); };

  const status = absent ? "Cancelled" : active ? (pings > 5 ? "Delayed" : "Running") : "Running";

  const stats = [
    { label: "Trips completed", value: 142, icon: CheckCircle2, color: "from-emerald-500 to-teal-500" },
    { label: "On-time", value: "94%", icon: TrendingUp, color: "from-blue-500 to-cyan-500" },
    { label: "Rating", value: "4.8", icon: Star, color: "from-amber-500 to-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader role="Driver" showLogout />
      <div className="container py-6 space-y-6">
        <div className="flex items-end justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Driver Panel</h1>
            <p className="text-sm text-muted-foreground">Manage your trip and broadcast updates.</p>
          </div>
          <Badge className={statusColor(status as any)}>Bus: {status}</Badge>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <Card key={s.label} className="p-5 shadow-card relative overflow-hidden animate-scale-in" style={{ animationDelay: `${i*60}ms` }}>
              <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${s.color} opacity-20`} />
              <div className={`relative h-10 w-10 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center shadow-elegant`}>
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <div className="mt-4 text-3xl font-extrabold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </Card>
          ))}
        </div>

        {absent && (
          <Card className="p-5 shadow-card border-warning/40 bg-warning/10 animate-fade-in">
            <div className="flex items-start gap-3 flex-wrap">
              <div className="h-10 w-10 rounded-xl gradient-primary grid place-items-center shadow-elegant">
                <UserCheck className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-[200px]">
                <div className="font-semibold">Replacement Driver Assigned</div>
                <div className="text-sm text-muted-foreground">Vikram T. is covering BUS-101 — Reason: {reason}</div>
              </div>
              <Button variant="outline" size="sm" onClick={returnDuty}>I'm back</Button>
            </div>
          </Card>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 p-6 shadow-card relative overflow-hidden">
            <div className={`absolute -top-20 -right-20 h-64 w-64 rounded-full ${active ? "bg-success/30" : absent ? "bg-destructive/20" : "bg-muted"} blur-3xl transition`} />
            <div className="relative">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-success animate-pulse" : absent ? "bg-destructive" : "bg-muted-foreground"}`} />
                <span className="text-xs uppercase tracking-widest font-semibold">{absent ? "Absent" : active ? "On Trip" : "Off Duty"}</span>
              </div>
              <div className="mt-2 text-3xl font-extrabold">BUS-101</div>
              <div className="text-muted-foreground text-sm flex items-center gap-1.5 mt-1">
                <Route className="h-4 w-4" /> Downtown ↔ Airport
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-muted/60 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Pings</div>
                  <div className="text-2xl font-bold">{pings}</div>
                </div>
                <div className="rounded-xl bg-muted/60 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Duration</div>
                  <div className="text-2xl font-bold">{Math.floor(duration/30)}:{String(duration%30 * 2).padStart(2,'0')}</div>
                </div>
                <div className="rounded-xl bg-muted/60 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Crowd</div>
                  <Badge className={`mt-1 ${crowdColor(crowd)}`}>{crowd}</Badge>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {!active ? (
                  <Button size="lg" onClick={start} disabled={absent} className="gradient-primary border-0 shadow-elegant">
                    <Play className="h-4 w-4 mr-2" /> Start Trip
                  </Button>
                ) : (
                  <Button size="lg" variant="destructive" onClick={end}>
                    <Square className="h-4 w-4 mr-2" /> End Trip
                  </Button>
                )}
                <Button size="lg" variant="outline" disabled={!active} onClick={() => toast.success("Location pinged")}>
                  <Radio className="h-4 w-4 mr-2" /> Send Ping
                </Button>

                <Dialog open={absentOpen} onOpenChange={setAbsentOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" variant="outline" disabled={absent} className="ml-auto border-destructive/40 text-destructive hover:bg-destructive/10">
                      <UserX className="h-4 w-4 mr-2" /> Mark as Absent
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Mark yourself absent</DialogTitle>
                      <DialogDescription>
                        Bus status will become inactive and a substitute driver will be requested.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Reason</label>
                      <Select value={reason} onValueChange={setReason}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {reasons.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <DialogFooter>
                      <Button variant="ghost" onClick={() => setAbsentOpen(false)}>Cancel</Button>
                      <Button variant="destructive" onClick={markAbsent}>Confirm Absent</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Users className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Crowd Level</h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {levels.map(l => (
                  <button
                    key={l}
                    onClick={() => { setCrowd(l); toast(`Crowd set to ${l}`); }}
                    className={`rounded-lg py-2 text-sm font-semibold border transition ${
                      crowd === l ? `${crowdColor(l)} border-transparent shadow-elegant` : "bg-card hover:bg-muted"
                    }`}
                  >{l}</button>
                ))}
              </div>
            </Card>

            <Card className="p-5 shadow-card">
              <div className="flex items-center gap-2 mb-3">
                <Gauge className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Live Telemetry</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Speed</span><span className="font-semibold">{active ? 38 : 0} km/h</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Next stop</span><span className="font-semibold">Central Sq.</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />Coords</span><span className="font-mono text-xs">28.61, 77.20</span></div>
              </div>
            </Card>
          </div>
        </div>

        <Card className="p-5 shadow-card">
          <div className="flex items-center gap-2 mb-3">
            <History className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">Trip History</h3>
          </div>
          <div className="divide-y">
            {driverTrips.map(t => (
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
                <div className="text-sm text-muted-foreground">{t.status === "Completed" ? `${t.durationMin}m` : "Cancelled"}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DriverPanel;
