import { useNavigate, useParams, Link } from "react-router-dom";
import { AppHeader } from "@/components/AppHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Bus, Users, Shield, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const meta: Record<string, { title: string; icon: any; to: string; gradient: string }> = {
  passenger: { title: "Passenger", icon: Users, to: "/passenger", gradient: "from-blue-500 to-cyan-500" },
  driver: { title: "Driver", icon: Bus, to: "/driver", gradient: "from-violet-500 to-fuchsia-500" },
  admin: { title: "Admin", icon: Shield, to: "/admin", gradient: "from-emerald-500 to-teal-500" },
};

const Login = () => {
  const { role = "passenger" } = useParams();
  const navigate = useNavigate();
  const m = meta[role] ?? meta.passenger;
  const Icon = m.icon;
  const [email, setEmail] = useState(`demo.${role}@smartbus.app`);
  const [password, setPassword] = useState("demo1234");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Welcome, ${m.title}!`);
    navigate(m.to);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <div className="container py-12 grid md:grid-cols-2 gap-10 items-center">
        <div className="hidden md:block animate-fade-in">
          <div className={`inline-flex h-14 w-14 rounded-2xl bg-gradient-to-br ${m.gradient} grid place-items-center shadow-elegant`}>
            <Icon className="h-7 w-7 text-white" />
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight">{m.title} <span className="text-gradient">Sign in</span></h1>
          <p className="mt-3 text-muted-foreground max-w-md">
            This is a frontend demo. Any credentials work — just hit continue to explore the {m.title.toLowerCase()} dashboard.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            <li>✓ No real authentication</li>
            <li>✓ Simulated real-time data</li>
            <li>✓ Switch roles anytime</li>
          </ul>
        </div>

        <Card className="p-7 shadow-elegant animate-scale-in">
          <div className="md:hidden mb-4">
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${m.gradient} grid place-items-center`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold">{m.title} Login</h2>
          <p className="text-sm text-muted-foreground mt-1">Enter any details — demo only</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pw">Password</Label>
              <Input id="pw" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full gradient-primary border-0 shadow-elegant">
              Continue <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-5 flex justify-between text-xs">
            <Link to="/" className="text-muted-foreground hover:text-primary">← All roles</Link>
            <span className="text-muted-foreground">Demo mode</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;