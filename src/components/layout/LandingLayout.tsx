import { Link, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function LandingLayout() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'id' ? 'en' : 'id';
    i18n.changeLanguage(newLang);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="synergy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>
                </defs>
                <g stroke="url(#synergy-grad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="25" y1="20" x2="25" y2="80" />
                  <line x1="40" y1="20" x2="40" y2="80" />
                  <line x1="25" y1="20" x2="40" y2="20" />
                  <line x1="25" y1="80" x2="40" y2="80" />
                  <line x1="25" y1="50" x2="40" y2="50" />
                  <line x1="75" y1="20" x2="75" y2="80" />
                  <line x1="60" y1="20" x2="60" y2="80" />
                  <line x1="60" y1="20" x2="75" y2="20" />
                  <line x1="60" y1="80" x2="75" y2="80" />
                  <line x1="60" y1="50" x2="75" y2="50" />
                  <line x1="40" y1="20" x2="75" y2="80" />
                  <line x1="25" y1="20" x2="60" y2="80" />
                </g>
                <g fill="white" stroke="url(#synergy-grad)" strokeWidth="2.5">
                  <circle cx="25" cy="20" r="4.5" />
                  <circle cx="40" cy="20" r="4.5" />
                  <circle cx="25" cy="50" r="4.5" />
                  <circle cx="40" cy="50" r="4.5" />
                  <circle cx="25" cy="80" r="4.5" />
                  <circle cx="40" cy="80" r="4.5" />
                  <circle cx="60" cy="20" r="4.5" />
                  <circle cx="75" cy="20" r="4.5" />
                  <circle cx="60" cy="50" r="4.5" />
                  <circle cx="75" cy="50" r="4.5" />
                  <circle cx="60" cy="80" r="4.5" />
                  <circle cx="75" cy="80" r="4.5" />
                </g>
              </svg>
            </div>
            <span className="font-extrabold text-2xl text-slate-900 tracking-tight hidden sm:block uppercase">Synergy <span className="text-[#1e3a8a] font-black">HR</span></span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link to="/" className={`text-[13px] font-bold ${location.pathname === '/' ? 'text-[#1e3a8a]' : 'text-slate-600'} hover:text-[#1e3a8a] transition-colors uppercase tracking-wide`}>{t('nav.home')}</Link>
            <Link to="/features" className={`text-[13px] font-bold ${location.pathname === '/features' ? 'text-[#1e3a8a]' : 'text-slate-600'} hover:text-[#1e3a8a] transition-colors uppercase tracking-wide`}>{t('nav.features')}</Link>
            <Link to="/pricing" className={`text-[13px] font-bold ${location.pathname === '/pricing' ? 'text-[#1e3a8a]' : 'text-slate-600'} hover:text-[#1e3a8a] transition-colors uppercase tracking-wide`}>{t('nav.pricing')}</Link>
            <Link to="/tech" className={`text-[13px] font-bold ${location.pathname === '/tech' ? 'text-[#1e3a8a]' : 'text-slate-600'} hover:text-[#1e3a8a] transition-colors uppercase tracking-wide`}>{t('nav.tech')}</Link>
            <Link to="/faq" className={`text-[13px] font-bold ${location.pathname === '/faq' ? 'text-[#1e3a8a]' : 'text-slate-600'} hover:text-[#1e3a8a] transition-colors uppercase tracking-wide`}>FAQ</Link>
          </nav>

          <div className="flex items-center gap-4 shrink-0">
            <button 
              onClick={toggleLanguage}
              className="text-xs font-bold text-slate-600 hover:text-[#1e3a8a] transition-colors px-3 py-2 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>
              {i18n.language.toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-cyan-500 to-blue-900 flex items-center justify-center text-white font-bold text-xs shadow-sm">
              <svg viewBox="0 0 100 100" className="w-4 h-4" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="25" y1="20" x2="25" y2="80" />
                  <line x1="40" y1="20" x2="40" y2="80" />
                  <line x1="75" y1="20" x2="75" y2="80" />
                  <line x1="60" y1="20" x2="60" y2="80" />
                  <line x1="40" y1="20" x2="75" y2="80" />
                  <line x1="25" y1="20" x2="60" y2="80" />
                </g>
              </svg>
            </div>
            <span className="font-semibold text-slate-900">Synergy HR</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 Developed securely based on Synergy HR requirements.</p>
        </div>
      </footer>
    </div>
  );
}
