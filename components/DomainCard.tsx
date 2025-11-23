import React from 'react';
import { Link } from 'react-router-dom';
import { Domain } from '../types';
import { ArrowLeft, ArrowRight, Star, Eye } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { useLanguage } from '../context/LanguageContext';

interface DomainCardProps {
  domain: Domain;
}

export const DomainCard: React.FC<DomainCardProps> = ({ domain }) => {
  const { t, dir } = useLanguage();
  
  const categoryKey = Object.keys(CATEGORIES).find(key => key === domain.category) || 'GENERAL';
  // @ts-ignore
  const categoryData = CATEGORIES[categoryKey] || CATEGORIES.GENERAL;
  const Icon = categoryData.icon;
  
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:border-[#D4AF37]/30 transition-all duration-500 flex flex-col h-full relative transform hover:-translate-y-1">
      {domain.isFeatured && (
        <div className="absolute top-4 left-0 rtl:left-auto rtl:right-0 bg-gradient-to-r from-[#D4AF37] to-[#F3D056] text-[#0f172a] text-[10px] font-extrabold px-3 py-1 rounded-r-md rtl:rounded-l-md rtl:rounded-r-none shadow-md z-10 flex items-center gap-1 uppercase tracking-wider">
          <Star className="w-3 h-3 fill-[#0f172a]" />
          {t('featured')}
        </div>
      )}
      
      <div className="p-8 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${categoryData.color.replace('bg-', 'border-').replace('text-', 'text-').split(' ')[0]} bg-opacity-5`}>
            <Icon className="w-3 h-3" />
            {categoryData.label}
          </span>
          <span className="flex items-center text-slate-400 text-xs gap-1 font-medium">
            <Eye className="w-3 h-3" />
            {domain.views}
          </span>
        </div>
        
        <Link to={`/domain/${domain.id}`} className="block mb-3">
          <h3 className="text-2xl md:text-3xl font-bold text-[#0f172a] group-hover:text-[#D4AF37] transition-colors duration-300 break-all tracking-tight" dir="ltr">
            {domain.name}
          </h3>
        </Link>
        
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 mb-4">
          {domain.description}
        </p>
      </div>

      <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold mb-0.5">{t('price')}</p>
          <p className="text-xl font-bold text-[#0f172a]">{domain.price} {domain.currency}</p>
        </div>
        <Link 
          to={`/domain/${domain.id}`}
          className="inline-flex items-center gap-2 bg-white text-[#0f172a] border border-slate-300 hover:border-[#D4AF37] hover:text-[#D4AF37] px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 shadow-sm hover:shadow-md"
        >
          {t('details')}
          <ArrowIcon className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};