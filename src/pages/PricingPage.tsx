import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function PricingPage() {
  const { t } = useTranslation();

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 font-bold text-sm tracking-wide border border-blue-100 mb-6 uppercase"
          >
            {t('pricing.badge')}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight leading-tight"
            dangerouslySetInnerHTML={{ __html: t('pricing.title') }}
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed font-medium"
            dangerouslySetInnerHTML={{ __html: t('pricing.subtitle') }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Target Audience / Benefits */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-black text-slate-900 leading-tight">{t('pricing.target_title')}</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg mb-1">{t('pricing.feat_title_1')}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{t('pricing.feat_desc_1')}</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg mb-1">{t('pricing.feat_title_2')}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{t('pricing.feat_desc_2')}</p>
                </div>
              </li>
              <li className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg mb-1">{t('pricing.feat_title_3')}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{t('pricing.feat_desc_3')}</p>
                </div>
              </li>
            </ul>
            
            <div className="pt-6">
               <div className="inline-flex items-center gap-4 bg-slate-900 p-4 pr-6 rounded-2xl">
                 <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                 </div>
                 <div>
                    <div className="text-white font-bold text-sm">{t('pricing.tech_prompt')}</div>
                    <Link to="/tech" className="text-emerald-400 text-sm font-bold hover:text-emerald-300 transition-colors flex items-center gap-1 mt-0.5">
                      {t('pricing.tech_link')} <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </Link>
                 </div>
               </div>
            </div>
          </motion.div>

          {/* Pricing Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6 inline-block">{t('pricing.card_badge')}</span>
            
            <div className="mb-8 pb-8 border-b border-slate-100">
              <h2 className="text-4xl font-black text-slate-900 mb-2">{t('pricing.card_title')}</h2>
              <p className="text-slate-500">{t('pricing.card_desc')}</p>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-slate-800">{t('pricing.contact_sales')}</h4>
              
              <a 
                href="https://wa.me/6281226601858" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5" />
                {t('pricing.wa')}: 0812-2660-1858
              </a>

              <a 
                href="mailto:dikamahar884@gmail.com" 
                className="flex items-center justify-center gap-3 w-full bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 font-bold py-4 rounded-xl transition-colors"
               >
                <Mail className="w-5 h-5" />
                {t('pricing.email')}: dikamahar884@gmail.com
              </a>
            </div>
            
            <p className="text-xs text-center text-slate-400 mt-8">
              {t('pricing.card_footer')}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
