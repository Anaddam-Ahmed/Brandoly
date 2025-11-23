import React from 'react';
import { DOMAINS_DATA, OWNER_EMAIL } from '../constants';
import { DomainCard } from '../components/DomainCard';
import { Search, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      {/* Hero Section - Navy & Gold */}
      <section className="relative bg-[#0f172a] text-white overflow-hidden min-h-[600px] flex items-center">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f8fafc] to-transparent z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-semibold mb-8 tracking-wider uppercase animate-fade-in-up">
            <ShieldCheck className="w-4 h-4" />
            Brandoly.store Premium Marketplace
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight">
            <span className="block text-white">{t('heroTitle').split(' ')[0]}</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#FCEE21] to-[#D4AF37]">
              {t('heroTitle').substring(t('heroTitle').indexOf(' ') + 1)}
            </span>
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
             {t('heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <a href="#domains" className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-[#0f172a] bg-gradient-to-r from-[#D4AF37] to-[#F3D056] rounded-full overflow-hidden transition-transform hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              <span className="relative z-10 flex items-center">
                <Search className="mx-2 w-5 h-5" />
                {t('browse')}
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
            
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 border border-slate-600 text-base font-medium rounded-full text-slate-300 hover:bg-slate-800 hover:border-slate-500 hover:text-white transition-all">
              {t('contactMe')}
            </a>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="relative z-20 -mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                t('secureTransfer'),
                'Premium Names',
                'Fast Ownership',
                t('directOwner')
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col items-center text-center gap-2">
                  <div className="p-2 bg-[#0f172a]/5 rounded-full text-[#D4AF37]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <span className="text-slate-800 font-semibold text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Domain Grid */}
      <section id="domains" className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">
              {t('browse')} <span className="text-[#D4AF37]">Collection</span>
            </h2>
            <div className="h-1 w-20 bg-[#D4AF37] mx-auto rounded-full mb-6"></div>
            <p className="text-slate-600 max-w-xl mx-auto">
              {t('footerDesc')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DOMAINS_DATA.map(domain => (
              <DomainCard key={domain.id} domain={domain} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="bg-[#0f172a] rounded-[2rem] p-12 shadow-2xl text-white relative overflow-hidden border border-slate-800">
             {/* Decorative gold line */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-[#D4AF37]">{t('makeOffer')}</span> ?
            </h2>
            <p className="text-slate-300 mb-10 text-lg max-w-lg mx-auto leading-relaxed">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a 
                href={`mailto:${OWNER_EMAIL}`} 
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white text-[#0f172a] rounded-xl font-bold hover:bg-[#D4AF37] hover:text-white transition-all duration-300 shadow-lg"
              >
                <Mail className="mx-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                {OWNER_EMAIL}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-xs tracking-widest font-semibold uppercase border-b border-[#D4AF37]/30 pb-1">Secured by</span>
              <span className="text-sm font-bold text-white">Escrow.com</span>
              <span className="text-sm font-bold text-white">Sedo</span>
              <span className="text-sm font-bold text-white">Dan.com</span>
              <span className="text-sm font-bold text-white">GoDaddy</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};