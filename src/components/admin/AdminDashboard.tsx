import React from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { 
  Building2, 
  Users, 
  FileText, 
  Award, 
  CreditCard, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  TrendingUp, 
  Search, 
  ArrowRight, 
  ChevronRight,
  ShieldCheck,
  Download,
  Filter,
  BarChart3
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    applications, 
    permits, 
    users, 
    payments, 
    activityLogs, 
    setActiveView, 
    setSelectedApplicationId 
  } = useApp();

  // Statistics calculation
  const totalApps = applications.length;
  const pendingReviewApps = applications.filter(a => a.status === 'under_review' || a.status === 'paid' || a.status === 'submitted');
  const approvedApps = applications.filter(a => a.status === 'approved' || a.status === 'issued');
  const rejectedApps = applications.filter(a => a.status === 'rejected');

  const totalRevenue = payments.reduce((acc, p) => acc + (p.status === 'completed' ? p.amount : 0), 0);

  // Category breakdown
  const categoryCounts: Record<string, number> = {};
  applications.forEach(a => {
    const cat = a.permitTypeSnapshot?.category || 'B';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Administration Header */}
        <div className="bg-[#0F172A] rounded-xl p-6 sm:p-8 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-slate-800 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-3 border border-slate-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Direction Générale des Transports Terrestres</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Tableau de Bord des Services Instructeurs
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Supervision centrale des demandes, validation administrative des pièces, délivrance des titres sécurisés et suivi financier.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setActiveView('admin_applications')}
              className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Traiter les dossiers ({pendingReviewApps.length})</span>
            </button>

            <button
              onClick={() => setActiveView('admin_statistics')}
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-slate-400" />
              <span>Rapports & Statistiques</span>
            </button>
          </div>
        </div>

        {/* Core KPI Metrics Grid (Exact Polish Pattern) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Demandes</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-900 font-mono">{totalApps}</h3>
            <p className="text-xs text-emerald-600 mt-2 font-medium">+12% vs mois dernier</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">À Instruire / En attente</p>
            <h3 className="text-2xl font-bold mt-1 text-orange-600 font-mono">{pendingReviewApps.length}</h3>
            <p className="text-xs text-orange-600 mt-2 font-medium">Priorité de traitement</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Permis Délivrés</p>
            <h3 className="text-2xl font-bold mt-1 text-emerald-600 font-mono">{permits.length}</h3>
            <p className="text-xs text-emerald-600 mt-2 font-medium">100% signés numériquement</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Recettes Trésor</p>
            <h3 className="text-2xl font-bold mt-1 text-slate-900 font-mono">{totalRevenue.toLocaleString()} <span className="text-xs font-normal">FCFA</span></h3>
            <p className="text-xs text-blue-600 mt-2 font-medium">Paiements sécurisés</p>
          </div>
        </div>

        {/* Middle Section: Recent Applications & Category Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Applications requiring review */}
          <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Dossiers Récents à Instruire
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Vérification des pièces justificatives et validation des épreuves
                </p>
              </div>

              <button
                onClick={() => setActiveView('admin_applications')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 uppercase tracking-wider"
              >
                <span>Voir tout</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <th className="px-4 py-3">N° Dossier</th>
                    <th className="px-4 py-3">Demandeur</th>
                    <th className="px-4 py-3">Catégorie</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {applications.slice(0, 5).map((app) => (
                    <tr 
                      key={app.id}
                      onClick={() => {
                        setSelectedApplicationId(app.id);
                        setActiveView('admin_review');
                      }}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-3 font-mono font-bold text-slate-700">
                        {app.applicationNumber}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">
                          {app.applicant.firstname} {app.applicant.lastname}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {app.processingCenter}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono font-bold text-[10px]">
                          CAT. {app.permitTypeSnapshot.category}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={app.status} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-colors">
                          Examiner
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Breakdown by category & Activity log */}
          <div className="lg:col-span-4 space-y-6">
            {/* Category breakdown card */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Répartition par Catégorie de Permis
              </h3>

              <div className="space-y-3">
                {Object.entries(categoryCounts).map(([cat, count]) => {
                  const percentage = Math.round((count / totalApps) * 100) || 0;
                  return (
                    <div key={cat} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-800">Catégorie {cat}</span>
                        <span className="text-slate-500 font-mono">{count} ({percentage}%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Audit log trail */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Journal d'audit & Activité
              </h3>

              <div className="space-y-2.5">
                {activityLogs.slice(0, 4).map((log) => (
                  <div key={log.id} className="text-xs pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                    <p className="font-semibold text-slate-800">{log.description}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
                      <span>{log.userName}</span>
                      <span className="font-mono">{new Date(log.timestamp).toLocaleTimeString('fr-FR')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

