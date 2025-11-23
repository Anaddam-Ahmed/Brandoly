import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Brandoly.store</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {t('footerDesc')}
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">{t('home')}</a></li>
              <li><a href="#domains" className="hover:text-white transition-colors">{t('domains')}</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">{t('contact')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">{t('guarantees')}</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>✓ {t('secureTransfer')}</li>
              <li>✓ {t('price')} Competitive</li>
              <li>✓ {t('fastSupport')}</li>
              <li>✓ Escrow / Dan / Sedo</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Brandoly.store. {t('rights')}
        </div>
      </div>
    </footer>
  );
};
