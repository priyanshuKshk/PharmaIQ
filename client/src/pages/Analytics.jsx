import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import ChartCard from "../components/dashboard/ChartCard";
import KPICard from "../components/dashboard/KPICard";
import RevenueChart from "../components/dashboard/RevenueChart";
import RegionChart from "../components/dashboard/RegionChart";
import MedicineChart from "../components/dashboard/MedicineChart";

import {
  DollarSign,
  Package,
  Pill,
  MapPinned,
  Search,
  RotateCcw,
  Download,
} from "lucide-react";

export default function Analytics() {
  const [open, setOpen] = useState(false);
const [data, setData] = useState(null);
const [filters, setFilters] = useState({
  region: "All",
  medicine: "All",
  search: "",
});
const regions = [
  "All",
  ...new Set((data?.region_sales || []).map(r => r.region))
];
const medicines = [
  "All",
  ...new Set((data?.medicine_sales || []).map(m => m.medicine))
];
const exportCSV = () => {
  if (!filteredMedicine.length) return;

  const headers = ["Medicine", "Revenue"];

  const rows = filteredMedicine.map((item) => [
    item.medicine,
    item.revenue,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "medicine_sales.csv");

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
useEffect(() => {
  api.get("/analytics")
    .then((res) => setData(res.data))
    .catch(console.error);
}, []);

const filteredMedicine = useMemo(() => {

  if (!data) return [];

  let temp = [...data.medicine_sales];

  if (filters.medicine !== "All") {
    temp = temp.filter(
      m => m.medicine === filters.medicine
    );
  }

  if (filters.search) {
    temp = temp.filter(m =>
      m.medicine
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    );
  }

  return temp;

}, [data, filters]);

// AFTER ALL HOOKS

if (!data) {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-950 text-white">
      Loading...
    </div>
  );
}

  return (
    <div className="flex bg-slate-950">

      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex-1">

        <Header
          title="Analytics"
          setOpen={setOpen}
        />

        <main className="p-8">

          <h1 className="text-4xl font-bold text-white">
            Analytics
          </h1>

          <p className="text-slate-400 mt-2">
            Interactive Pharmaceutical Sales Analytics
          </p>

          {/* FILTERS */}

          <div className="grid lg:grid-cols-4 gap-4 mt-8">

            <select
              className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
              value={filters.region}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  region: e.target.value,
                })
              }
            >
              {regions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>

            <select
              className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-white"
              value={filters.medicine}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  medicine: e.target.value,
                })
              }
            >
              {medicines.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>

            <div className="relative">

              <Search
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />

              <input
                placeholder="Search medicine..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-3 py-3 text-white"
                value={filters.search}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    search: e.target.value,
                  })
                }
              />

            </div>

            <div className="flex gap-3">

              <button
                onClick={() =>
                  setFilters({
                    region: "All",
                    medicine: "All",
                    search: "",
                  })
                }
                className="flex items-center gap-2 px-4 bg-slate-700 rounded-lg text-white"
              >
                <RotateCcw size={18} />
                Reset
              </button>

              <button
                onClick={exportCSV}
                className="flex items-center gap-2 px-4 bg-blue-600 rounded-lg text-white"
              >
                <Download size={18} />
                CSV
              </button>

            </div>

          </div>

          {/* KPI */}

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

            <KPICard
              title="Revenue"
              value={`₹${data.summary.total_revenue.toLocaleString()}`}
              icon={DollarSign}
              color="bg-blue-600"
              change="+12.4%"
            />

            <KPICard
              title="Units Sold"
              value={data.summary.total_units}
              icon={Package}
              color="bg-emerald-600"
              change="+8.2%"
            />

            <KPICard
              title="Top Medicine"
              value={data.summary.top_medicine}
              icon={Pill}
              color="bg-violet-600"
              change="+5.8%"
            />

            <KPICard
              title="Top Region"
              value={data.summary.top_region}
              icon={MapPinned}
              color="bg-orange-500"
              change="+9.4%"
            />

          </div>
                    {/* Charts */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

            <ChartCard title="Monthly Revenue Trend">
              <RevenueChart data={data.monthly_sales} />
            </ChartCard>

            <ChartCard title="Revenue by Region">
              <RegionChart
                data={
                  filters.region === "All"
                    ? data.region_sales
                    : data.region_sales.filter(
                        (r) => r.region === filters.region
                      )
                }
              />
            </ChartCard>

            <ChartCard title="Medicine Revenue Distribution">
              <MedicineChart data={filteredMedicine} />
            </ChartCard>

            {/* Top Medicines */}

            <ChartCard title="Top Medicines">

              <div className="overflow-auto">

                <table className="w-full text-left">

                  <thead>

                    <tr className="border-b border-slate-700 text-slate-400">

                      <th className="py-3">Medicine</th>

                      <th className="py-3 text-right">
                        Revenue
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteredMedicine
                      .sort((a, b) => b.revenue - a.revenue)
                      .map((item, index) => (

                        <tr
                          key={index}
                          className="border-b border-slate-800 hover:bg-slate-800 transition"
                        >

                          <td className="py-3 text-white">

                            {item.medicine}

                          </td>

                          <td className="py-3 text-right text-emerald-400 font-semibold">

                            ₹{item.revenue.toLocaleString()}

                          </td>

                        </tr>

                      ))}

                  </tbody>

                </table>

              </div>

            </ChartCard>

          </div>

          {/* Region Summary */}

          <div className="mt-8">

            <ChartCard title="Region Performance">

              <div className="overflow-auto">

                <table className="w-full">

                  <thead>

                    <tr className="border-b border-slate-700">

                      <th className="text-left py-3 text-slate-400">
                        Region
                      </th>

                      <th className="text-right py-3 text-slate-400">
                        Revenue
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {data.region_sales.map((row) => (

                      <tr
                        key={row.region}
                        className="border-b border-slate-800 hover:bg-slate-800"
                      >

                        <td className="py-4 text-white">

                          {row.region}

                        </td>

                        <td className="py-4 text-right text-blue-400 font-semibold">

                          ₹{row.revenue.toLocaleString()}

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </ChartCard>

          </div>

        </main>

      </div>

    </div>

  );
}