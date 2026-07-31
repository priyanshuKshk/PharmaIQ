export default function ChartCard({ title, children }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">
      <div className="mb-5">
        <h3 className="text-xl font-semibold text-white">
          {title}
        </h3>
      </div>

      <div className="h-80 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}