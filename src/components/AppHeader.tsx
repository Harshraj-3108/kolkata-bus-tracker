import { Bus, Moon, Sun, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface Props {
  role?: string;
  showLogout?: boolean;
}

export const AppHeader = ({ role, showLogout }: Props) => {
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 glass border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl gradient-primary blur-md opacity-60 group-hover:opacity-100 transition" />
            <div className="relative h-10 w-10 rounded-xl gradient-primary grid place-items-center shadow-elegant">
              <Bus className="h-5 w-5 text-primary-foreground" />
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-bold text-lg">SmartBus</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Live Tracking</div>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          {role && (
            <span className="hidden sm:inline-flex text-xs px-3 py-1 rounded-full bg-accent text-accent-foreground font-medium">
              {role}
            </span>
          )}
          <Button variant="ghost" size="icon" onClick={() => setDark(d => !d)} aria-label="Toggle theme">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          {showLogout && (
            <Button variant="outline" size="sm" onClick={() => navigate("/")}>
              <LogOut className="h-4 w-4 mr-1" /> Logout
            </Button>
          )}
        </div>
      </div>
    </header>
  );
};