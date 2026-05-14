import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Users, Wallet, Clock, AlertCircle, ScanFace, Camera, Shield, Cloud, MapPin, Activity } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function LandingPage() {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/50 via-white to-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-6">
              <Cloud className="w-4 h-4" /> {t('hero.badge')}
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900">
              {t('hero.title1')}<br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                {t('hero.title2')}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://attendances.ensiklotari.id/"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-indigo-600/20 transition-all"
              >
                {t('nav.login')}
              </a>
              <Link
                to="/dashboard"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold px-8 py-3.5 rounded-full shadow-sm transition-all"
              >
                {t('hero.btn_demo')}
              </Link>
            </div>

            {/* Dashboard Mockup Visual */}
            <motion.div
               initial={{ opacity: 0, y: 40 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2, duration: 0.7 }}
               className="mt-16 w-full max-w-5xl mx-auto rounded-xl border border-slate-200/60 bg-white/50 backdrop-blur shadow-2xl shadow-indigo-900/10 overflow-hidden relative"
            >
              <div className="h-12 bg-white border-b border-slate-200 flex items-center px-4 gap-4">
                 <div className="flex gap-2">
                   <div className="w-3.5 h-3.5 rounded-full bg-rose-400"></div>
                   <div className="w-3.5 h-3.5 rounded-full bg-amber-400"></div>
                   <div className="w-3.5 h-3.5 rounded-full bg-emerald-400"></div>
                 </div>
                 <div className="flex-1 flex justify-center">
                   <div className="bg-slate-100 px-4 py-1.5 text-xs text-slate-500 rounded-md font-medium flex items-center gap-2 w-64 justify-center">
                     <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                     app.synergyhr.id
                   </div>
                 </div>
              </div>
              <div className="bg-slate-50 flex flex-col md:flex-row h-[500px]">
                {/* Sidebar mockup */}
                <div className="hidden md:flex flex-col w-56 shrink-0 bg-white border-r border-slate-200 p-4 gap-2">
                   <div className="flex items-center gap-2 mb-6 px-2">
                     <div className="w-8 h-8 rounded bg-gradient-to-tr from-cyan-500 to-[#1e3a8a] text-white flex items-center justify-center font-bold text-xs">S</div>
                     <div className="h-4 bg-slate-200 rounded w-20"></div>
                   </div>
                   <div className="h-9 bg-indigo-50 text-indigo-600 rounded-lg flex items-center px-3 mb-2 gap-3 border border-indigo-100">
                     <div className="w-4 h-4 bg-indigo-400 rounded-sm"></div>
                     <div className="h-2.5 bg-indigo-400 rounded w-16"></div>
                   </div>
                   {[...Array(6)].map((_, i) => (
                     <div key={i} className="h-9 hover:bg-slate-50 rounded-lg flex items-center px-3 gap-3">
                       <div className="w-4 h-4 bg-slate-300 rounded-sm"></div>
                       <div className="h-2.5 bg-slate-300 rounded" style={{ width: `${Math.floor(Math.random() * 40) + 30}%` }}></div>
                     </div>
                   ))}
                </div>
                {/* Main Content mockup */}
                <div className="flex-1 p-6 lg:p-8 overflow-hidden flex flex-col gap-6 relative">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-400/10 blur-[100px] rounded-full"></div>
                   
                   <div className="flex justify-between items-center z-10">
                     <div className="space-y-2">
                       <div className="bg-slate-200 rounded text-transparent text-sm w-32">Dashboard Overview</div>
                       <div className="h-6 w-48 bg-slate-800 rounded"></div>
                     </div>
                     <div className="flex gap-3">
                       <div className="h-10 w-10 bg-white border border-slate-200 shadow-sm rounded-full flex items-center justify-center text-slate-400"><Clock className="w-5 h-5"/></div>
                       <div className="h-10 w-10 bg-[#1e3a8a] shadow-sm shadow-[#1e3a8a]/30 rounded-full flex items-center justify-center border-[2px] border-white text-white font-bold text-xs ring-2 ring-[#1e3a8a]/20">A</div>
                     </div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 z-10">
                     <div className="bg-white border text-left border-slate-200 rounded-2xl p-5 shadow-sm">
                       <div className="text-slate-500 font-medium text-xs mb-3 flex items-center gap-2"><Users className="w-4 h-4 text-emerald-500"/> Total Karyawan</div>
                       <div className="text-3xl font-black text-slate-800">1,248</div>
                       <div className="text-xs text-emerald-500 font-semibold mt-2 flex items-center gap-1">+12% dari bulan lalu</div>
                     </div>
                     <div className="bg-white border text-left border-slate-200 rounded-2xl p-5 shadow-sm">
                       <div className="text-slate-500 font-medium text-xs mb-3 flex items-center gap-2"><ScanFace className="w-4 h-4 text-indigo-500"/> Kehadiran Hari Ini</div>
                       <div className="text-3xl font-black text-slate-800">92%</div>
                       <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden"><div className="bg-indigo-500 h-full w-[92%] rounded-full"></div></div>
                     </div>
                     <div className="bg-gradient-to-br from-[#1e3a8a] to-indigo-600 border border-indigo-700 rounded-2xl p-5 shadow-lg shadow-indigo-600/20 text-white text-left relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-4 opacity-20"><Wallet className="w-16 h-16"/></div>
                       <div className="text-indigo-100 font-medium text-xs mb-3 relative z-10">Estimasi Payroll Bulan Ini</div>
                       <div className="text-3xl font-black relative z-10">Rp 1.14B</div>
                       <div className="text-xs text-indigo-200 font-medium mt-2 relative z-10">Berdasarkan data TER terbaru</div>
                     </div>
                   </div>
                   <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 flex-1 z-10 text-left">
                     <div className="font-bold text-slate-800 mb-6">Aktivitas Kehadiran Live</div>
                     <div className="space-y-4">
                       {[...Array(4)].map((_, i) => (
                         <div key={i} className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0"></div>
                           <div className="flex-1">
                             <div className="h-3 w-1/3 bg-slate-200 rounded mb-2"></div>
                             <div className="h-2 w-1/4 bg-slate-100 rounded"></div>
                           </div>
                           <div className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-md uppercase tracking-wider">Clocked In</div>
                         </div>
                       ))}
                     </div>
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Transformasi & Dampak Bisnis (Replacing Feature Listing) */}
      <section id="why-choose-us" className="py-24 bg-white relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 text-sm font-bold tracking-wide border border-rose-100 mb-6">
              <Activity className="w-4 h-4" /> {t('landing.impact_badge')}
            </div>
            <h2 
              className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-slate-900 leading-tight"
              dangerouslySetInnerHTML={{ __html: t('landing.impact_title') }}
            />
            <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
               {t('landing.impact_subtitle')}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
             {/* Pain 1 */}
             <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col relative overflow-hidden group hover:shadow-xl transition-all">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:scale-110 transition-transform"><Clock className="w-32 h-32 text-slate-900" /></div>
                
                <div className="text-rose-500 font-bold flex items-center gap-2 mb-3 text-sm">
                  <AlertCircle className="w-4 h-4" /> {t('landing.pain_label')}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{t('landing.pain1_title')}</h3>
                <p className="text-slate-600 mb-8 flex-1 leading-relaxed">
                   {t('landing.pain1_desc')}
                </p>

                <div className="bg-white border text-left border-indigo-100 rounded-2xl p-5 shadow-sm mt-auto relative overflow-hidden">
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>
                   <div className="text-indigo-600 font-bold flex items-center gap-2 mb-2 text-sm uppercase tracking-wider">
                     <CheckCircle2 className="w-4 h-4" /> {t('landing.solution_label')}
                   </div>
                   <div className="font-bold text-slate-900 text-lg mb-1">{t('landing.sol1_title')}</div>
                   <div className="text-slate-500 text-sm leading-relaxed">{t('landing.sol1_desc')}</div>
                </div>
             </div>

             {/* Pain 2 */}
             <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col relative overflow-hidden group hover:shadow-xl transition-all lg:-translate-y-4">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:scale-110 transition-transform"><Shield className="w-32 h-32 text-slate-900" /></div>
                
                <div className="text-rose-500 font-bold flex items-center gap-2 mb-3 text-sm">
                  <AlertCircle className="w-4 h-4" /> {t('landing.pain_label')}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{t('landing.pain2_title')}</h3>
                <p className="text-slate-600 mb-8 flex-1 leading-relaxed">
                   {t('landing.pain2_desc')}
                </p>

                <div className="bg-white border text-left border-emerald-100 rounded-2xl p-5 shadow-sm mt-auto relative overflow-hidden">
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
                   <div className="text-emerald-600 font-bold flex items-center gap-2 mb-2 text-sm uppercase tracking-wider">
                     <CheckCircle2 className="w-4 h-4" /> {t('landing.solution_label')}
                   </div>
                   <div className="font-bold text-slate-900 text-lg mb-1">{t('landing.sol2_title')}</div>
                   <div className="text-slate-500 text-sm leading-relaxed">{t('landing.sol2_desc')}</div>
                </div>
             </div>

             {/* Pain 3 */}
             <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col relative overflow-hidden group hover:shadow-xl transition-all">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:scale-110 transition-transform"><Wallet className="w-32 h-32 text-slate-900" /></div>
                
                <div className="text-rose-500 font-bold flex items-center gap-2 mb-3 text-sm">
                  <AlertCircle className="w-4 h-4" /> {t('landing.pain_label')}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{t('landing.pain3_title')}</h3>
                <p className="text-slate-600 mb-8 flex-1 leading-relaxed">
                   {t('landing.pain3_desc')}
                </p>

                <div className="bg-white border text-left border-cyan-100 rounded-2xl p-5 shadow-sm mt-auto relative overflow-hidden">
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500"></div>
                   <div className="text-cyan-600 font-bold flex items-center gap-2 mb-2 text-sm uppercase tracking-wider">
                     <CheckCircle2 className="w-4 h-4" /> {t('landing.solution_label')}
                   </div>
                   <div className="font-bold text-slate-900 text-lg mb-1">{t('landing.sol3_title')}</div>
                   <div className="text-slate-500 text-sm leading-relaxed">{t('landing.sol3_desc')}</div>
                </div>
             </div>
          </div>
          
          {/* Statistics / Impact */}
          <div className="mt-24 pt-16 border-t border-slate-200">
             <div className="text-center mb-16">
               <h3 className="text-3xl font-black text-slate-900 mb-4">{t('landing.stat_title')}</h3>
               <p className="text-slate-600 text-lg">{t('landing.stat_subtitle')}</p>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-slate-100">
               <div className="text-center px-4">
                  <div className="text-5xl lg:text-6xl font-black text-indigo-600 mb-4 hover:scale-110 transition-transform cursor-default">{t('landing.stat1_val')}</div>
                  <div className="text-slate-800 font-bold mb-2">{t('landing.stat1_title')}</div>
                  <div className="text-slate-500 text-sm">{t('landing.stat1_desc')}</div>
               </div>
               <div className="text-center px-4">
                  <div className="text-5xl lg:text-6xl font-black text-emerald-500 mb-4 hover:scale-110 transition-transform cursor-default">{t('landing.stat2_val')}</div>
                  <div className="text-slate-800 font-bold mb-2">{t('landing.stat2_title')}</div>
                  <div className="text-slate-500 text-sm">{t('landing.stat2_desc')}</div>
               </div>
               <div className="text-center px-4">
                  <div className="text-5xl lg:text-6xl font-black text-cyan-500 mb-4 hover:scale-110 transition-transform cursor-default">{t('landing.stat3_val')}</div>
                  <div className="text-slate-800 font-bold mb-2">{t('landing.stat3_title')}</div>
                  <div className="text-slate-500 text-sm">{t('landing.stat3_desc')}</div>
               </div>
               <div className="text-center px-4">
                  <div className="text-5xl lg:text-6xl font-black text-purple-500 mb-4 hover:scale-110 transition-transform cursor-default">{t('landing.stat4_val')}</div>
                  <div className="text-slate-800 font-bold mb-2">{t('landing.stat4_title')}</div>
                  <div className="text-slate-500 text-sm">{t('landing.stat4_desc')}</div>
               </div>
             </div>
          </div>
        </div>
      </section>

            {/* Mid-Page Call To Action */}
            <section className="py-24 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-br from-[#1e3a8a] to-[#0f172a] rounded-[2.5rem] p-10 md:p-16 text-center text-white shadow-[0_20px_50px_rgba(30,58,138,0.3)] relative overflow-hidden">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                   <div className="absolute top-[-50%] left-[-10%] w-[80%] h-[150%] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none"></div>
                   
                   <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                     <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
                       Siap Membawa HR Anda Ke <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Tingkat Selanjutnya?</span>
                     </h2>
                     <p className="text-blue-100 text-lg md:text-xl font-medium mb-8 opacity-90 mx-auto leading-relaxed">
                       Jangan biarkan proses HR manual menghambat pertumbuhan bisnis Anda. Gabung dengan sistem enterprise yang cerdas, aman, dan dirancang untuk skalabilitas global.
                     </p>
                     <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/pricing" className="px-8 py-4 rounded-xl bg-white text-[#1e3a8a] font-bold shadow-xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-lg">
                          Mulai Sekarang <ArrowRight className="w-5 h-5" />
                        </Link>
                        <a href="https://wa.me/6281226601858" target="_blank" rel="noreferrer" className="px-8 py-4 rounded-xl border-2 border-blue-400/30 text-white font-bold hover:bg-blue-800/40 transition-colors flex items-center justify-center gap-2 text-lg">
                          Tanya Tim Ahli
                        </a>
                     </div>
                   </div>
                </div>
              </div>
            </section>

      <section id="tenant-config" className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-4">
              <Cloud className="w-4 h-4" /> {t('landing.tenant_badge')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">{t('landing.tenant_title')}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">{t('landing.tenant_desc')}</p>
          </div>

          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <h3 
                  className="text-2xl md:text-3xl font-bold text-white mb-6"
                  dangerouslySetInnerHTML={{ __html: t('landing.tenant_h3') }}
                />
                <p className="text-slate-300 text-base mb-8">
                  {t('landing.tenant_p')}
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('landing.tenant_check1')}
                  </div>
                  <div className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('landing.tenant_check2')}
                  </div>
                  <div className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('landing.tenant_check3')}
                  </div>
                </div>
              </div>
              <div className="bg-slate-800 p-8 md:p-12 border-l border-slate-700/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-slate-700/[0.04] bg-[bottom_1px_center]"></div>
                <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
                  <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold text-xs border border-indigo-500/30">
                        PF
                      </div>
                      <span className="text-sm font-semibold text-white">{t('landing.tenant_card_title')}</span>
                    </div>
                    <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded">{t('landing.tenant_card_status')}</span>
                  </div>
                  <div className="p-5 space-y-4">
                    <div>
                      <span className="text-xs text-slate-400 block mb-1">{t('landing.tenant_card_plan')}</span>
                      <select className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg px-3 py-2 outline-none">
                        <option>{t('landing.tenant_card_plan1')}</option>
                        <option>{t('landing.tenant_card_plan2')}</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-slate-200 font-medium block">{t('landing.tenant_card_f1')}</span>
                        <span className="text-xs text-slate-500 block">{t('landing.tenant_card_f1d')}</span>
                      </div>
                      <div className="w-10 h-5 bg-indigo-500 rounded-full relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
                      </div>
                    </div>
                     <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-slate-200 font-medium block">{t('landing.tenant_card_f2')}</span>
                        <span className="text-xs text-slate-500 block">{t('landing.tenant_card_f2d')}</span>
                      </div>
                      <div className="w-10 h-5 bg-indigo-500 rounded-full relative cursor-pointer">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
                      </div>
                    </div>
                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-lg transition-colors mt-2">
                      {t('landing.tenant_card_btn')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kalkulator TER & Kelola Karyawan Promo */}
      <section id="calculator" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-medium mb-6 w-fit border border-indigo-500/20">
                  {t('landing.calc_badge')}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {t('landing.calc_title')}
                </h2>
                <p className="text-slate-300 text-lg mb-8">
                  {t('landing.calc_desc')}
                </p>
                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('landing.calc_check1')}
                  </div>
                  <div className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('landing.calc_check2')}
                  </div>
                  <div className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('landing.calc_check3')}
                  </div>
                </div>
                <Link
                  to="/dashboard/payroll"
                  className="inline-flex justify-center items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors w-fit shadow-md shadow-indigo-500/20"
                >
                  {t('landing.calc_btn')} <ArrowRight className="w-4 h-4"/>
                </Link>
              </div>
              <div className="bg-slate-800 p-8 md:p-12 border-l border-slate-700/50 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-grid-slate-700/[0.04] bg-[bottom_1px_center]"></div>
                 <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-sm shadow-2xl">
                    <h4 className="text-white font-semibold mb-4 border-b border-slate-700 pb-2">{t('landing.calc_sim_title')}</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">{t('landing.base_salary')}</span>
                        <span className="text-slate-200">Rp 15.000.000</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">{t('landing.calc_sim_ptkp')}</span>
                        <span className="bg-slate-800 text-slate-200 px-2 rounded">K/1 (TER B)</span>
                      </div>
                      <div className="flex justify-between text-sm text-rose-400">
                        <span>{t('landing.calc_sim_tax')}</span>
                        <span>- Rp 900.000</span>
                      </div>
                      <div className="pt-3 border-t border-slate-700 flex justify-between font-bold">
                        <span className="text-slate-300">{t('landing.calc_sim_net')}</span>
                        <span className="text-emerald-400">Rp 14.100.000</span>
                      </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Face Recognition Section */}
      <section id="face-recognition" className="py-24 bg-slate-50 border-t border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-4">
              <ScanFace className="w-4 h-4" /> {t('landing.face_badge')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">{t('landing.face_title')}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">{t('landing.face_desc')}</p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16 mb-16">
            {/* Visual illustration of Face Recognition */}
            <div className="w-full lg:w-1/2 relative flex justify-center">
              {/* Outer Glow & Background */}
              <div className="absolute inset-0 bg-indigo-500/5 blur-3xl rounded-full"></div>
              
              <div className="relative w-80 h-auto bg-white rounded-[2.5rem] border-[8px] border-slate-900 shadow-2xl overflow-hidden p-6">
                <div className="w-20 h-6 bg-slate-900 absolute top-0 left-1/2 -translate-x-1/2 rounded-b-xl z-20"></div>
                
                {/* Header */}
                <div className="text-center mb-6 mt-4">
                  <h3 className="font-bold text-slate-900 text-lg">{t('landing.face_card_title')}</h3>
                  <p className="text-xs text-slate-500">{t('landing.face_card_desc')}</p>
                </div>

                {/* Camera Viewport */}
                <div className="relative w-full aspect-square bg-slate-100 rounded-full mx-auto mb-6 overflow-hidden flex items-center justify-center border-4 border-indigo-100 shadow-inner">
                  {/* Cartoon Face Illustration */}
                  <div className="w-3/4 h-3/4 relative z-10">
                    <svg viewBox="0 0 100 100" className="w-full h-full text-slate-300 drop-shadow-md">
                      {/* Head */}
                      <circle cx="50" cy="45" r="30" fill="currentColor" opacity="0.3"/>
                      {/* Hair */}
                      <path d="M 20 45 Q 50 15 80 45 Q 80 20 50 15 Q 20 20 20 45" fill="currentColor" />
                      {/* Eyes */}
                      <circle cx="38" cy="42" r="3" fill="#1e293b" />
                      <circle cx="62" cy="42" r="3" fill="#1e293b" />
                      {/* Smile */}
                      <path d="M 40 55 Q 50 65 60 55" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
                      {/* Body */}
                      <path d="M 20 100 Q 20 70 50 70 Q 80 70 80 100" fill="currentColor" opacity="0.2"/>
                    </svg>
                  </div>

                  {/* Scanning Animation */}
                  <motion.div 
                    initial={{ top: '-10%' }}
                    animate={{ top: '110%' }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 right-0 h-1 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)] z-20"
                  />
                  
                  {/* Overlay Guides */}
                  <div className="absolute inset-0 border-[12px] border-black/10 rounded-full z-10 pointer-events-none"></div>
                  
                  {/* Verified Badge */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="absolute bottom-4 right-4 bg-emerald-500 text-white p-2 rounded-full shadow-lg z-30"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </motion.div>
                </div>

                {/* Status Card */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-sm mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-slate-500">{t('landing.face_card_status')}</span>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-md">{t('landing.face_card_match_pct')}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 mb-3">
                    <div className="bg-emerald-500 h-2 rounded-full w-full"></div>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center uppercase tracking-wider font-semibold">{t('landing.face_card_identified')}</p>
                </div>

                {/* Location Guard */}
                <div className="bg-slate-800 text-slate-300 rounded-xl p-3 flex items-start gap-3">
                  <div className="mt-0.5"><MapPin className="w-4 h-4 text-emerald-400" /></div>
                  <div className="text-xs">
                    <p className="font-semibold text-white mb-0.5">{t('landing.face_card_geo_valid')}</p>
                    <p className="text-slate-400 leading-tight" dangerouslySetInnerHTML={{ __html: t('landing.face_card_geo_desc') }}></p>
                  </div>
                </div>
              </div>
            </div>

            {/* Selling points */}
            <div className="w-full lg:w-1/2 space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{t('landing.face_why_title')}</h3>
              <p className="text-slate-600 mb-8">
                {t('landing.face_why_desc')}
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{t('landing.face_why1_title')}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t('landing.face_why1_desc')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{t('landing.face_why2_title')}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t('landing.face_why2_desc')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{t('landing.face_why3_title')}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t('landing.face_why3_desc')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('landing.face_grid1_title')}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{t('landing.face_grid1_desc')}</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ScanFace className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('landing.face_grid2_title')}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{t('landing.face_grid2_desc')}</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{t('landing.face_grid3_title')}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{t('landing.face_grid3_desc')}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
      </div>
    </div>
  );
}
