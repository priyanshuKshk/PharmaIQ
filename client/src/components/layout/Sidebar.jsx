import {
  LayoutDashboard,
  Upload,
  BarChart3,
  BrainCircuit,
  TrendingUp,
  Settings,
  Pill,
} from "lucide-react";
import { Link } from "react-router-dom";
const menu = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Upload Data",
    icon: Upload,
    path: "/upload",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    path: "/analytics",
  },
  {
    title: "AI Insights",
    icon: BrainCircuit,
    path: "/ai",
  },
  {
    title: "Forecast",
    icon: TrendingUp,
    path: "/forecast",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 h-screen bg-slate-900 border-r border-slate-700 flex flex-col">

      <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-700">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Pill className="text-white" size={24} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">PharmaIQ</h1>
          <p className="text-slate-400 text-sm">Analytics Platform</p>
        </div>
      </div>

     <nav className="flex-1 px-4 py-6">
  {menu.map((item) => {
    const Icon = item.icon;

    return (
      <Link
        key={item.title}
        to={item.path}
        className="flex items-center gap-4 w-full px-4 py-3 mb-2 rounded-xl text-slate-300 hover:bg-blue-600 hover:text-white transition-all"
      >
        <Icon size={20} />
        <span>{item.title}</span>
      </Link>
    );
  })}
</nav>

    </aside>
  );
}