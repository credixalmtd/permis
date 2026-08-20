import React from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { DigitalPermitCard } from './DigitalPermitCard';
import { 
  FilePlus, 
  Award, 
  Clock, 
  CheckCircle2, 
  CreditCard, 
  ArrowRight, 
  ChevronRight, 
  FileText, 
  ShieldCheck, 
  User, 
  Sparkles,
  AlertCircle
} from 'lucide-react';

export const CitizenDashboard: React.FC = () => {
  const { 
    currentUser, 
    applications, 
    permits, 
    setActiveView, 
    setSelectedApplicationId,
    setSelectedPermitId 
  } = useApp();

  // Filter for citizen's items
  const userApplications = applications.filter(a => a.userId === currentUser?.id || currentUser?.role === 'admin');
  const userPermits = permits.filter(p => p.userId === currentUser?.id || currentUser?.role === 'admin');

  const pendingApps = userApplications.filter(a => a.status !== 'issued' && a.status !== 'rejected');
  const approvedPermits = userPermits.filter(p => p.status === 'valid');

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Welcome Header */}
        <div className="bg-[#0F172A] rounded-xl p-6 sm:p-8 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-slate-800 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-3 border border-slate-700">
              <User className="w-3.5 h-3.5" />
              <span>Espace Usager Vérifié</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Bonjour, {currentUser?.firstname} {currentUser?.lastname}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Portail sécurisé des titres de conduite. Déposez vos dossiers, suivez leur avancement et accédez à vos permis officiels.
            </p>
          </div>

          <button
            onClick={() => setActiveView('citizen_new_application')}
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2 shrink-0 group"
          >
            <FilePlus className="w-4 h-4" />
            <span>Nouvelle demande de permis</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Quick KPI Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Dossiers créés</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-900 font-mono">{userApplications.length}</h3>
            <p className="text-xs text-blue-600 mt-2 font-medium">Historique complet</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">En cours d'instruction</p>
            <h3 className="text-2xl font-bold mt-1 text-orange-600 font-mono">{pendingApps.length}</h3>
            <p className="text-xs text-orange-600 mt-2 font-medium">Traitement actif</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Permis actifs</p>
            <h3 className="text-2xl font-bold mt-1 text-emerald-600 font-mono">{approvedPermits.length}</h3>
            <p className="text-xs text-emerald-600 mt-2 font-medium">Titres certifiés OACI</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Solde de points</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-900 font-mono">12 / 12</h3>
            <p className="text-xs text-emerald-600 mt-2 font-medium">Capital intact</p>
          </div>
        </div>

        {/* Highlighted Digital Permit Card if user has one */}
        {userPermits.length > 0 && (
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                  Titre de Conduite Officiel
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-2">
                  Permis Numérique Sécurisé
                </h3>
              </div>

              <button
                onClick={() => setActiveView('citizen_permits')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 uppercase tracking-wider"
              >
                <span>Mes titres</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex justify-center">
              <DigitalPermitCard permit={userPermits[0]} />
            </div>
          </div>
        )}

        {/* Applications List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Mes Demandes & Dossiers
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Suivez en temps réel l'avancement de vos démarches administratives
              </p>
            </div>

            <button
              onClick={() => setActiveView('citizen_new_application')}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <FilePlus className="w-3.5 h-3.5" />
              <span>Nouveau dossier</span>
            </button>
          </div>

          {userApplications.length === 0 ? (
            <div className="text-center py-12 px-4">
              <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <h4 className="text-sm font-bold text-slate-700">Aucun dossier en cours</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Effectuez dès maintenant votre première demande de permis de conduire en quelques minutes.
              </p>
              <button
                onClick={() => setActiveView('citizen_new_application')}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-xs hover:bg-blue-700 transition-colors"
              >
                Commencer une démarche
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <th className="px-4 py-3">N° Dossier</th>
                    <th className="px-4 py-3">Catégorie</th>
                    <th className="px-4 py-3">Centre</th>
                    <th className="px-4 py-3">Frais</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3 text-right">Détails</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {userApplications.map((app) => (
                    <tr 
                      key={app.id}
                      onClick={() => {
                        setSelectedApplicationId(app.id);
                        setActiveView('citizen_application_detail');
                      }}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-3">
                        <div className="font-mono font-bold text-slate-800">{app.applicationNumber}</div>
                        <div className="text-[10px] text-slate-400">{new Date(app.createdAt).toLocaleDateString('fr-FR')}</div>
                      </td>

                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono font-bold text-[10px]">
                          CAT. {app.permitTypeSnapshot.category}
                        </span>
                        <div className="text-[11px] text-slate-600 mt-0.5">{app.permitTypeSnapshot.name}</div>
                      </td>

                      <td className="px-4 py-3 text-slate-600 text-[11px]">
                        {app.processingCenter}
                      </td>

                      <td className="px-4 py-3 font-mono font-semibold text-slate-900">
                        {app.permitTypeSnapshot.price.toLocaleString()} FCFA
                      </td>

                      <td className="px-4 py-3">
                        <StatusBadge status={app.status} size="sm" />
                      </td>

                      <td className="px-4 py-3 text-right">
                        <button className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors inline-flex items-center gap-1">
                          <span>Consulter</span>
                          <ChevronRight className="w-3 h-3 text-slate-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

