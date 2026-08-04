import { Search, Bell, UserCircle ,Menu} from "lucide-react";

export default function Header({setOpen}) {
  return (
    <header className="h-20 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-8">
   <button
        className="lg:hidden text-white"
        onClick={() => setOpen(true)}
      >
        <Menu size={28}/>
      </button>
      <div>
        <h2 className="text-3xl font-bold text-white">
          Dashboard
        </h2>

        
      </div>

      <div className="flex items-center gap-6">

        <Search className="text-slate-300" />

        <Bell className="text-slate-300" />

        <UserCircle size={36} className="text-blue-400" />

      </div>

    </header>
  );
}