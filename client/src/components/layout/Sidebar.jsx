import {
  LayoutDashboard,
  Upload,
  BarChart3,
  BrainCircuit,
  TrendingUp,
  Settings,
  FileSpreadsheet,
  Pill,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/" },
  { title: "Upload Data", icon: Upload, path: "/upload" },
  { title: "Analytics", icon: BarChart3, path: "/analytics" },
  { title: "AI Insights", icon: BrainCircuit, path: "/ai" },
  // { title: "Forecast", icon: TrendingUp, path: "/forecast" },
  // { title: "Reports", icon: FileSpreadsheet, path: "/reports" },
  // { title: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:static
        top-0 left-0
        z-50
        h-screen
        w-72
        bg-slate-900
        border-r border-slate-700
        transform transition-transform duration-300

        ${
          open ? "translate-x-0" : "-translate-x-full"
        }

        lg:translate-x-0
      `}
      >
        {/* Logo */}

        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700">

          <div className="flex items-center gap-3">

            <div className="bg-blue-600 p-2 rounded-xl">

              <Pill className="text-white"/>

            </div>

            <div>

              <h1 className="text-white font-bold text-xl">
                PharmaIQ
              </h1>

              <p className="text-slate-400 text-xs">
                Analytics Platform
              </p>

            </div>

          </div>

          <button
            className="lg:hidden text-white"
            onClick={() => setOpen(false)}
          >
            <X />
          </button>

        </div>

        {/* Menu */}

        <nav className="p-4">

          {menu.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.title}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-4 py-3 rounded-xl mb-2 transition-all
                  ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-slate-300 hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={20} />

                <span>{item.title}</span>

              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}