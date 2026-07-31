function KPI({ title, value }) {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 border hover:shadow-xl transition-all">
            <h3 className="text-gray-500 text-sm font-medium">
                {title}
            </h3>

            <h2 className="text-3xl font-bold text-gray-900 mt-3">
                {value}
            </h2>
        </div>
    );
}

export default KPI;