import { Search, Globe, Bell, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 flex-shrink-0">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button className="md:hidden text-slate-500 hover:text-slate-700">
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumb / Title */}
        <div className="hidden sm:flex items-center gap-2 text-sm">
          <span className="text-slate-400 font-medium">Dashboard</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-semibold">Overview</span>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex relative ml-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-64 pl-10 pr-3 py-1.5 border border-slate-200 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors"
            placeholder="Search anything..."
          />
          <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
             <kbd className="hidden sm:inline-block border border-slate-200 rounded px-1.5 text-[10px] font-sans font-medium text-slate-400">⌘K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Company Selector (Fake) */}
        <div className="hidden lg:flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100/50 cursor-pointer border border-indigo-100 rounded-full px-3 py-1.5 transition-colors">
          <div className="w-4 h-4 bg-indigo-600 rounded flex items-center justify-center text-[8px] text-white font-bold">PF</div>
          <span className="text-sm font-semibold text-indigo-900">PT Friendship Logistics</span>
          <span className="bg-white border border-indigo-100 text-[9px] font-bold text-slate-600 px-1.5 py-0.5 rounded shadow-sm">STARTER</span>
        </div>

        <div className="flex items-center gap-3">
          <button className="text-slate-400 hover:text-slate-600 transition-colors">
            <Globe className="w-5 h-5" />
          </button>
          <button className="text-slate-400 hover:text-slate-600 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full ring-2 ring-white bg-red-400"></span>
          </button>
        </div>

        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="hidden sm:block text-right">
            <div className="text-sm font-bold text-slate-900 leading-tight">Admin PT Friendship</div>
            <div className="text-[10px] font-bold tracking-wider text-slate-400">ADMIN</div>
          </div>
          <div className="h-9 w-9 rounded-full bg-rose-600 text-white font-bold flex items-center justify-center shadow-inner relative">
            AP
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
