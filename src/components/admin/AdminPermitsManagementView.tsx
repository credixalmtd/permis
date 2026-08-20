import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Award, 
  Search, 
  ShieldCheck, 
  QrCode, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ExternalLink,
  Plus,
  Minus,
  RotateCw,
  Building2,
  Calendar
} from 'lucide-react';
import { DigitalPermit } from '../../types';

export const AdminPermitsManagementView: React.FC = () => {
  const { permits, updatePermitStatus, updatePermitPoints, setVerificationQueryId, setActiveView, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPermit, setSelectedPermit] = useState<DigitalPermit | null>(permits[0] || null);

  const filteredPermits = permits.filter(p => 
    p.permitNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.holderFirstname.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.holderLastname.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleTestQr = (permitNum: string) => {
    setVerificationQueryId(permitNum);
    setActiveView('public_verification');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-2">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span>Registre National des Titres Sécurisés</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Gestion du Registre des Permis Numériques
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Contrôle du cycle de vie des permis, gestion du capital de points et vérification cryptographique.
            </p>
          </div>
        </div>

        {/* Search & Stats Bar */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher par N° de permis, nom du titulaire, catégorie..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs font-mono rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-600 shrink-0">
            <span>Total titres enregistrés :</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-900 rounded-lg font-mono">
              {permits.length}
            </span>
          </div>
        </div>

        {/* 2-Column Registry Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Permits Table */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm overflow-hidden space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Titres répertoriés ({filteredPermits.length})
            </h3>

            <div className="divide-y divide-slate-100 overflow-hidden">
              {filteredPermits.map((p) => {
                const isSelected = selectedPermit?.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPermit(p)}
                    className={`py-3.5 px-3 rounded-2xl cursor-pointer transition-all flex items-center justify-between gap-3 ${
                      isSelected ? 'bg-blue-50/80 border border-blue-200' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.holderPhoto}
                        alt={p.holderFirstname}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs text-blue-950">{p.permitNumber}</span>
                          <span className="px-2 py-0.2 rounded bg-blue-900 text-white font-mono text-[10px] font-bold">
                            CAT. {p.category}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-900 mt-0.5">
                          {p.holderFirstname} {p.holderLastname}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold block mb-1 ${
                        p.status === 'valid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.status === 'suspended'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        {p.status.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-slate-500 font-bold">
                        {p.points || 12}/12 pts
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Permit Inspector & Point Manager */}
          {selectedPermit && (
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Fiche Titre Central</span>
                    <h3 className="text-lg font-black text-slate-900">{selectedPermit.permitNumber}</h3>
                  </div>

                  <button
                    onClick={() => handleTestQr(selectedPermit.permitNumber)}
                    className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5 transition-colors border border-blue-200"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Contrôle QR</span>
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={selectedPermit.holderPhoto}
                    alt={selectedPermit.holderFirstname}
                    className="w-16 h-20 rounded-2xl object-cover ring-2 ring-blue-900/20 shadow-xs shrink-0"
                  />
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-slate-900 text-sm">
                      {selectedPermit.holderFirstname} {selectedPermit.holderLastname}
                    </p>
                    <p className="text-slate-600">Né(e) le {selectedPermit.holderBirthDate}</p>
                    <p className="text-slate-600">{selectedPermit.permitTypeName}</p>
                    <p className="text-slate-400 font-mono text-[10px] truncate max-w-[200px]">{selectedPermit.securityHash}</p>
                  </div>
                </div>

                {/* Point Management tool */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-slate-700 block">Gestion du Capital de Points Permis :</span>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-blue-950 font-mono">
                      {selectedPermit.points || 12} / 12 points
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updatePermitPoints(selectedPermit.id, -2)}
                        className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 text-xs font-bold flex items-center gap-1"
                        title="Retirer 2 points suite à infraction"
                      >
                        <Minus className="w-3.5 h-3.5" />
                        <span>-2 pts (Infraction)</span>
                      </button>
                      <button
                        onClick={() => updatePermitPoints(selectedPermit.id, 2)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold flex items-center gap-1"
                        title="Restituer 2 points"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+2 pts</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Status Switcher */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Statut juridique du titre :
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                    <button
                      onClick={() => updatePermitStatus(selectedPermit.id, 'valid')}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        selectedPermit.status === 'valid'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Valide
                    </button>
                    <button
                      onClick={() => updatePermitStatus(selectedPermit.id, 'suspended')}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        selectedPermit.status === 'suspended'
                          ? 'bg-amber-600 text-white border-amber-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Suspendu
                    </button>
                    <button
                      onClick={() => updatePermitStatus(selectedPermit.id, 'revoked')}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        selectedPermit.status === 'revoked'
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Révoqué
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
