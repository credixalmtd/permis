import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  ArrowRight, 
  QrCode, 
  CreditCard, 
  FileCheck2, 
  CheckCircle2, 
  Search, 
  Users, 
  Clock, 
  Sparkles,
  Car,
  Bike,
  Truck,
  Bus,
  FileText,
  Lock,
  ChevronRight,
  Award
} from 'lucide-react';

export const HomeView: React.FC = () => {
  const { setActiveView, setVerificationQueryId, permitTypes, quickLogin } = useApp();
  const [quickVerifyInput, setQuickVerifyInput] = useState('');

  const handleQuickVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickVerifyInput.trim()) {
      setVerificationQueryId(quickVerifyInput.trim().toUpperCase());
      setActiveView('public_verification');
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B]">
      {/* Hero Banner */}
      <section className="relative bg-[#0F172A] text-white pt-14 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-800">
        <div className="relative max-w-5xl mx-auto text-center">
          {/* Official badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Service Officiel du Ministère des Transports Terrestres</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
            PERMIS DIGITAL
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Effectuez votre demande de permis simplement, rapidement et en ligne. Suivez votre dossier en temps réel et obtenez votre titre officiel avec QR Code certifié.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto mb-10">
            <button
              id="hero-btn-apply"
              onClick={() => quickLogin('citizen')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Faire une demande</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              id="hero-btn-login"
              onClick={() => setActiveView('login')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <span>Se connecter</span>
            </button>

            <button
              id="hero-btn-verify"
              onClick={() => setActiveView('public_verification')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <QrCode className="w-3.5 h-3.5 text-blue-400" />
              <span>Vérifier un permis</span>
            </button>
          </div>

          {/* Instant Quick Verify Bar */}
          <div className="max-w-2xl mx-auto bg-white p-2 rounded-xl shadow-md border border-slate-200 text-slate-800">
            <form onSubmit={handleQuickVerifySubmit} className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Saisissez un N° de permis (ex: PD-2026-000125)..."
                  value={quickVerifyInput}
                  onChange={(e) => setQuickVerifyInput(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-900 placeholder:text-slate-400 rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-blue-600 border border-slate-200 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-colors shrink-0 flex items-center justify-center gap-1.5 shadow-xs"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Vérifier l'authenticité</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Key Guarantees Bar */}
      <section className="bg-white border-b border-slate-200 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 mx-auto mb-2 rounded bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-xs mb-0.5">100% En Ligne</h4>
            <p className="text-[11px] text-slate-500">Zéro déplacement inutile, 24h/24</p>
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 mx-auto mb-2 rounded bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
              <QrCode className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-xs mb-0.5">QR Code Sécurisé</h4>
            <p className="text-[11px] text-slate-500">Titre infalsifiable vérifiable en un scan</p>
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 mx-auto mb-2 rounded bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
              <CreditCard className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-xs mb-0.5">Paiement Multi-Canal</h4>
            <p className="text-[11px] text-slate-500">Mobile Money & Carte bancaire</p>
          </div>

          <div className="p-3 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 mx-auto mb-2 rounded bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-200">
              <Clock className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-slate-900 text-xs mb-0.5">Suivi en Temps Réel</h4>
            <p className="text-[11px] text-slate-500">Notifications SMS & email en direct</p>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
            Parcours Usager Simplifié
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2 mb-2">
            Comment ça fonctionne ?
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Obtenez votre titre de permis officiel en 6 étapes simples et transparentes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              step: '1',
              title: 'Créer un compte',
              desc: 'Enregistrez-vous en 2 minutes avec vos informations d’état civil certifiées.',
              icon: Users,
              color: 'text-blue-600 bg-blue-50 border-blue-200'
            },
            {
              step: '2',
              title: 'Remplir sa demande',
              desc: 'Sélectionnez la catégorie (A, B, C, D, Pro ou renouvellement) et votre centre de rattachement.',
              icon: FileText,
              color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
            },
            {
              step: '3',
              title: 'Télécharger ses documents',
              desc: 'Déposez votre photo d’identité, CNI et certificat médical scannés.',
              icon: FileCheck2,
              color: 'text-teal-600 bg-teal-50 border-teal-200'
            },
            {
              step: '4',
              title: 'Effectuer le paiement',
              desc: 'Réglez vos frais de dossier en toute sécurité via Mobile Money ou Carte Bancaire.',
              icon: CreditCard,
              color: 'text-amber-600 bg-amber-50 border-amber-200'
            },
            {
              step: '5',
              title: 'Suivre le traitement',
              desc: 'Les services instructeurs examinent la conformité de vos pièces sous 48 à 72 heures.',
              icon: Clock,
              color: 'text-purple-600 bg-purple-50 border-purple-200'
            },
            {
              step: '6',
              title: 'Recevoir son permis',
              desc: 'Téléchargez immédiatement votre permis numérique sécurisé avec QR Code officiel.',
              icon: Award,
              color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
            }
          ].map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-slate-300 transition-all relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${item.color}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <span className="text-xl font-bold text-slate-300 font-mono">
                  0{item.step}
                </span>
              </div>
              <h3 className="text-xs font-bold text-slate-900 mb-1">{item.title}</h3>
              <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => setActiveView('how_it_works')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100/80 px-4 py-2 rounded-lg transition-colors border border-blue-200"
          >
            <span>Consulter le guide complet des formalités</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Featured Permit Types Section */}
      <section className="bg-slate-200/50 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded">
                Catalogue Officiel
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                Types de permis disponibles
              </h2>
              <p className="text-slate-600 text-xs mt-0.5">
                Tarifs réglementés et délais d'instruction moyens
              </p>
            </div>

            <button
              onClick={() => setActiveView('permit_types')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              <span>Voir toutes les catégories</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {permitTypes.slice(0, 3).map((pt) => (
              <div
                key={pt.id}
                className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="px-2 py-0.5 rounded bg-[#0F172A] text-white font-mono font-bold text-[10px]">
                      CAT. {pt.category}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {pt.estimatedDays} jours ouvrés
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 mb-1">{pt.name}</h3>
                  <p className="text-[11px] text-slate-600 leading-relaxed mb-3 line-clamp-2">
                    {pt.description}
                  </p>

                  <div className="space-y-1 mb-4 text-[11px] text-slate-700">
                    <p className="font-semibold text-slate-900 text-xs">Documents principaux :</p>
                    {pt.requiredDocuments.slice(0, 2).map((doc, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-slate-600">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono font-semibold block">Frais officiels</span>
                    <p className="text-sm font-bold text-slate-900 font-mono">
                      {pt.price.toLocaleString()} {pt.currency}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      quickLogin('citizen');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors flex items-center gap-1 shadow-xs"
                  >
                    <span>Postuler</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Banner */}
      <footer className="bg-[#0F172A] text-slate-400 py-8 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-white font-bold text-xs">PERMIS DIGITAL</p>
              <p className="text-[11px] text-slate-400">Plateforme officielle de délivrance des titres de conduite</p>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 space-y-0.5">
            <p>© 2026 Ministère des Transports Terrestres — Tous droits réservés.</p>
            <p className="text-amber-400 font-mono">Prototype institutionnel — Données simulées</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

