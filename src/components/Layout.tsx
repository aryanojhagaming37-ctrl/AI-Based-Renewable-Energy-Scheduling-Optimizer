import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Target, Zap, BarChart2, Settings } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Target, label: "Predict & Control", href: "/predict" },
  { icon: Zap, label: "24h Simulation", href: "/simulate" },
  { icon: BarChart2, label: "Analytics", href: "/analytics" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 p-6 flex flex-col justify-between">
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold neon-text tracking-tighter uppercase">SMARTGRID AI</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Renewable Optimizer v2.4</p>
        </div>

        <nav>
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn("sidebar-item group", isActive && "active")}
              >
                <item.icon className={cn("h-5 w-5 mr-3", isActive ? "text-emerald-500" : "group-hover:text-slate-300")} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="glass p-4 mt-auto space-y-2">
        <Link to="/settings" className="flex items-center text-[10px] text-slate-400 uppercase hover:text-slate-200 transition-colors">
          <Settings className="h-3 w-3 mr-1" /> System Settings
        </Link>
        <div className="progress-container mb-1">
          <div className="progress-bar" style={{ width: "92%" }}></div>
        </div>
        <div className="text-xs text-slate-300">92% Capacity</div>
      </div>
    </aside>
  );
}

export function Header({ title }: { title: string }) {
  // Get current date representation
  const dateStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <header className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-xl font-semibold text-slate-100">{title}</h2>
        <p className="text-sm text-slate-400">Real-time scheduling overview</p>
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex items-center">
          <span className="dot"></span>
          <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">System Online</span>
        </div>
        <div className="text-slate-400 text-sm border-l border-slate-700 pl-6">
          {dateStr} | {timeStr}
        </div>
      </div>
    </header>
  );
}

export function Layout({ children, title }: { children: React.ReactNode, title: string }) {
  return (
    <div className="flex h-screen w-full bg-[#020617] text-slate-200 font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-hidden relative">
        <main className="h-full w-full overflow-y-auto p-8 relative z-10 scroll-smooth">
          <Header title={title} />
          {children}
        </main>
      </div>
    </div>
  );
}
