import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Search, 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  Award, 
  Building2, 
  User, 
  Lock, 
  ExternalLink,
  Camera,
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { DigitalPermit } from '../../types';

export const PublicVerificationView: React.FC = () => {
  const { permits, verificationQueryId, setVerificationQueryId } = useApp();
  const [searchInput, setSearchInput] = useState(verificationQueryId || 'PD-2026-000125');
  const [verifiedPermit, setVerifiedPermit] = useState<DigitalPermit | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const performSearch = (query: string) => {
    const cleanQuery = query.trim().toUpperCase();
    setHasSearched(true);
    const found = permits.find(p => p.permitNumber.toUpperCase() === cleanQuery);
    setVerifiedPermit(found || null);
  };

  useEffect(() => {
    if (verificationQueryId) {
      setSearchInput(verificationQueryId);
      performSearch(verificationQueryId);
    }
  }, [verificationQueryId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput) {
      performSearch(searchInput);
    }
  };

  const handleSimulateScan = (samplePermitNumber: string) => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setSearchInput(samplePermitNumber);
      setVerificationQueryId(samplePermitNumber);
      performSearch(samplePermitNumber);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 text-xs font-mono font-bold mb-2 border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>PORTAIL PUBLIC D’AUTHENTIFICATION DES TITRES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Vérification de Permis en Ligne
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Contrôlez l'authenticité d'un permis de conduire ou d'un titre professionnel délivré par la Direction Générale des Transports Terrestres.
          </p>
        </div>

        {/* Search & Scanner Box */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-8">
          <form onSubmit={handleSearchSubmit} className="space-y-3">
            <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              Numéro de Permis officiel (format PD-AAAA-XXXXXX) :
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Ex: PD-2026-000125"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value.toUpperCase())}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 focus:bg-white text-slate-900 placeholder:text-slate-400 font-mono text-sm font-bold rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors uppercase"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-xs rounded-lg transition-colors shadow-xs flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Vérifier</span>
              </button>
            </div>
          </form>

          {/* Quick Demo Permits Picker */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-500 text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Titres d'exemple à tester :
            </span>
            <div className="flex flex-wrap gap-1.5">
              {permits.slice(0, 4).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSimulateScan(p.permitNumber)}
                  className="px-2 py-0.5 rounded bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-mono text-[11px] font-semibold border border-slate-200 transition-colors"
                >
                  {p.permitNumber} ({p.holderFirstname})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scan In Progress Loader */}
        {isScanning && (
          <div className="bg-white rounded-xl p-10 text-center border border-slate-200 shadow-sm mb-8 animate-pulse">
            <Camera className="w-10 h-10 text-blue-600 mx-auto mb-2 animate-bounce" />
            <h3 className="text-sm font-bold text-slate-800">Interrogation du registre central...</h3>
            <p className="text-xs text-slate-500 mt-0.5">Validation cryptographique de la signature électronique</p>
          </div>
        )}

        {/* Search Result */}
        {!isScanning && hasSearched && verifiedPermit && (
          <div className="bg-white rounded-xl border border-emerald-500 shadow-md overflow-hidden">
            {/* Success Banner */}
            <div className="bg-[#0F172A] text-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800">
              <div className="flex items-center gap-3.5 text-center sm:text-left">
                <div className="w-10 h-10 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-900/50 text-emerald-300 text-[10px] font-mono font-bold uppercase mb-0.5 border border-emerald-700/50">
                    Authentification Certifiée
                  </div>
                  <h2 className="text-base sm:text-lg font-bold tracking-tight">
                    PERMIS AUTHENTIQUE ✅
                  </h2>
                  <p className="text-xs text-slate-400">
                    Titre officiel répertorié au Registre National des Permis de Conduire
                  </p>
                </div>
              </div>

              <div className="text-center sm:text-right bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                <span className="text-[10px] font-mono uppercase text-slate-400 block">Horodatage</span>
                <span className="text-xs font-mono font-bold text-slate-200">{new Date().toLocaleString()}</span>
              </div>
            </div>

            {/* Permit Official Details Card */}
            <div className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row items-center gap-5 pb-5 border-b border-slate-100">
                <img
                  src={verifiedPermit.holderPhoto}
                  alt={verifiedPermit.holderFirstname}
                  className="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0 shadow-xs"
                />

                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400 tracking-wider">
                    Titulaire du titre
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {verifiedPermit.holderFirstname} {verifiedPermit.holderLastname}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 mt-0.5">
                    {verifiedPermit.permitTypeName}
                  </p>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mt-2.5">
                    <span className="px-2 py-0.5 rounded bg-[#0F172A] text-white font-mono font-bold text-[10px]">
                      CATÉGORIE {verifiedPermit.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold text-[10px] border border-emerald-200">
                      STATUT : {verifiedPermit.status.toUpperCase()}
                    </span>
                    {verifiedPermit.bloodGroup && (
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-800 font-bold text-[10px] border border-rose-200">
                        Groupe {verifiedPermit.bloodGroup}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-mono uppercase block mb-0.5">N° de Permis</span>
                  <span className="text-sm font-bold text-slate-900 font-mono">
                    {verifiedPermit.permitNumber}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-mono uppercase block mb-0.5">Date de délivrance</span>
                  <span className="text-xs font-semibold text-slate-800">
                    {new Date(verifiedPermit.issueDate).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-mono uppercase block mb-0.5">Date d'expiration</span>
                  <span className="text-xs font-semibold text-slate-800">
                    {new Date(verifiedPermit.expiryDate).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 sm:col-span-2">
                  <span className="text-slate-400 text-[10px] font-mono uppercase block mb-0.5">Autorité de délivrance</span>
                  <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    {verifiedPermit.issuingAuthority}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-mono uppercase block mb-0.5">Empreinte Cryptographique</span>
                  <span className="text-[10px] font-mono text-slate-600 truncate block">
                    {verifiedPermit.securityHash}
                  </span>
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-slate-700 text-xs flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  <strong>Protection des données citoyennes (Conformité RGPD / ARTCI) :</strong> Conformément à la législation sur la protection de la vie privée, les coordonnées personnelles sensibles (numéro de téléphone, adresse exacte, NNI) ne sont pas divulguées sur cette interface publique de contrôle.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Not Found Alert */}
        {!isScanning && hasSearched && !verifiedPermit && (
          <div className="bg-white rounded-xl border border-rose-300 p-6 text-center shadow-xs">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3 border border-rose-200">
              <XCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-rose-900 mb-1">
              Permis non répertorié ou invalide ❌
            </h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed mb-4">
              Aucun titre correspondant au numéro <strong className="font-mono text-slate-900">{searchInput}</strong> n'a été trouvé dans le registre central officiel.
            </p>
            <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg max-w-lg mx-auto border border-slate-200">
              <p className="font-semibold text-slate-700 mb-0.5 text-xs">Conseils de vérification :</p>
              <p className="text-[11px]">Vérifiez l'orthographe du numéro ou contactez les services d’instruction si vous pensez qu'il s'agit d'une anomalie.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

