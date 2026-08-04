export default function ChartCard({ title, children }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">
        {title}
      </h3>

      
      <div className="w-full overflow-auto">
        {children}
      </div>
    </div>
  );
}