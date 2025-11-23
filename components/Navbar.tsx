import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Globe, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  ];

  return (
    <nav className="bg-[#0f172a] shadow-lg sticky top-0 z-50 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section - Mimicking the provided Gold Shield Image */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="relative">
                <Shield className="h-10 w-10 text-[#D4AF37] fill-[#D4AF37]/10 stroke-[1.5]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1 h-4 bg-[#D4AF37]/50 rounded-full transform rotate-45"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-[#D4AF37] tracking-widest leading-none pt-1 uppercase">Brandoly</span>
                <span className="text-[9px] font-medium text-slate-400 tracking-[0.3em] uppercase text-center">Premium Domains</span>
              </div>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <Link to="/" className="text-slate-300 hover:text-[#D4AF37] px-2 py-2 text-sm font-medium transition-colors uppercase tracking-wide">
              {t('home')}
            </Link>
            <a href="#domains" className="text-slate-300 hover:text-[#D4AF37] px-2 py-2 text-sm font-medium transition-colors uppercase tracking-wide">
              {t('domains')}
            </a>
            <a href="#contact" className="text-slate-300 hover:text-[#D4AF37] px-2 py-2 text-sm font-medium transition-colors uppercase tracking-wide">
              {t('contact')}
            </a>
            
            {/* Language Selector */}
            <div className="relative group ml-4 rtl:mr-4">
              <button className="flex items-center gap-2 text-slate-300 hover:text-[#D4AF37] text-sm font-medium px-3 py-2 border border-slate-700 rounded-full hover:border-[#D4AF37] transition-all">
                <Globe className="w-4 h-4" />
                <span className="uppercase">{language}</span>
              </button>
              <div className="absolute right-0 rtl:left-0 mt-2 w-48 bg-[#1e293b] rounded-lg shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none hidden group-hover:block p-1 border border-slate-700">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`flex items-center w-full px-4 py-3 text-sm text-slate-200 hover:bg-slate-800 rounded-md transition-colors ${language === lang.code ? 'text-[#D4AF37] font-bold bg-slate-800' : ''}`}
                  >
                    <span className="mr-3 rtl:ml-3 text-lg">{lang.flag}</span>
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile button */}
          <div className="flex items-center md:hidden gap-4">
             {/* Mobile Language Toggle */}
             <button 
                onClick={() => {
                  // Cycle through languages
                  const currentIndex = languages.findIndex(l => l.code === language);
                  const nextIndex = (currentIndex + 1) % languages.length;
                  setLanguage(languages[nextIndex].code);
                }} 
                className="text-[#D4AF37] font-bold text-xs border border-slate-700 bg-slate-800 px-3 py-1.5 rounded-full"
             >
               {language.toUpperCase()}
             </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-[#D4AF37] hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0f172a] border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#D4AF37] hover:bg-slate-800"
              onClick={() => setIsOpen(false)}
            >
              {t('home')}
            </Link>
            <a
              href="#domains"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#D4AF37] hover:bg-slate-800"
              onClick={() => setIsOpen(false)}
            >
              {t('domains')}
            </a>
            <a
              href="#contact"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#D4AF37] hover:bg-slate-800"
              onClick={() => setIsOpen(false)}
            >
              {t('contact')}
            </a>
            
            <div className="grid grid-cols-2 gap-2 px-3 py-3 border-t border-slate-800 mt-2">
               {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                        setLanguage(lang.code);
                        setIsOpen(false);
                    }}
                    className={`flex items-center justify-center gap-2 py-2 text-sm rounded border ${language === lang.code ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]' : 'border-slate-700 text-slate-400'}`}
                  >
                    <span>{lang.flag}</span>
                    {lang.code.toUpperCase()}
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};