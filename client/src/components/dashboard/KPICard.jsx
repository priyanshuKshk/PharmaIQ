import { ArrowUpRight } from "lucide-react";

export default function KPICard({
  title,
  value,
  icon: Icon,
  color,
  change,
}) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">

      <div className="flex justify-between items-start">

        <div>
          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-white mt-4">
            {value}
          </h2>
        </div>

        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}
        >
          <Icon className="text-white" size={24} />
        </div>

      </div>

      <div className="flex items-center gap-2 mt-6">

        <ArrowUpRight
          size={18}
          className="text-emerald-400"
        />

        <span className="text-emerald-400 font-semibold">
          {change}
        </span>

        <span className="text-slate-500 text-sm">
          vs last month
        </span>

      </div>

    </div>
  );
}