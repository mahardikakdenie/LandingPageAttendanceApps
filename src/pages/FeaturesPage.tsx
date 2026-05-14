import { motion } from "framer-motion";
import { 
  Users, UserCircle, Briefcase, CalendarClock, 
  MapPin, ScanFace, Wallet, CheckCircle2, 
  Target, BarChart4, FileSignature, Box, 
  Fingerprint, Smartphone, CalendarDays, Shield, 
  Timer, Calculator, FileText, Settings, AreaChart, ArrowRight,
  ChevronRight, Activity
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

// --- Mock UI Components for Visuals ---

const CoreHRVisual = () => (
  <div className="bg-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden w-full">
     <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/20 blur-[80px] rounded-full z-0"></div>
     <div className="relative z-10 space-y-4">
        <div className="flex justify-between items-center bg-slate-800/80 border border-slate-700 p-4 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-indigo-500 p-0.5 overflow-hidden">
              <img src="https://ui-avatars.com/api/?name=Alex+M&background=6366f1&color=fff" alt="User" className="w-full h-full rounded-full" />
            </div>
            <div>
              <div className="text-white font-bold">Alex Morgan</div>
              <div className="text-indigo-300 text-xs">Engineering Lead &bull; ID: EMP-001</div>
            </div>
          </div>
          <div className="hidden sm:block text-emerald-400 text-xs bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full font-bold">Active</div>
        </div>
        <div className="bg-slate-800/80 border border-slate-700 p-5 rounded-2xl space-y-4 backdrop-blur-sm">
          <div className="flex justify-between items-center border-b border-slate-700 pb-3">
             <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Department Details</div>
             <ChevronRight className="w-4 h-4 text-slate-500" />
          </div>
          <div className="space-y-3">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400"><Briefcase className="w-4 h-4" /></div>
                  Product Engineering
                </div>
                <span className="text-xs text-slate-500">24 Members</span>
             </div>
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400"><MapPin className="w-4 h-4" /></div>
                  Jakarta HQ
                </div>
                <span className="text-xs text-slate-500">On-site</span>
             </div>
          </div>
        </div>
     </div>
  </div>
);

const AttendanceVisual = () => (
  <div className="relative mx-auto w-[280px] h-[550px] bg-slate-50 rounded-[3rem] border-[10px] border-slate-900 shadow-2xl overflow-hidden flex flex-col shrink-0">
     {/* Notch */}
     <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 rounded-b-2xl w-32 mx-auto z-20"></div>
     
     {/* App UI */}
     <div className="flex-1 flex flex-col pt-12 pb-6 px-5 relative z-10">
        {/* Header */}
        <div className="text-center space-y-1 mb-8">
           <div className="text-lg font-black text-slate-800">Live Attendance</div>
           <div className="text-xs text-slate-500 font-medium">Scan your face to Clock In</div>
        </div>

        {/* Face Scan Mock */}
        <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-52 h-52 rounded-full border-4 border-dashed border-emerald-200 p-2 relative mb-10">
              <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
              <div className="w-full h-full rounded-full overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300" alt="Face Scan" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-emerald-500/20"></div>
                 {/* Scan line */}
                 <div className="absolute top-1/2 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_15px_#34d399] animate-pulse"></div>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 shadow-lg whitespace-nowrap">
                 <CheckCircle2 className="w-4 h-4" /> MATCHED
              </div>
            </div>
            
            <div className="w-full bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col gap-3 mt-auto relative overflow-hidden">
               <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
               <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                 <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Clock In Time</div>
                 <div className="text-slate-800 font-black text-sm">08:14 AM</div>
               </div>
               <div className="flex justify-between items-center">
                 <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Location</div>
                 <div className="text-right">
                   <div className="text-slate-800 font-bold text-sm flex items-center gap-1.5 justify-end">
                     <MapPin className="w-3 h-3 text-emerald-500" /> HQ Office
                   </div>
                   <div className="text-emerald-500 font-medium text-[10px]">Within radius (12m)</div>
                 </div>
               </div>
            </div>
        </div>
     </div>
  </div>
);

const LeaveVisual = () => (
  <div className="bg-[#fffbeb] rounded-3xl p-6 md:p-8 shadow-xl border border-amber-200 relative overflow-hidden w-full">
     <div className="relative z-10 space-y-4">
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-amber-100">
           <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                    <CalendarDays className="w-5 h-5" />
                 </div>
                 <div>
                    <div className="font-bold text-slate-800">Cuti Tahunan</div>
                    <div className="text-xs text-slate-500">20 - 24 Dec 2026</div>
                 </div>
              </div>
              <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded">PENDING</span>
           </div>
           <p className="text-sm text-slate-600 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">"Liburan keluarga akhir tahun ke Bali."</p>
           <div className="flex gap-2">
              <button className="flex-1 bg-emerald-500 text-white text-sm font-bold py-2 rounded-xl flex items-center justify-center gap-1">
                 <CheckCircle2 className="w-4 h-4" /> Approve
              </button>
              <button className="flex-1 bg-slate-100 text-slate-600 text-sm font-bold py-2 rounded-xl">
                 Reject
              </button>
           </div>
        </div>
        {/* Balance */}
        <div className="flex gap-4">
           <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-amber-100 text-center">
              <div className="text-3xl font-black text-slate-800">12</div>
              <div className="text-xs text-slate-500 font-medium mt-1">Kuota Tahunan</div>
           </div>
           <div className="flex-1 bg-white p-4 rounded-2xl shadow-sm border border-amber-100 text-center">
              <div className="text-3xl font-black text-amber-500">4</div>
              <div className="text-xs text-slate-500 font-medium mt-1">Sisa Cuti</div>
           </div>
        </div>
     </div>
  </div>
);

const PayrollVisual = () => (
  <div className="bg-slate-900 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden w-full">
     <div className="absolute top-0 right-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-400 via-slate-900 to-slate-900 z-0"></div>
     <div className="relative z-10 w-full bg-slate-800/80 border border-slate-700 rounded-2xl p-6 shadow-sm backdrop-blur-sm">
        <div className="flex justify-between items-start border-b border-slate-700 pb-4 mb-4">
          <div>
            <div className="font-bold text-white text-lg">Payslip: Nov 2026</div>
            <div className="text-sm text-slate-400">Software Engineer</div>
          </div>
          <div className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs font-bold border border-cyan-500/20">
            GENERATED
          </div>
        </div>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Basic Salary</span>
            <span className="font-semibold text-slate-200">Rp 15.000.000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Overtime (12h)</span>
            <span className="font-semibold text-slate-200">Rp 1.200.000</span>
          </div>
          <div className="flex justify-between text-sm text-cyan-400">
            <span>PPh 21 (TER A)</span>
            <span className="font-bold">- Rp 450.000</span>
          </div>
           <div className="flex justify-between text-sm text-cyan-400">
            <span>BPJS Kesehatan</span>
            <span className="font-bold">- Rp 150.000</span>
          </div>
        </div>
        
        <div className="pt-4 border-t border-slate-700 border-dashed flex justify-between items-center">
          <span className="font-bold text-slate-400">Net Take Home Pay</span>
          <span className="text-2xl font-black text-white">Rp 15.600.000</span>
        </div>
     </div>
  </div>
);

const SecurityVisual = () => (
  <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden w-full">
     <div className="relative z-10 space-y-4">
        {/* Headers */}
        <div className="flex items-center gap-3 mb-6">
           <Shield className="w-8 h-8 text-rose-500" />
           <h4 className="text-xl font-bold text-slate-800">Access Control</h4>
        </div>
        
        {/* Roles List */}
        <div className="space-y-3">
           <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                <div className="font-bold text-slate-700">Super Admin</div>
             </div>
             <div className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">Full Access</div>
           </div>
           
           <div className="bg-white border text-blue-600 border-blue-200 p-4 rounded-xl flex items-center justify-between shadow-sm ring-2 ring-blue-500 ring-offset-2">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <div className="font-bold text-blue-800">HR Manager</div>
             </div>
             <div className="text-xs font-mono text-blue-500 bg-blue-50 px-2 py-1 rounded">Read/Write</div>
           </div>

           <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                <div className="font-bold text-slate-700">Employee</div>
             </div>
             <div className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">Self-Service Only</div>
           </div>
        </div>
     </div>
  </div>
);

const AnalyticsVisual = () => (
  <div className="bg-[#f5f3ff] border border-purple-200 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden w-full h-full flex flex-col justify-center">
     <div className="relative z-10">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-100 mb-4 flex items-end gap-2 h-32">
           {/* Fake Bar Chart */}
           <div className="w-full bg-purple-100 rounded-t-md h-[40%] relative hover:bg-purple-200 transition-colors"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-purple-600">82%</div></div>
           <div className="w-full bg-purple-200 rounded-t-md h-[60%] relative hover:bg-purple-300 transition-colors"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-purple-700">91%</div></div>
           <div className="w-full bg-purple-500 rounded-t-md h-[95%] relative shadow-[0_0_15px_rgba(168,85,247,0.4)]"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-purple-700">98%</div></div>
           <div className="w-full bg-purple-200 rounded-t-md h-[70%] relative hover:bg-purple-300 transition-colors"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-purple-700">88%</div></div>
           <div className="w-full bg-purple-100 rounded-t-md h-[50%] relative hover:bg-purple-200 transition-colors"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-purple-600">85%</div></div>
        </div>
        <div className="flex justify-between items-center px-2">
           <div className="text-xs font-bold text-slate-500">Attendance Rate Trend</div>
           <div className="text-xs bg-emerald-100 text-emerald-600 px-2 py-1 rounded font-bold">+5.2%</div>
        </div>
     </div>
  </div>
);

export default function FeaturesPage() {
  const { t } = useTranslation();
  
  const featureGroups = [
    {
      title: t('features.group1_title'),
      desc: t('features.group1_desc'),
      icon: <Users className="w-6 h-6 text-indigo-500" />,
      tag: t('features.group1_tag'),
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
      visual: <CoreHRVisual />,
      features: [
        { title: t('features.group1_f1_title'), desc: t('features.group1_f1_desc') },
        { title: t('features.group1_f2_title'), desc: t('features.group1_f2_desc') },
        { title: t('features.group1_f3_title'), desc: t('features.group1_f3_desc') },
      ]
    },
    {
      title: t('features.group2_title'),
      desc: t('features.group2_desc'),
      icon: <Timer className="w-6 h-6 text-emerald-500" />,
      tag: t('features.group2_tag'),
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
      visual: <AttendanceVisual />,
      features: [
        { title: t('features.group2_f1_title'), desc: t('features.group2_f1_desc') },
        { title: t('features.group2_f2_title'), desc: t('features.group2_f2_desc') },
        { title: t('features.group2_f3_title'), desc: t('features.group2_f3_desc') },
      ]
    },
    {
      title: t('features.group3_title'),
      desc: t('features.group3_desc'),
      icon: <CalendarClock className="w-6 h-6 text-amber-500" />,
      tag: t('features.group3_tag'),
      color: "text-amber-500",
      bgColor: "bg-amber-50",
      visual: <LeaveVisual />,
      features: [
        { title: t('features.group3_f1_title'), desc: t('features.group3_f1_desc') },
        { title: t('features.group3_f2_title'), desc: t('features.group3_f2_desc') },
        { title: t('features.group3_f3_title'), desc: t('features.group3_f3_desc') },
      ]
    },
    {
      title: t('features.group4_title'),
      desc: t('features.group4_desc'),
      icon: <Wallet className="w-6 h-6 text-cyan-500" />,
      tag: t('features.group4_tag'),
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      visual: <PayrollVisual />,
      features: [
        { title: t('features.group4_f1_title'), desc: t('features.group4_f1_desc') },
        { title: t('features.group4_f2_title'), desc: t('features.group4_f2_desc') },
        { title: t('features.group4_f3_title'), desc: t('features.group4_f3_desc') },
      ]
    },
    {
      title: t('features.group5_title'),
      desc: t('features.group5_desc'),
      icon: <Shield className="w-6 h-6 text-rose-500" />,
      tag: t('features.group5_tag'),
      color: "text-rose-500",
      bgColor: "bg-rose-50",
      visual: <SecurityVisual />,
      features: [
        { title: t('features.group5_f1_title'), desc: t('features.group5_f1_desc') },
        { title: t('features.group5_f2_title'), desc: t('features.group5_f2_desc') },
        { title: t('features.group5_f3_title'), desc: t('features.group5_f3_desc') },
      ]
    }
  ];

  return (
    <div className="pt-20 bg-slate-50 min-h-screen pb-20 font-sans">
      
      {/* Header Overview */}
      <div className="bg-white border-b border-slate-200 pt-16 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-[-10%] w-[50%] h-full bg-gradient-to-l from-slate-100 to-transparent z-0 transform -skew-x-12"></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-3/5 space-y-6">
             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold tracking-wide border border-blue-100">
               <Activity className="w-4 h-4" /> Feature Highlights
             </div>
             <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
               {t('features.title1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{t('features.title2')}</span>
             </h1>
             <p className="text-xl text-slate-600 max-w-2xl font-medium leading-relaxed">
               {t('features.subtitle')}
             </p>
          </div>
          <div className="w-full md:w-2/5 grid grid-cols-2 gap-4">
             <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl text-center shadow-sm">
                <div className="text-4xl font-black text-indigo-600 mb-2">10+</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Modul Inti</div>
             </div>
             <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl text-center shadow-sm transform translate-y-4">
                <div className="text-4xl font-black text-emerald-500 mb-2">100%</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Terintegrasi</div>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content: Alternating Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24 md:space-y-32">
        {featureGroups.map((group, idx) => {
          const isReversed = idx % 2 !== 0;
          
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-20`}
            >
               {/* Text Area */}
               <div className="w-full md:w-1/2 space-y-6">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border ${group.bgColor} ${group.color} border-current/20`}>
                     {group.tag}
                  </div>
                  <div className="flex items-center gap-4">
                     <div className={`p-3 rounded-2xl ${group.bgColor} shadow-sm shrink-0`}>
                        {group.icon}
                     </div>
                     <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">{group.title}</h2>
                  </div>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {group.desc}
                  </p>
                  
                  <div className="pt-6 space-y-5">
                    {group.features.map((feat, fidx) => (
                      <div key={fidx} className="flex gap-4">
                         <div className="mt-1 shrink-0">
                           <CheckCircle2 className={`w-6 h-6 ${group.color}`} />
                         </div>
                         <div>
                           <h3 className="font-bold text-slate-900 text-lg mb-1">{feat.title}</h3>
                           <p className="text-slate-600 leading-relaxed text-sm">{feat.desc}</p>
                         </div>
                      </div>
                    ))}
                  </div>
               </div>

               {/* Visual Area */}
               <div className="w-full md:w-1/2 flex justify-center">
                  {group.visual}
               </div>

            </motion.div>
          );
        })}
      </div>

      {/* Advanced Footer CTA */}
      <div className="max-w-6xl mx-auto mt-10 px-4 mb-10">
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent pointer-events-none"></div>
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                {t('features.footer_title')}
              </h2>
              <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed">
                {t('features.footer_subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                 <Link to="/pricing" className="px-8 py-4 rounded-xl bg-blue-500 text-white font-bold shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all flex items-center justify-center gap-2 text-lg">
                   {t('features.footer_btn')} <ArrowRight className="w-5 h-5" />
                 </Link>
                 <a href="https://wa.me/6281226601858" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2 text-lg">
                   {t('nav.contact')}
                 </a>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}