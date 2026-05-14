import { useState } from "react";
import { Calculator, Download, Receipt, Info, CheckCircle2, DollarSign, PieChart, Landmark, FileText } from "lucide-react";
import { cn } from "../../lib/utils";

// PTKP Options corresponding to TER Categories
const PTKP_OPTIONS = [
  { value: "TK/0", label: "TK/0 - Tidak Kawin, 0 Tanggungan", category: "A" },
  { value: "TK/1", label: "TK/1 - Tidak Kawin, 1 Tanggungan", category: "A" },
  { value: "K/0", label: "K/0 - Kawin, 0 Tanggungan", category: "A" },
  { value: "TK/2", label: "TK/2 - Tidak Kawin, 2 Tanggungan", category: "B" },
  { value: "TK/3", label: "TK/3 - Tidak Kawin, 3 Tanggungan", category: "B" },
  { value: "K/1", label: "K/1 - Kawin, 1 Tanggungan", category: "B" },
  { value: "K/2", label: "K/2 - Kawin, 2 Tanggungan", category: "B" },
  { value: "K/3", label: "K/3 - Kawin, 3 Tanggungan", category: "C" },
];

export default function PayrollCalculator() {
  const [basicSalary, setBasicSalary] = useState<number>(10000000);
  const [fixedAllowance, setFixedAllowance] = useState<number>(2000000);
  const [variableAllowance, setVariableAllowance] = useState<number>(500000);
  const [bonus, setBonus] = useState<number>(0);
  
  const [ptkp, setPtkp] = useState<string>("TK/0");
  const [hasNpwp, setHasNpwp] = useState<boolean>(true);

  // Simplified simulated TER logic
  const calculatePayroll = () => {
    const selectedPtkp = PTKP_OPTIONS.find(opt => opt.value === ptkp);
    const category = selectedPtkp?.category || "A";

    const grossRegular = basicSalary + fixedAllowance + variableAllowance;
    const grossTotal = grossRegular + bonus;

    // Simplified mock rates for UI demonstration of TER concept
    let rate = 0;
    if (grossTotal <= 5400000) rate = 0;
    else if (grossTotal <= 10000000) rate = category === 'A' ? 0.02 : category === 'B' ? 0.015 : 0.01;
    else if (grossTotal <= 15000000) rate = category === 'A' ? 0.06 : category === 'B' ? 0.05 : 0.04;
    else if (grossTotal <= 30000000) rate = category === 'A' ? 0.09 : category === 'B' ? 0.08 : 0.07;
    else rate = 0.15;

    // Apply Non-NPWP penalty (usually 20% higher tax, simplified here)
    const effectiveRate = hasNpwp ? rate : rate * 1.2;

    const bpjsKet_JHT = basicSalary * 0.02; // JHT Employee 2%
    const bpjsKet_JP = Math.min(basicSalary, 10042300) * 0.01; // JP Employee 1% (capped)
    const bpjsKes = Math.min(basicSalary + fixedAllowance, 12000000) * 0.01; // BPJS Kes Employee 1% (capped)
    
    const totalBPJS = bpjsKet_JHT + bpjsKet_JP + bpjsKes;
    
    const taxAmount = grossTotal * effectiveRate; 
    
    const netSalary = grossTotal - totalBPJS - taxAmount;

    return {
      category,
      grossTotal,
      rate: (effectiveRate * 100).toFixed(2),
      bpjsKet_JHT,
      bpjsKet_JP,
      bpjsKes,
      totalBPJS,
      taxAmount,
      netSalary
    };
  };

  const formatIDR = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  };

  const result = calculatePayroll();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
              <Calculator className="w-6 h-6" />
            </div>
            Salary Engine (TER PPh 21)
          </h1>
          <p className="text-slate-500 mt-2 max-w-2xl leading-relaxed">
            Mesin hitung gaji komprehensif. Mendukung simulasi pemotongan pajak Tarif Efektif Rata-Rata (TER) per 2024, BPJS Kesehatan, dan BPJS Ketenagakerjaan.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm">
            <FileText className="w-4 h-4" /> Mode Bulk Import
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
              <DollarSign className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg font-bold text-slate-800">Komponen Pendapatan</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Gaji Pokok (Basic Salary)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none font-bold text-slate-400">Rp</div>
                  <input type="number" value={basicSalary || ''} onChange={(e) => setBasicSalary(Number(e.target.value))} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all hover:bg-slate-100" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tunjangan Tetap</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none font-bold text-slate-400">Rp</div>
                  <input type="number" value={fixedAllowance || ''} onChange={(e) => setFixedAllowance(Number(e.target.value))} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all hover:bg-slate-100" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Tunjangan Tidak Tetap</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none font-bold text-slate-400">Rp</div>
                  <input type="number" value={variableAllowance || ''} onChange={(e) => setVariableAllowance(Number(e.target.value))} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all hover:bg-slate-100" />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Bonus / THR / Tunjangan Lainnya</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none font-bold text-slate-400">Rp</div>
                  <input type="number" value={bonus || ''} onChange={(e) => setBonus(Number(e.target.value))} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white transition-all hover:bg-slate-100" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
             <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
              <Landmark className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg font-bold text-slate-800">Profil Perpajakan (Karyawan)</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Status PTKP</label>
                <select 
                  value={ptkp}
                  onChange={(e) => setPtkp(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394a3b8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_1rem_center] bg-[length:0.75em]"
                >
                  {PTKP_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Kepemilikan NPWP</label>
                <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200">
                  <button 
                    onClick={() => setHasNpwp(true)} 
                    className={cn("flex-1 py-2 text-sm font-semibold rounded-lg transition-all", hasNpwp ? "bg-white text-indigo-600 shadow-sm border border-slate-100" : "text-slate-500 hover:text-slate-700")}
                  >
                    Ada NPWP
                  </button>
                  <button 
                    onClick={() => setHasNpwp(false)} 
                    className={cn("flex-1 py-2 text-sm font-semibold rounded-lg transition-all", !hasNpwp ? "bg-white text-rose-600 shadow-sm border border-slate-100" : "text-slate-500 hover:text-slate-700")}
                  >
                    Tidak Ada
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <PieChart className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h4 className="font-bold text-indigo-900 mb-1">Klasifikasi Pajak Aktif: Kategori {result.category}</h4>
                <p className="text-sm text-indigo-700/80 leading-relaxed">
                  Status PTKP <span className="font-bold">{ptkp}</span> menempatkan karyawan dalam penggolongan <span className="font-bold">TER Kategori {result.category}</span>. 
                  {!hasNpwp && <span className="text-rose-600 font-medium ml-1">Ketiadaan NPWP menambah tarif pajak efektif +20% dari rate normal.</span>}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output / Virtual Slip */}
        <div className="lg:col-span-5">
          <div className="bg-[#0f172a] rounded-[2rem] p-8 shadow-2xl text-slate-300 relative overflow-hidden sticky top-8">
            {/* Aesthetic Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiM0NzU1NjkiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] bg-repeat opacity-50 z-0"></div>
            
            <div className="relative z-10 flex justify-between items-start mb-8 border-b border-slate-700/60 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Receipt className="w-5 h-5 text-indigo-400" />
                  <h2 className="text-xl font-bold text-white tracking-tight">Simulasi Output</h2>
                </div>
                <div className="inline-flex gap-2 text-[10px] font-mono font-bold tracking-wider uppercase">
                  <span className="bg-slate-800 text-slate-400 px-2 py-1 rounded">Draft</span>
                  <span className="bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded">TER {result.category} / {ptkp}</span>
                </div>
              </div>
              <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-xl border border-slate-700 shadow-sm transition-all hover:scale-105 active:scale-95" title="Export to PDF">
                <Download className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 space-y-6">
              {/* Earnings */}
              <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/50">
                <h3 className="text-[11px] font-bold text-slate-400 mb-3 uppercase tracking-wider flex items-center justify-between">
                  <span>Penerimaan Bruto</span>
                  <span>{formatIDR(result.grossTotal)}</span>
                </h3>
                <div className="space-y-2.5">
                  {(basicSalary > 0) && <LineItem label="Gaji Pokok" amount={basicSalary} />}
                  {(fixedAllowance > 0) && <LineItem label="Tunjangan Tetap" amount={fixedAllowance} />}
                  {(variableAllowance > 0) && <LineItem label="Tunjangan Tidak Tetap" amount={variableAllowance} />}
                  {(bonus > 0) && <LineItem label="Bonus / Lainnya" amount={bonus} />}
                </div>
              </div>

              {/* Deductions */}
              <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/50">
                <h3 className="text-[11px] font-bold text-rose-400/80 mb-3 uppercase tracking-wider flex items-center justify-between">
                  <span>Potongan Karyawan</span>
                  <span className="text-rose-400">- {formatIDR(result.totalBPJS + result.taxAmount)}</span>
                </h3>
                <div className="space-y-2.5">
                  <LineItem label="BPJS Kesehatan (1%)" amount={result.bpjsKes} isDeduction />
                  <LineItem label="JHT Ketenagakerjaan (2%)" amount={result.bpjsKet_JHT} isDeduction />
                  <LineItem label="JP Ketenagakerjaan (1%)" amount={result.bpjsKet_JP} isDeduction />
                  <div className="pt-2 mt-2 border-t border-slate-700/50">
                    <LineItem 
                      label={
                        <span className="flex items-center gap-1.5">
                          PPh 21 TER
                          <span className="bg-rose-500/10 text-rose-300 text-[9px] px-1.5 py-0.5 rounded border border-rose-500/20">{result.rate}%</span>
                        </span>
                      } 
                      amount={result.taxAmount} 
                      isDeduction 
                    />
                  </div>
                </div>
              </div>

              {/* Net Salary (Take Home Pay) */}
              <div className="pt-2">
                <div className="bg-indigo-600 rounded-2xl p-6 shadow-xl shadow-indigo-600/20 border border-indigo-500 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <span className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-2">Net Take Home Pay</span>
                    <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">{formatIDR(result.netSalary)}</span>
                  </div>
                </div>
                
                <div className="mt-5 flex items-start gap-3 text-xs text-slate-400 bg-slate-800/40 p-4 rounded-xl border border-slate-700/50">
                  <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Kalkulasi ini meniru engine core HRIS. Untuk generate jurnal payroll masal & lapor SPT Masa, klik tombol <span className="text-white font-medium">Export</span> atau hubungkan langsung ke Financial Ledger.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LineItem({ label, amount, isDeduction = false }: { label: React.ReactNode, amount: number, isDeduction?: boolean }) {
  const formattedAmount = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  return (
    <div className="flex justify-between items-center text-[13px]">
      <span className="text-slate-400 font-medium">{label}</span>
      <span className={cn("font-semibold", isDeduction ? "text-rose-400" : "text-slate-200")}>
        {isDeduction ? `- ${formattedAmount}` : formattedAmount}
      </span>
    </div>
  );
}

