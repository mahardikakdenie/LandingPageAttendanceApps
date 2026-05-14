import { Link, useLocation } from "react-router-dom";
import { 
  Building2, 
  LayoutDashboard, 
  Users, 
  CalendarDays, 
  CheckSquare, 
  Clock, 
  Target, 
  Star, 
  Briefcase, 
  FileText, 
  FileSpreadsheet, 
  Calculator,
  ChevronLeft
} from "lucide-react";
import { cn } from "../../lib/utils";

export default function Sidebar() {
  const location = useLocation();
  
  return (
    <aside className="w-[280px] bg-white border-r border-slate-200 flex-shrink-0 flex flex-col h-screen hidden md:flex">
      {/* Workspace Header */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white font-bold flex items-center justify-center text-sm">
            PF
          </div>
          <div>
            <h2 className="font-bold text-sm text-slate-900 leading-tight">PT Friendship L...</h2>
            <p className="text-[10px] text-slate-500 font-semibold tracking-wider">WORKSPACE</p>
          </div>
        </div>
        <Link to="/" className="text-slate-400 hover:text-slate-600 transition-colors" title="Kembali ke Landing Page">
          <ChevronLeft className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-4 custom-scrollbar">
        {/* Intelligence Hub */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Intelligence Hub</span>
            <span className="text-[9px] font-bold bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">CORE</span>
          </div>
          <NavLink to="/dashboard" current={location.pathname} exact icon={<LayoutDashboard className="w-4 h-4" />}>
            Main Dashboard
          </NavLink>
        </div>

        {/* Workforce Management */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Workforce Management</span>
          </div>
          <NavLink to="/dashboard/employees" current={location.pathname} icon={<Users className="w-4 h-4" />}>
            Staff Directory
          </NavLink>
          <NavLink to="#" current={location.pathname} icon={<CalendarDays className="w-4 h-4" />} disabled>
            Attendance Logs
          </NavLink>
          <NavLink to="#" current={location.pathname} icon={<CheckSquare className="w-4 h-4" />} disabled>
            Leave Approvals
          </NavLink>
          <NavLink to="#" current={location.pathname} icon={<Clock className="w-4 h-4" />} disabled>
            Overtime Desk
          </NavLink>
        </div>

        {/* Performance & Ops */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Performance & Ops</span>
            <span className="text-[9px] font-bold bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded">STRATEGI</span>
          </div>
          <NavLink to="#" current={location.pathname} icon={<Target className="w-4 h-4" />} disabled>Strategic Goals</NavLink>
          <NavLink to="#" current={location.pathname} icon={<Star className="w-4 h-4" />} disabled>Staff Appraisals</NavLink>
          <NavLink to="#" current={location.pathname} icon={<Briefcase className="w-4 h-4" />} disabled>Project Tracker</NavLink>
          <NavLink to="#" current={location.pathname} icon={<FileText className="w-4 h-4" />} disabled>Timesheet Audit</NavLink>
        </div>

        {/* Financial Center */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Financial Center</span>
            <span className="text-[9px] font-bold bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded">FINANCE</span>
          </div>
          <NavLink to="#" current={location.pathname} icon={<FileSpreadsheet className="w-4 h-4" />} disabled>
            Payroll Ledger
          </NavLink>
          <NavLink to="/dashboard/payroll" current={location.pathname} icon={<Calculator className="w-4 h-4" />}>
            Salary Engine (TER)
          </NavLink>
        </div>
      </div>
    </aside>
  );
}

function NavLink({ 
  to, 
  current, 
  icon, 
  children, 
  exact = false,
  disabled = false
}: { 
  to: string, 
  current: string, 
  icon: React.ReactNode, 
  children: React.ReactNode, 
  exact?: boolean,
  disabled?: boolean
}) {
  const isActive = exact ? current === to : current.startsWith(to) && to !== "/dashboard";
  
  if (disabled) {
    return (
      <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-400 opacity-60 cursor-not-allowed mb-1">
        {icon}
        <span className="text-sm font-medium">{children}</span>
      </div>
    );
  }

  return (
    <Link 
      to={to} 
      className={cn(
        "flex items-center justify-between px-3 py-2 rounded-xl transition-colors mb-1 group",
        isActive 
          ? "bg-indigo-50 text-indigo-700 font-semibold" 
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      )}
    >
      <div className="flex items-center gap-3">
        <span className={cn("transition-colors", isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600")}>
          {icon}
        </span>
        <span className="text-sm">{children}</span>
      </div>
      {isActive && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600"></div>}
    </Link>
  );
}
