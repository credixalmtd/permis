import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Car, 
  Bike, 
  Truck, 
  Bus, 
  Briefcase, 
  RefreshCw, 
  Globe, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  CreditCard,
  FileText,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const PermitTypesSection: React.FC = () => {
  const { permitTypes, quickLogin } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Toutes les catégories' },
    { id: 'B', label: 'Permis B (Voitures)' },
    { id: 'A', label: 'Permis A (Motos)' },
    { id: 'C', label: 'Permis C (Poids Lourds)' },
    { id: 'D', label: 'Permis D (Transports)' },
    { id: 'PRO', label: 'Permis Professionnel' },
    { id: 'RENOUV', label: 'Renouvellement' },
    { id: 'TEMP', label: 'Permis Temporaire' }
  ];

  const filteredTypes = selectedCategory === 'all'
    ? permitTypes
    : permitTypes.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'A': return Bike;
      case 'B': return Car;
      case 'C': return Truck;
      case 'D': return Bus;
      case 'PRO': return Briefcase;
      case 'RENOUV': return RefreshCw;
      case 'TEMP': return Globe;
      default: return Car;
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 text-xs font-mono font-bold mb-2 border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>NOMENCLATURE OFFICIELLE DES TITRES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Catalogue des Permis & Tarifs Réglementés
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Consultez les conditions d’éligibilité, les pièces requises et les frais légaux applicables à chaque catégorie de titre.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 mb-6 gap-1.5 no-scrollbar">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === c.id
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid of Permit Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTypes.map((pt) => {
            const Icon = getCategoryIcon(pt.category);
            return (
              <div
                key={pt.id}
                className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-100">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#0F172A] text-white font-mono font-bold text-[10px]">
                      CATÉGORIE {pt.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-1">{pt.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {pt.description}
                  </p>

                  {/* Conditions */}
                  <div className="mb-3">
                    <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-blue-600" />
                      <span>Conditions d’éligibilité</span>
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {pt.conditions.map((c, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-blue-500 font-bold">•</span>
                          <span className="text-[11px]">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Required Documents */}
                  <div className="mb-4">
                    <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <FileText className="w-3 h-3 text-emerald-600" />
                      <span>Pièces à fournir</span>
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-600">
                      {pt.requiredDocuments.map((d, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-[11px]">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: Metadata & Button */}
                <div className="pt-3.5 border-t border-slate-100">
                  <div className="grid grid-cols-2 gap-1.5 mb-3 text-[11px] text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>Validité : <strong className="text-slate-700">{pt.validityYears} ans</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>Délai : <strong className="text-slate-700">~{pt.estimatedDays} jours</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Droits légaux</span>
                      <p className="text-base font-bold text-slate-900 font-mono">
                        {pt.price.toLocaleString()} {pt.currency}
                      </p>
                    </div>

                    <button
                      onClick={() => quickLogin('citizen')}
                      className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs flex items-center gap-1.5"
                    >
                      <span>Demander</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

