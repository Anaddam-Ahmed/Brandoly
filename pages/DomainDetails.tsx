import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DOMAINS_DATA, OWNER_EMAIL, CATEGORIES } from '../constants';
import { generateBusinessIdeas } from '../services/geminiService';
import { ArrowRight, ArrowLeft, Shield, Globe, Calendar, Tag, Sparkles, CreditCard, Send, ExternalLink, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const DomainDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, dir } = useLanguage();
  const domain = DOMAINS_DATA.find(d => d.id === id);
  
  const [aiIdeas, setAiIdeas] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!domain) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Domain Not Found</h2>
        <Link to="/" className="text-[#D4AF37] hover:underline">{t('home')}</Link>
      </div>
    );
  }

  const handleAskAI = async () => {
    setIsLoadingAi(true);
    const ideas = await generateBusinessIdeas(domain.name);
    setAiIdeas(ideas);
    setIsLoadingAi(false);
  };

  const categoryKey = Object.keys(CATEGORIES).find(key => key === domain.category) || 'GENERAL';
  // @ts-ignore
  const categoryData = CATEGORIES[categoryKey];
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  // Marketplace Colors
  const getMarketplaceStyle = (name: string) => {
    switch(name) {
      case 'godaddy': return 'hover:border-[#1BDBDB] hover:text-[#1BDBDB]';
      case 'sedo': return 'hover:border-[#E44E29] hover:text-[#E44E29]';
      case 'escrow': return 'hover:border-[#1C4E8F] hover:text-[#1C4E8F]';
      case 'daaz': return 'hover:border-[#5240f9] hover:text-[#5240f9]';
      default: return 'hover:border-[#D4AF37] hover:text-[#D4AF37]';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center text-slate-500 hover:text-[#D4AF37] mb-8 transition-colors text-sm font-medium uppercase tracking-wider">
          <BackIcon className="mx-2 w-4 h-4" />
          {t('domains')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
              {/* Header */}
              <div className="bg-[#0f172a] p-12 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[250px]">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
                
                <h1 className="text-4xl md:text-6xl font-extrabold text-white relative z-10 tracking-tight mb-4" dir="ltr">
                  {domain.name}
                </h1>
                <div className="h-1 w-24 bg-[#D4AF37] rounded-full"></div>
              </div>
              
              <div className="p-10">
                <div className="flex flex-wrap gap-4 mb-8 justify-center md:justify-start">
                   <span className={`inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${categoryData.color}`}>
                    {categoryData.label}
                  </span>
                  <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-100">
                    <Shield className="w-3 h-3" />
                    {t('trustedSeller')}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-[#0f172a] mb-4">{t('aboutDomain')}</h2>
                <p className="text-slate-600 leading-relaxed text-lg mb-10 font-light">
                  {domain.description}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-slate-100 pt-8">
                  {[
                    { label: t('registrar'), val: domain.registrar, icon: Globe },
                    { label: t('age'), val: `${domain.age} ${t('years')}`, icon: Calendar },
                    { label: t('extension'), val: domain.extension, icon: Tag },
                    { label: t('length'), val: domain.name.split('.')[0].length, icon: Tag } // Using Tag as generic
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col">
                       <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2">{item.label}</p>
                       <p className="font-bold text-[#0f172a] flex items-center gap-2">
                         {typeof item.val === 'number' && item.label === t('length') ? '#' : ''}{item.val}
                       </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Marketplaces Grid */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                    <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-[#0f172a]">{t('marketplaces')}</h3>
                    <p className="text-slate-500 text-xs mt-1">Secure transactions via:</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {domain.marketplaces && Object.entries(domain.marketplaces).map(([platform, url]) => (
                   <a 
                     key={platform}
                     href={url}
                     target="_blank"
                     rel="noopener noreferrer"
                     className={`group flex items-center justify-between px-6 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 font-bold transition-all duration-300 ${getMarketplaceStyle(platform)} hover:bg-white hover:shadow-lg`}
                   >
                     <span className="capitalize">{platform}</span>
                     <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                   </a>
                 ))}
              </div>
            </div>

            {/* AI Section */}
            <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-3xl p-8 border border-slate-800 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3"></div>
              
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                  <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">{t('askAI')}</h3>
                    <p className="text-slate-400 text-sm">Generate business ideas for this domain</p>
                </div>
              </div>
              
              {!aiIdeas && (
                <button 
                  onClick={handleAskAI}
                  disabled={isLoadingAi}
                  className="relative z-10 w-full sm:w-auto px-8 py-3 bg-[#D4AF37] text-[#0f172a] font-bold rounded-xl hover:bg-[#FCEE21] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isLoadingAi ? (
                      <>
                        <span className="animate-pulse">Processing...</span>
                      </>
                  ) : t('aiButton')}
                </button>
              )}

              {aiIdeas && (
                <div className="relative z-10 bg-white/5 p-6 rounded-xl border border-white/10 text-slate-200 whitespace-pre-line leading-relaxed animate-fadeIn" dir="auto">
                  {aiIdeas}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar / Buy Action */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 sticky top-24">
              <div className="text-center mb-8 pb-8 border-b border-slate-100">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">{t('price')}</p>
                <div className="flex items-center justify-center gap-1 text-5xl font-extrabold text-[#0f172a]">
                  <span className="tracking-tighter">{domain.price}</span>
                  <span className="text-3xl text-[#D4AF37]">{domain.currency}</span>
                </div>
              </div>

              <div className="space-y-4">
                <a 
                  href={`mailto:${OWNER_EMAIL}?subject=Buy ${domain.name}&body=Hi, I am interested in buying ${domain.name}.`}
                  className="w-full flex items-center justify-center gap-3 bg-[#0f172a] text-white font-bold py-4 rounded-xl hover:bg-[#D4AF37] hover:text-[#0f172a] transition-all shadow-lg shadow-slate-200 hover:shadow-[#D4AF37]/30"
                >
                  <CreditCard className="w-5 h-5" />
                  {t('buyNow')}
                </a>
                <a 
                   href={`mailto:${OWNER_EMAIL}?subject=Offer for ${domain.name}`}
                   className="w-full flex items-center justify-center gap-3 bg-white text-slate-700 border-2 border-slate-100 font-bold py-4 rounded-xl hover:border-[#0f172a] hover:text-[#0f172a] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {t('makeOffer')}
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="font-bold text-[#0f172a] mb-4 text-sm uppercase tracking-wide">{t('whyBuy')}</h4>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <Shield className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="leading-tight">{t('secureTransfer')}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="leading-tight">{t('directOwner')}</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="leading-tight">{t('fastSupport')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};