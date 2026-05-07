import { AppHeader } from "@/components/AppHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { initialBuses, routes, crowdColor, busStatus, statusColor, type Bus } from "@/data/mockData";
import { useMemo, useState } from "react";
import { Bus as BusIcon, Plus, Trash2, Activity, Clock, Layers } from "lucide-react";
import { toast } from "sonner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const AdminDashboard = () => {
  const [buses, setBuses] = useState<Bus[]>(initialBuses);
  const [newNumber, setNewNumber] = useState("");
  const [newRoute, setNewRoute] = useState(routes[0]);

  const stats = useMemo(() => {
    const total = buses.length;
    const active = buses.filter(b => b.active).length;
    const avgDelay = buses.length ? (buses.reduce((s, b) => s + b.delayMin, 0) / buses.length).toFixed(1) : "0";
    return { total, active, avgDelay };
  }, [buses]);

  const addBus = () => {
    if (!newNumber.trim()) return toast.error("Bus number required");
    setBuses(b => [...b, {
      id: `b${Date.now()}`, number: newNumber.toUpperCase(), route: newRoute,
      driver: "Unassigned", lat: 50, lng: 50, speed: 0, crowd: "Low", active: false, delayMin: 0,
    }]);
    toast.success(`${newNumber} added to fleet`);
    setNewNumber("");
  };

  const removeBus = (id: string) => {
    setBuses(b => b.filter(x => x.id !== id));
    toast("Bus removed");
  };

  const assignRoute = (id: string, route: string) => {
    setBuses(b => b.map(x => x.id === id ? { ...x, route } : x));
  };

  const toggleActive = (id: string) => {
    setBuses(b => b.map(x => x.id === id ? { ...x, active: !x.active } : x));
  };

  const cards = [
    { label: "Total Buses", value: stats.total, icon: BusIcon, color: "from-blue-500 to-cyan-500" },
    { label: "Active Buses", value: stats.active, icon: Activity, color: "from-emerald-500 to-teal-500" },
    { label: "Avg Delay", value: `${stats.avgDelay}m`, icon: Clock, color: "from-amber-500 to-orange-500" },
    { label: "Routes", value: routes.length, icon: Layers, color: "from-violet-500 to-fuchsia-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader role="Admin" showLogout />
      <div className="container py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Fleet Overview</h1>
          <p className="text-sm text-muted-foreground">Manage buses, routes and monitor performance.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <Card key={c.label} className="p-5 shadow-card relative overflow-hidden animate-scale-in" style={{ animationDelay: `${i*60}ms` }}>
              <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br ${c.color} opacity-20`} />
              <div className={`relative h-10 w-10 rounded-xl bg-gradient-to-br ${c.color} grid place-items-center shadow-elegant`}>
                <c.icon className="h-5 w-5 text-white" />
              </div>
              <div className="mt-4 text-3xl font-extrabold">{c.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{c.label}</div>
            </Card>
          ))}
        </div>

        <Card className="p-5 shadow-card">
          <h3 className="font-semibold mb-3">Add a Bus</h3>
          <div className="flex flex-wrap gap-2">
            <Input placeholder="BUS-XXX" value={newNumber} onChange={e => setNewNumber(e.target.value)} className="max-w-xs" />
            <Select value={newRoute} onValueChange={setNewRoute}>
              <SelectTrigger className="max-w-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                {routes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={addBus} className="gradient-primary border-0 shadow-elegant">
              <Plus className="h-4 w-4 mr-1" /> Add Bus
            </Button>
          </div>
        </Card>

        <Card className="shadow-card overflow-hidden">
          <div className="p-5 border-b">
            <h3 className="font-semibold">All Buses</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="text-left p-3">Bus</th>
                  <th className="text-left p-3">Driver</th>
                  <th className="text-left p-3">Route</th>
                  <th className="text-left p-3">Crowd</th>
                  <th className="text-left p-3">Status</th>
                  <th className="text-right p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {buses.map(b => (
                  <tr key={b.id} className="border-t hover:bg-muted/30 transition">
                    <td className="p-3 font-bold">{b.number}</td>
                    <td className="p-3 text-muted-foreground">{b.driver}</td>
                    <td className="p-3">
                      <Select value={b.route} onValueChange={(v) => assignRoute(b.id, v)}>
                        <SelectTrigger className="h-8 text-xs w-[200px]"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {routes.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="p-3"><Badge className={crowdColor(b.crowd)}>{b.crowd}</Badge></td>
                    <td className="p-3">
                      <button onClick={() => toggleActive(b.id)} className="inline-flex">
                        <Badge className={statusColor(busStatus(b))}>{busStatus(b)}</Badge>
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <Button size="sm" variant="ghost" onClick={() => removeBus(b.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;