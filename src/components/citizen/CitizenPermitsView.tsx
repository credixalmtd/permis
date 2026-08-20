import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DigitalPermitCard } from './DigitalPermitCard';
import { 
  Award, 
  ShieldCheck, 
  QrCode, 
  Calendar, 
  ChevronRight, 
  RotateCw, 
  FileText,
  AlertCircle,
  Sparkles
} from 'lucide-react';

export const CitizenPermitsView: React.FC = () => {
  const { permits, currentUser, setSelectedPermitId, selectedPermitId, setActiveView, setVerificationQueryId } = useApp();

  const userPermits = permits.filter(p => p.userId === currentUser?.id || currentUser?.role === 'admin');
  const [activePermitId, setActivePermitId] = useState<string>(selectedPermitId || userPermits[0]?.id || '');

  const currentPermit = userPermits.find(p => p.id === activePermitId) || userPermits[0];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[11px] font-mono font-bold uppercase tracking-wider mb-2 border border-emerald-200">
              <Award className="w-3.5 h-3.5 text-emerald-700" />
              <span>Titres Officiels & Numériques</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Mes Permis de Conduire Numériques
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Consultez vos titres certifiés OACI, téléchargez vos justificatifs et contrôlez la validité de vos QR Codes.
            </p>
          </div>
        </div>

        {userPermits.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-slate-200 shadow-sm">
            <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800">Aucun permis délivré pour le moment</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-5">
              Vos permis numériques apparaîtront ici dès que votre dossier aura été instruit et validé par l'administration.
            </p>
            <button
              onClick={() => setActiveView('citizen_new_application')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
            >
              Faire une demande de permis
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Permits Switcher if multiple */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Titres enregistrés ({userPermits.length}) :
              </h3>

              <div className="space-y-2.5">
                {userPermits.map((p) => {
                  const isSelected = p.id === (currentPermit?.id || '');
                  return (
                    <div
                      key={p.id}
                      onClick={() => {
                        setActivePermitId(p.id);
                        setSelectedPermitId(p.id);
                      }}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 rounded bg-[#0F172A] text-white font-mono font-bold text-[10px]">
                          CAT. {p.category}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold text-[10px] border border-emerald-200">
                          {p.status === 'valid' ? 'Valide & Actif' : p.status.toUpperCase()}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-slate-900">{p.permitTypeName}</h4>
                      <p className="text-xs font-mono font-bold text-blue-600 mt-1">{p.permitNumber}</p>

                      <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                        <span>Émis : {new Date(p.issueDate).toLocaleDateString('fr-FR')}</span>
                        <span>Expire : {new Date(p.expiryDate).toLocaleDateString('fr-FR')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Security info box */}
              <div className="bg-white rounded-xl p-4 text-xs text-slate-600 space-y-1.5 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Validité juridique du titre numérique</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Conformément au décret ministériel n°2025-812, le titre numérique certifié QR Code possède la même valeur légale que la carte physique lors des contrôles routiers nationaux.
                </p>
              </div>
            </div>

            {/* Right: Main 3D Card Display & Details */}
            {currentPermit && (
              <div className="lg:col-span-7 bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col items-center">
                <div className="w-full text-center sm:text-left mb-6">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Visualisation Titre Officiel
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    {currentPermit.permitTypeName} — Catégorie {currentPermit.category}
                  </h3>
                </div>

                <div className="w-full flex justify-center mb-6">
                  <DigitalPermitCard permit={currentPermit} />
                </div>

                {/* Additional details table */}
                <div className="w-full bg-slate-50 rounded-lg p-3.5 border border-slate-200 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block mb-0.5 text-[10px] uppercase tracking-wider font-medium">Autorité émettrice</span>
                    <span className="font-semibold text-slate-800">{currentPermit.issuingAuthority}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5 text-[10px] uppercase tracking-wider font-medium">Solde de points</span>
                    <span className="font-bold text-emerald-700 font-mono">{currentPermit.points || 12} / 12 points</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5 text-[10px] uppercase tracking-wider font-medium">Restrictions</span>
                    <span className="font-semibold text-slate-800">{currentPermit.restrictions?.join(', ') || 'Aucune restriction'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-0.5 text-[10px] uppercase tracking-wider font-medium">Signature numérique</span>
                    <span className="font-mono text-[10px] text-slate-600 truncate block">{currentPermit.securityHash}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

