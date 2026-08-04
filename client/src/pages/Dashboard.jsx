import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import KPICard from "../components/dashboard/KPICard";
import {
  DollarSign,
  Package,
  Pill,
  MapPinned,
} from "lucide-react";
import api from "../services/api";
import ChartCard from "../components/dashboard/ChartCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import RegionChart from "../components/dashboard/RegionChart";
import MedicineChart from "../components/dashboard/MedicineChart";
import { useEffect, useState } from "react";
import AIInsights from "../components/dashboard/AIInsights";
export default function Dashboard() {
    const [data, setData] = useState(null);
    const [open, setOpen] = useState(false);
    useEffect(() => {
  api.get("/analytics")
    .then((res) => setData(res.data))
    .catch(console.error);
}, []);
if (!data) {
  return (
    <div className="flex items-center justify-center h-screen bg-slate-950 text-white">
      Loading...
    </div>
  );
}
  return (
    <div className="flex bg-slate-950">

    <Sidebar
    open={open}
    setOpen={setOpen}
/>

<div className="flex-1 lg:ml-0">

    <Header
        setOpen={setOpen}
    />

        <main className="p-8 bg-slate-950 min-h-screen">

    <h1 className="text-4xl font-bold text-white">
        PharmaIQ Dashboard
    </h1>

    <p className="text-slate-400 mt-2">
        Enterprise Pharmaceutical Analytics Platform
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

<KPICard
    title="Total Revenue"
    value={`₹${data.summary.total_revenue.toLocaleString()}`}
    change={`${data.summary.revenue_growth}%`}
    icon={DollarSign}
    color="bg-blue-600"
/>

<KPICard
    title="Units Sold"
    value={data.summary.total_units}
    icon={Package}
    color="bg-emerald-600"
    change="+8.7%"
/>

<KPICard
    title="Top Medicine"
    value={data.summary.top_medicine}
    icon={Pill}
    color="bg-violet-600"
    change="+15%"
/>

<KPICard
    title="Top Region"
    value={data.summary.top_region}
    icon={MapPinned}
    color="bg-orange-500"
    change="+9%"
/>
        </div>

<div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">

<ChartCard title="Revenue Trend">
  <RevenueChart data={data.monthly_sales} />
</ChartCard>

<ChartCard title="Region Performance">
  <RegionChart data={data.region_sales} />
</ChartCard>

<ChartCard title="Medicine Distribution">
  <MedicineChart data={data.medicine_sales} />
</ChartCard>

<ChartCard title="🤖 AI Insights">
    <AIInsights />
</ChartCard>

    </div>

</main>

      </div>

    </div>
  );
}