import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, Gem, Smartphone, MapPin, Calculator, Code2, Server } from "lucide-react";
import { useState } from "react";

const FaqItem = ({ icon, iconBg, question, answer, isOpen, onClick }: { icon: React.ReactNode, iconBg: string, question: string, answer: string, isOpen: boolean, onClick: () => void }) => {
  return (
    <div className={`border bg-white rounded-2xl overflow-hidden mb-4 transition-all ${isOpen ? 'border-[#1e3a8a] shadow-md ring-4 ring-[#1e3a8a]/5' : 'border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'}`}>
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none group"
      >
        <div className="flex items-center gap-4 md:gap-5 pr-8">
           <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${iconBg} group-hover:scale-110 transition-transform`}>
              {icon}
           </div>
           <span className="font-bold text-slate-800 text-base md:text-lg">{question}</span>
        </div>
        <span className={`shrink-0 rounded-full p-2.5 transition-colors ${isOpen ? 'bg-[#1e3a8a]/10 text-[#1e3a8a]' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600'}`}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-5 md:px-6 pb-6 pt-2 text-slate-600 leading-relaxed pl-[4.5rem] md:pl-[5.25rem]">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FaqPage() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      icon: <Gem className="w-6 h-6 text-emerald-500" />,
      iconBg: "bg-emerald-100",
      question: t('faq.q1'),
      answer: t('faq.a1')
    },
    {
      icon: <Smartphone className="w-6 h-6 text-blue-500" />,
      iconBg: "bg-blue-100",
      question: t('faq.q2'),
      answer: t('faq.a2')
    },
    {
      icon: <MapPin className="w-6 h-6 text-rose-500" />,
      iconBg: "bg-rose-100",
      question: t('faq.q3'),
      answer: t('faq.a3')
    },
    {
      icon: <Calculator className="w-6 h-6 text-cyan-500" />,
      iconBg: "bg-cyan-100",
      question: t('faq.q4'),
      answer: t('faq.a4')
    },
    {
      icon: <Code2 className="w-6 h-6 text-purple-500" />,
      iconBg: "bg-purple-100",
      question: t('faq.q5'),
      answer: t('faq.a5')
    },
    {
      icon: <Server className="w-6 h-6 text-amber-500" />,
      iconBg: "bg-amber-100",
      question: t('faq.q6'),
      answer: t('faq.a6')
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-48 -mt-48 w-[600px] h-[600px] bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] left-0 -ml-40 w-[400px] h-[400px] bg-gradient-to-tr from-emerald-100/40 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 font-bold text-sm tracking-wide border border-blue-100 mb-6"
          >
            <MessageCircle className="w-4 h-4" /> {t('faq.badge')}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight"
          >
            {t('faq.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto"
          >
            {t('faq.subtitle')}
          </motion.p>
        </div>

        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              icon={faq.icon}
              iconBg={faq.iconBg}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(index === openIndex ? null : index)}
            />
          ))}
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4 }}
           className="mt-16 bg-gradient-to-br from-[#1e3a8a] to-[#0f172a] rounded-[2rem] p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden"
        >
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <div className="relative z-10 space-y-4">
              <h3 className="text-2xl font-bold">{t('faq.cta_title')}</h3>
              <p className="text-blue-200 opacity-90 max-w-lg mx-auto">
                 {t('faq.cta_desc')}
              </p>
              <div className="pt-4">
                <a 
                  href="https://wa.me/6281226601858" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-[#25D366]/20"
                >
                  <MessageCircle className="w-5 h-5" /> {t('faq.cta_btn')}
                </a>
              </div>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
