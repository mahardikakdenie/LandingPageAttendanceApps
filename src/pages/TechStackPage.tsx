import { motion } from "framer-motion";
import { 
  Rocket, Layers, Activity, Wallet, ShieldCheck, 
  MapPin, Camera, Server, Fingerprint, Lock, 
  Terminal, Network, Code2, CheckCircle2,
  Database, UserCircle, Users, BarChart, 
  Zap, ChevronRight, Check, Shield, Box,
  Clock, Settings, LayoutDashboard
} from "lucide-react";

export default function TechStackPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header / Hero component */}
        <div className="text-center max-w-4xl mx-auto mb-20 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            Enterprise Edition 2026
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Attendance Management <br/><span className="text-[#1e3a8a]">System</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium"
          >
            A cutting-edge, high-performance Attendance and People Analytics platform built with Next.js 15+ and an enterprise Go API Engine. Engineered for sub-millisecond response times, tenant-level data isolation, and robust biometric verification.
          </motion.p>
        </div>

        {/* 1. The Go Backend Engine (NEW SECTION) */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-600/20 text-white">
              <Server className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">High-Performance Go API</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
             {/* Request Lifecycle Vertical */}
             <div className="lg:col-span-1 bg-slate-900 rounded-3xl p-8 text-white relative flex flex-col">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] z-0 pointer-events-none">
                  <Server className="w-48 h-48"/>
                </div>
                <h3 className="font-bold text-xl mb-8 relative z-10">Request Lifecycle</h3>
                
                <div className="space-y-0 relative z-10 flex-1">
                  {[
                    { title: 'Client Request', desc: 'Secure payload & signature', icon: UserCircle, color: 'text-blue-400', bg: 'bg-blue-500/20' },
                    { title: 'Gin Router', desc: 'High-speed HTTP multiplexer', icon: Network, color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
                    { title: 'Redis Rate Limiter', desc: 'DDoS & spam prevention', icon: Zap, color: 'text-rose-400', bg: 'bg-rose-500/20' },
                    { title: 'SecureAuth Middleware', desc: 'JWT & Anti-Replay validation', icon: Shield, color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
                    { title: 'Business Service', desc: 'Core logic & orchestration', icon: Box, color: 'text-indigo-400', bg: 'bg-indigo-500/20' },
                    { title: 'Data Layer', desc: 'PostgreSQL & Cache sync', icon: Database, color: 'text-violet-400', bg: 'bg-violet-500/20' },
                  ].map((step, i, arr) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${step.bg} ${step.color} shadow-sm transition-transform group-hover:scale-110`}>
                          <step.icon className="w-5 h-5" />
                        </div>
                        {i !== arr.length - 1 && <div className="w-0.5 h-10 bg-slate-700/50 my-1"></div>}
                      </div>
                      <div className="pt-2 pb-6">
                        <h4 className="font-bold text-white text-sm">{step.title}</h4>
                        <p className="text-slate-400 text-xs">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             <div className="lg:col-span-2 flex flex-col gap-6">
                {/* Security Matrix */}
                <div className="bg-gradient-to-br from-slate-900 to-[#1e3a8a] rounded-3xl p-8 text-white relative shadow-xl overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full"></div>
                  <h3 className="font-bold text-2xl mb-4 relative z-10 flex items-center gap-2 text-white">
                    <Lock className="w-6 h-6 text-cyan-400"/> Enterprise Security Matrix
                  </h3>
                  <p className="text-blue-100 text-sm mb-6 relative z-10">Advanced cryptographic verification to prevent tampering and replay attacks. Enforced on all production API routes.</p>
                  
                  <div className="grid md:grid-cols-2 gap-6 relative z-10">
                    <div className="bg-[#0B1120] p-5 rounded-2xl border border-slate-700 font-mono text-sm shadow-inner">
                      <div className="flex justify-between border-b border-slate-800 pb-2 mb-2"><span className="text-cyan-400 font-bold">X-Timestamp</span><span className="text-slate-400">Unix ms</span></div>
                      <div className="flex justify-between border-b border-slate-800 pb-2 mb-2"><span className="text-cyan-400 font-bold">X-Request-ID</span><span className="text-slate-400">Unique ID</span></div>
                      <div className="flex justify-between border-b border-slate-800 pb-2 mb-2"><span className="text-cyan-400 font-bold">X-Internal-Secret</span><span className="text-slate-500 bg-slate-800/50 px-2 rounded">*********</span></div>
                      <div className="flex justify-between pt-1"><span className="text-cyan-400 font-bold">X-Signature</span><span className="text-emerald-400 break-all w-24 truncate">HMAC-SHA256</span></div>
                    </div>
                    <div className="flex flex-col justify-center space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg"><CheckCircle2 className="w-4 h-4"/></div>
                        <div>
                          <div className="font-bold text-sm text-white">HTTP-Only Sessions</div>
                          <div className="text-xs text-blue-200 mt-1">Cross-Site Scripting (XSS) immunity via secure cookies.</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-rose-500/20 text-rose-400 rounded-lg"><Zap className="w-4 h-4"/></div>
                        <div>
                          <div className="font-bold text-sm text-white">Redis Rate Limiter</div>
                          <div className="text-xs text-blue-200 mt-1">Stops DDoS attacks before they reach business logic.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Core Ecosystem */}
                <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex-1 flex flex-col justify-center">
                  <h3 className="font-bold text-slate-900 text-xl mb-2">Multi-Tenant Ecosystem Modules</h3>
                  <p className="text-slate-500 text-sm mb-6">Tenant-level data isolation utilizing GORM contexts with Superadmin overrides.</p>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { title: "Attendance Engine", icon: MapPin },
                      { title: "Payroll & Finance", icon: Wallet },
                      { title: "Timesheets", icon: Clock },
                      { title: "Organization Tree", icon: Users },
                      { title: "Leave & Overtime", icon: Activity },
                      { title: "Performance Goals", icon: BarChart },
                      { title: "Subscriptions", icon: Layers },
                      { title: "Platform Admin", icon: Settings },
                    ].map((item, i) => (
                      <div key={i} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col items-center justify-center text-center hover:bg-slate-900 hover:text-white hover:shadow-lg hover:-translate-y-1 transition-all group">
                        <item.icon className="w-6 h-6 text-slate-700 group-hover:text-cyan-400 mb-2"/>
                        <span className="font-bold text-slate-800 group-hover:text-white text-xs">{item.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* 2. Recent Major Updates */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 text-white">
              <Rocket className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Frontend UI/UX Enhancements</h2>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><Layers className="w-32 h-32"/></div>
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 z-10 relative">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 z-10 relative">Next-Gen Floating Interfaces</h3>
              <ul className="space-y-3 z-10 relative">
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0"/> <span><strong className="text-slate-800">Floating App Shell:</strong> Abandoned traditional rigid layouts for a sleek, containerized "floating" workspace with rounded corners and multi-layered soft shadows.</span></li>
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0"/> <span><strong className="text-slate-800">Glassmorphism:</strong> Real-time backdrop-blur headers and sidebar elements for a premium feel.</span></li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><Activity className="w-32 h-32"/></div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 z-10 relative">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 z-10 relative">Advanced People Analytics</h3>
               <ul className="space-y-3 z-10 relative">
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0"/> <span><strong className="text-slate-800">Role-Specific Dashboards:</strong> Custom suites for Admin, HR, and Finance.</span></li>
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0"/> <span><strong className="text-slate-800">Interactive Heatmaps:</strong> Visualizing workforce peak arrival times using charts.</span></li>
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0"/> <span><strong className="text-slate-800">Performance Matrix:</strong> Punctuality & behavioral tracking.</span></li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity"><Wallet className="w-32 h-32"/></div>
              <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6 z-10 relative">
                <Wallet className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 z-10 relative">Payroll & Compliance</h3>
               <ul className="space-y-3 z-10 relative">
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0"/> <span><strong className="text-slate-800">Modern Payslip Engine:</strong> Redesigned "Digital Receipt" visual style modal.</span></li>
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0"/> <span><strong className="text-slate-800">Native PDF Export:</strong> High-fidelity, selectable PDF generation using browser print CSS.</span></li>
                <li className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0"/> <span><strong className="text-slate-800">Regulatory Compliance:</strong> Latest TER PPh 21 schemes & BPJS logic integrated.</span></li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* 3. Technology Stack List */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20 text-white">
              <Code2 className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Unified Technology Stack</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Go_Logo_Blue.svg" alt="Go" className="w-6 h-auto"/><span className="font-bold text-slate-800">Go 1.26.1</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><span className="font-extrabold text-[#00add8]">GIN</span><span className="font-bold text-slate-800">Gonic v1.12</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-blue-500"></div><span className="font-bold text-slate-800">PostgreSQL 16</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-red-500"></div><span className="font-bold text-slate-800">Redis 7</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-slate-800"></div><span className="font-bold text-slate-800">Next.js 15+ (Turbopack)</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-cyan-400"></div><span className="font-bold text-slate-800">Tailwind CSS 4</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-emerald-500"></div><span className="font-bold text-slate-800">face-api.js</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-green-500"></div><span className="font-bold text-slate-800">Swagger API Docs</span></div>
            <div className="flex items-center gap-3 px-5 py-3 bg-white border border-slate-200 rounded-[14px] shadow-sm"><div className="w-2 h-2 rounded-full bg-[#2496ED]"></div><span className="font-bold text-slate-800">Docker enabled</span></div>
          </div>
        </div>

        {/* 4. RBAC / Authorization Flow */}
        <div className="mb-24">
           <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-[#1e3a8a] rounded-xl flex items-center justify-center shadow-lg shadow-[#1e3a8a]/20 text-white">
              <Network className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Application Architecture & Flow</h2>
          </div>
          
          <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Visual RBAC Diagram */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full"></div>
            
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              {/* Entry */}
              <div className="w-full md:w-48 bg-slate-800 border border-slate-700/50 p-5 rounded-2xl text-center">
                <UserCircle className="w-8 h-8 text-slate-400 mx-auto mb-2"/>
                <div className="text-white font-bold">Public Access</div>
                <div className="text-xs text-slate-400 mt-1">Login Required</div>
              </div>

              {/* Auth Route */}
              <div className="flex flex-col items-center">
                <ChevronRight className="w-6 h-6 text-slate-600 hidden md:block" />
                <div className="w-px h-6 bg-slate-700 md:hidden block my-2"></div>
                <div className="bg-indigo-500/20 border border-indigo-500/50 px-4 py-2 rounded-full text-indigo-300 text-xs font-bold my-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">Auth Store</div>
                <div className="w-px h-6 bg-slate-700 md:hidden block my-2"></div>
                <ChevronRight className="w-6 h-6 text-slate-600 hidden md:block" />
              </div>

              {/* Router Splitter */}
              <div className="flex-1 space-y-3 w-full">
                <div className="bg-slate-800 border-l-4 border-emerald-500 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-400"><Users className="w-5 h-5"/></div>
                  <div><div className="text-white font-bold text-sm">General User</div><div className="text-xs text-slate-400">Attendance & Workspace</div></div>
                </div>
                <div className="bg-slate-800 border-l-4 border-amber-500 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-amber-500/20 p-2 rounded-lg text-amber-400"><BarChart className="w-5 h-5"/></div>
                  <div><div className="text-white font-bold text-sm">HR Role</div><div className="text-xs text-slate-400">People Analytics API</div></div>
                </div>
                <div className="bg-slate-800 border-l-4 border-rose-500 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-rose-500/20 p-2 rounded-lg text-rose-400"><Wallet className="w-5 h-5"/></div>
                  <div><div className="text-white font-bold text-sm">Finance Role</div><div className="text-xs text-slate-400">Payroll & Compliance</div></div>
                </div>
                 <div className="bg-slate-800 border-l-4 border-purple-500 p-4 rounded-xl flex items-center gap-4">
                  <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400"><ShieldCheck className="w-5 h-5"/></div>
                  <div><div className="text-white font-bold text-sm">Admin Role</div><div className="text-xs text-slate-400">Platform Management</div></div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* 5. Attendance Verification Flow (GPS + Biometric) */}
        <div className="mb-24">
           <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20 text-white">
              <Camera className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Attendance Verification Flow</h2>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-slate-200">
            {[
              { title: "User Initiates", desc: "User clicks the 'Clock-In' button on the dashboard.", icon: UserCircle, color: "bg-slate-800", borderColor: "border-slate-800", textColor: "text-slate-900", subTextColor: "text-slate-600", boxBg: "bg-white", borderBox: "border-slate-200" },
              { title: "Location Request", desc: "Frontend initiates Browser GPS API to fetch Lat/Long coordinates.", icon: MapPin, color: "bg-indigo-500", borderColor: "border-indigo-500", textColor: "text-slate-900", subTextColor: "text-slate-600", boxBg: "bg-white", borderBox: "border-slate-200" },
              { title: "Biometric Capture", desc: "Camera initializes, loads TF models, & captures selfie. Face-api.js scans descriptors.", icon: Fingerprint, color: "bg-blue-500", borderColor: "border-blue-500", textColor: "text-slate-900", subTextColor: "text-slate-600", boxBg: "bg-blue-50", borderBox: "border-blue-200" },
              { title: "Secure Backend Auth", desc: "Go Backend validates internal Redis locks, verifies Geo-fence & matches vector accuracy securely.", icon: Server, color: "bg-rose-500", borderColor: "border-rose-500", textColor: "text-slate-900", subTextColor: "text-slate-600", boxBg: "bg-white", borderBox: "border-slate-200" },
              { title: "Success Logged", desc: "Record encrypted, cache invalidated, & frontend displays success toast to user.", icon: Check, color: "bg-emerald-500", borderColor: "border-emerald-500", textColor: "text-emerald-900", subTextColor: "text-emerald-700", boxBg: "bg-emerald-50", borderBox: "border-emerald-200" }
            ].map((step, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white ${step.color} text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10`}><step.icon className="w-4 h-4"/></div>
                <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-5 rounded-2xl border ${step.borderBox} ${step.boxBg} shadow-sm text-left`}>
                  <div className={`font-bold ${step.textColor} mb-1`}>{i+1}. {step.title}</div>
                  <div className={`text-sm ${step.subTextColor}`}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Getting Started */}
        <div className="bg-[#0f172a] rounded-[2rem] p-8 md:p-12 text-white shadow-2xl border border-slate-800">
           <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/30">
              <Terminal className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-white">Fullstack Execution</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-cyan-400 font-bold mb-4 flex items-center gap-2"><Server className="w-5 h-5"/> Backend (Go + Docker)</h4>
              <div className="font-mono bg-[#020617] p-5 rounded-xl border border-slate-800 space-y-4 text-sm text-slate-300 h-[240px]">
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500"># Setup environment</span>
                  <span className="text-white">cp .env.example .env</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500"># Start services (Postgres, Redis, API)</span>
                  <span className="text-white">docker compose up -d --build</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500"># Local Go Development (Hot Reload)</span>
                  <span className="text-white">air</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <h4 className="text-blue-400 font-bold mb-4 flex items-center gap-2"><LayoutDashboard className="w-5 h-5"/> Frontend (Next.js)</h4>
               <div className="font-mono bg-[#020617] p-5 rounded-xl border border-slate-800 space-y-4 text-sm text-slate-300 h-[240px]">
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500"># Install enterprise dependencies</span>
                  <span className="text-white">npm install</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500"># Boot the Turbopack dev server</span>
                  <span className="text-white">npm run dev</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-slate-500"># Compile for production deployment</span>
                  <span className="text-white">npm run build</span>
                </div>
              </div>
            </div>
          </div>
          
          <p className="mt-10 text-slate-400 text-sm flex items-center justify-center gap-2 border-t border-slate-800 pt-8">
            <ShieldCheck className="w-4 h-4 text-emerald-500"/>
            Developed with focus on Security, Performance, and Professional Aesthetics.
          </p>
        </div>

      </div>
    </div>
  );
}
