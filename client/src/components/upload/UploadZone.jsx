import { UploadCloud } from "lucide-react";

export default function UploadZone({ file, setFile }) {
  return (
    <label
      className="border-2 border-dashed border-slate-600 rounded-xl
      h-80 flex flex-col justify-center items-center
      cursor-pointer hover:border-blue-500 transition"
    >
      <UploadCloud size={70} className="text-blue-500" />

      <h2 className="mt-5 text-xl font-semibold text-white">
        Drag & Drop CSV File
      </h2>

      <p className="text-slate-400 mt-2">
        or click to browse
      </p>

      {file && (
        <p className="mt-6 text-green-400 font-medium">
          {file.name}
        </p>
      )}

      <input
        type="file"
        accept=".csv"
        hidden
        onChange={(e) => setFile(e.target.files[0])}
      />
    </label>
  );
}