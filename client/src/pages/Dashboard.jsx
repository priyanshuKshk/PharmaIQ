import { useEffect, useState } from "react";

import api from "../services/api";

import KPI from "../components/KPI";

function Dashboard() {

    const [data, setData] = useState(null);

    useEffect(() => {

        api.get("/analytics")
            .then(res => setData(res.data))
            .catch(console.error);

    }, []);

    if (!data) {

        return <h2 className="p-10">Loading...</h2>;

    }

    return (
    <div className="min-h-screen bg-gray-100 p-8">

        <h1 className="text-4xl font-bold mb-8 text-center">
            PharmaIQ Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPI title="Revenue" value={`₹${data.summary.total_revenue.toLocaleString()}`} />
            <KPI title="Units Sold" value={data.summary.total_units.toLocaleString()} />
            <KPI title="Top Medicine" value={data.summary.top_medicine} />
            <KPI title="Top Region" value={data.summary.top_region} />
        </div>

    </div>
)

}

export default Dashboard;