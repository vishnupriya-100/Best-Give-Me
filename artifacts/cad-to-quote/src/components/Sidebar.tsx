import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, UploadCloud, PieChart, Lightbulb, History, Settings as SettingsIcon, Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Upload CAD", path: "/upload", icon: UploadCloud },
  { name: "Quote Results", path: "/quote-results", icon: PieChart },
  { name: "Insights & DFM", path: "/insights", icon: Lightbulb },
  { name: "Simulator", path: "/simulator", icon: Hexagon },
  { name: "Quote History", path: "/history", icon: History },
  { name: "Settings", path: "/settings", icon: SettingsIcon },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 flex-shrink-0 border-r border-border bg-card hidden md:flex flex-col h-full sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-border">
        <img 
          src={`${import.meta.env.BASE_URL}images/logo.png`} 
          alt="Logo" 
          className="w-8 h-8 mr-3 rounded-md"
        />
        <h1 className="font-display font-bold text-lg text-foreground tracking-tight">AutoQuote AI</h1>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">Main Menu</div>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 mr-3 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
              )} />
              {item.name}
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 border-t border-border">
        <div className="bg-muted rounded-xl p-4">
          <p className="text-xs font-medium text-foreground mb-1">Pro Plan</p>
          <p className="text-xs text-muted-foreground mb-3">14 quotes remaining</p>
          <div className="w-full bg-background rounded-full h-1.5 mb-3">
            <div className="bg-primary h-1.5 rounded-full w-[60%]"></div>
          </div>
          <button className="w-full text-xs font-semibold bg-background text-foreground py-2 rounded-lg hover:bg-background/80 transition-colors border border-border shadow-sm">
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
}
