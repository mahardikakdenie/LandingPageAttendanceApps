import { AlertCircle, Clock, MapPin, Grid, PlaySquare, FileText, CheckCircle2, Zap, BarChart2 } from "lucide-react";
import { cn } from "../../lib/utils";

export default function DashboardOverview() {
  return (
    <div className="max-w-[1200px] mx-auto">
      {/* Header Area */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-600/20 flex items-center justify-center text-white">
            <Grid className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Workspace Terminal</h1>
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">Employee Command Center</p>
          </div>
        </div>
        
        {/* Tabs mimicking the image */}
        <div className="flex bg-white rounded-full p-1 shadow-sm border border-slate-100 overflow-x-auto w-full xl:w-auto">
          <Tab active icon={<PlaySquare className="w-4 h-4" />}>ABSEN</Tab>
          <Tab icon={<FileText className="w-4 h-4" />}>TIMESHEET</Tab>
          <Tab icon={<CheckCircle2 className="w-4 h-4" />}>REQUESTS</Tab>
          <Tab icon={<Zap className="w-4 h-4" />}>ACTIONS</Tab>
          <Tab icon={<BarChart2 className="w-4 h-4" />}>ANALYTICS</Tab>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Main Action Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2rem] border border-slate-100 p-8 shadow-sm relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-slate-50 rounded-full blur-3xl opacity-50 mix-blend-multiply"></div>
            
            <div className="flex flex-col items-center mb-10 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-100 bg-white shadow-sm mb-6">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className="text-xs font-bold text-slate-600 tracking-wide">TUESDAY, 12 MAY 2026</span>
                <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">ACTIVE</span>
              </div>
              <div className="flex items-baseline justify-center">
                <span className="text-[5.5rem] font-black leading-none text-slate-900 tracking-tighter">23:07</span>
                <span className="text-3xl font-bold text-slate-300 ml-2">28</span>
              </div>
            </div>

            <div className="space-y-3 max-w-lg mx-auto mb-10 relative z-10">
              <div className="flex items-center gap-4 bg-slate-50/80 hover:bg-slate-50 border border-slate-100 p-4 rounded-2xl transition-colors">
                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-rose-500" />
                </div>
                <div className="font-semibold text-slate-700">Pejaten Timur</div>
              </div>
              <div className="flex items-center gap-4 bg-slate-50/80 hover:bg-slate-50 border border-slate-100 p-4 rounded-2xl transition-colors">
                <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-indigo-500" />
                </div>
                <div className="font-semibold text-slate-700">Standard Shift (07:00 - 23:00)</div>
              </div>
            </div>

            <div className="max-w-lg mx-auto bg-rose-50 border border-rose-100 rounded-3xl p-8 text-center relative z-10">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-100 shadow-sm">
                <AlertCircle className="w-6 h-6 text-rose-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2 tracking-tight">PROFIL BELUM LENGKAP</h3>
              <p className="text-sm font-medium text-rose-600 mb-6 leading-relaxed">
                Anda wajib mengupload foto profil sebelum dapat melakukan absensi mandiri.
              </p>
              <button className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-600/20">
                <AlertCircle className="w-4 h-4" />
                LENGKAPI PROFIL SEKARANG
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Today's Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-900">Today's Summary</h3>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded-md">
                ● NO RECORD
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  <PlaySquare className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">--:--</div>
                <div className="text-xs font-semibold text-slate-500">Clock In</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
                 <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm">
                  <PlaySquare className="w-4 h-4 text-slate-400 transform rotate-180" />
                </div>
                <div className="text-2xl font-bold text-slate-300 mb-1">--:--</div>
                <div className="text-xs font-semibold text-slate-400">Clock Out</div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <Clock className="w-4 h-4 text-slate-500" />
                </div>
                <span className="font-semibold text-slate-600 text-sm">Working Duration</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-200/50 px-2.5 py-1 rounded-md">
                NOT STARTED
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tab({ children, active, icon }: { children: React.ReactNode, active?: boolean, icon: React.ReactNode }) {
  return (
    <button 
      className={cn(
        "flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap",
        active 
          ? "bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100/50" 
          : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
      )}
    >
      <span className={cn(active ? "text-indigo-600" : "text-slate-400")}>{icon}</span>
      {children}
    </button>
  );
}
