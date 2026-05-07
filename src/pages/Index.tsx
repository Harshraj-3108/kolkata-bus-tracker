import { Link } from "react-router-dom";
import { Bus, MapPin, Users, Shield, ArrowRight, Activity, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AppHeader } from "@/components/AppHeader";

const roles = [
  {
    title: "Passenger",
    desc: "Track buses live, see ETAs and crowd levels.",
    icon: Users,
    to: "/login/passenger",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    title: "Driver",
    desc: "Start trips and broadcast your location.",
    icon: Bus,
    to: "/login/driver",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Admin",
    desc: "Manage fleet, routes and analytics.",
    icon: Shield,
    to: "/login/admin",
    accent: "from-emerald-500 to-teal-500",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-primary-glow/30 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="container py-16 md:py-24 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium mb-6">
            <Activity className="h-3 w-3 text-primary" /> Real-time fleet intelligence
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto">
            Smart Bus Tracking, <span className="text-gradient">reimagined</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Live locations, ETAs, crowd insights and fleet analytics — all in a beautifully simple dashboard.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="gradient-primary shadow-elegant border-0">
              <Link to="/login/passenger">Try Passenger Demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#roles">Explore roles</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="roles" className="container pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((r, i) => (
            <Card key={r.title} className="group relative overflow-hidden p-6 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 animate-scale-in" style={{ animationDelay: `${i * 80}ms` }}>
              <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${r.accent} opacity-10 group-hover:opacity-20 transition`} />
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${r.accent} grid place-items-center shadow-elegant`}>
                <r.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-xl font-bold">{r.title} Login</h3>
              <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
              <Button asChild className="mt-5 w-full" variant="secondary">
                <Link to={r.to}>Continue <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-4">
          {[
            { icon: MapPin, label: "Live tracking", value: "Real-time GPS simulation" },
            { icon: Zap, label: "Smart ETA", value: "Predictive arrival times" },
            { icon: Users, label: "Crowd insights", value: "Plan a comfortable ride" },
          ].map(f => (
            <div key={f.label} className="glass rounded-2xl p-5 flex items-start gap-3">
              <f.icon className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <div className="font-semibold text-sm">{f.label}</div>
                <div className="text-xs text-muted-foreground">{f.value}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
