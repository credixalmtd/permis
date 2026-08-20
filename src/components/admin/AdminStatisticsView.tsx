import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart3, 
  TrendingUp, 
  CreditCard, 
  Award, 
  Users, 
  CheckCircle2, 
  Clock, 
  Building2,
  Calendar,
  Download
} from 'lucide-react';

export const AdminStatisticsView: React.FC = () => {
  const { applications, permits, payments, showToast } = useApp();

  const totalRevenue = payments.reduce((acc, p) => acc + (p.status === 'completed' ? p.amount : 0), 0);
  const totalIssued = permits.length;
  const totalApproved = applications.filter(a => a.status === 'approved' || a.status === 'issued').length;
  const approvalRate = applications.length > 0 ? Math.round((totalApproved / applications.length) * 100) : 100;

  // Regional breakdown
  const regionalDistribution: Record<string, number> = {};
  applications.forEach(a => {
    const center = a.processingCenter.split('—')[0].trim();
    regionalDistribution[center] = (regionalDistribution[center] || 0) + 1;
  });

  // Payment methods breakdown
  const paymentMethodsCounts: Record<string, number> = {};
  payments.forEach(p => {
    paymentMethodsCounts[p.methodLabel] = (paymentMethodsCounts[p.methodLabel] || 0) + p.amount;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-2">
              <BarChart3 className="w-4 h-4 text-blue-700" />
              <span>Rapports & Indicateurs de Performance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Statistiques Administratives & Financières
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Analyse du flux des usagers, répartition des encaissements et délais moyens de délivrance.
            </p>
          </div>

          <button
            onClick={() => showToast('info', 'Export PDF', 'Génération du rapport statistique officiel.')}
            className="px-4 py-2.5 rounded-xl bg-blue-900 text-white hover:bg-blue-800 text-xs font-bold transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Télécharger le bilan officiel</span>
          </button>
        </div>

        {/* Highlight KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 block">Recettes Totales</span>
            <span className="text-2xl font-black text-slate-900 font-mono mt-1 block">
              {totalRevenue.toLocaleString()} FCFA
            </span>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">100% collecté</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 block">Taux d'approbation</span>
            <span className="text-2xl font-black text-emerald-600 font-mono mt-1 block">
              {approvalRate}%
            </span>
            <span className="text-[10px] text-slate-400 mt-1 inline-block">Conformité des dossiers</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 block">Délai moyen d'instruction</span>
            <span className="text-2xl font-black text-blue-900 font-mono mt-1 block">
              48 heures
            </span>
            <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">Objectif &lt; 72h respecté</span>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <span className="text-xs font-semibold text-slate-500 block">Permis Actifs Délivrés</span>
            <span className="text-2xl font-black text-indigo-900 font-mono mt-1 block">
              {totalIssued}
            </span>
            <span className="text-[10px] text-slate-400 mt-1 inline-block">Avec QR Code officiel</span>
          </div>
        </div>

        {/* Charts & Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue by Payment Method */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-blue-700" />
              <span>Répartition des Encaissements par Canal</span>
            </h3>

            <div className="space-y-4">
              {Object.entries(paymentMethodsCounts).map(([method, amount]) => {
                const pct = totalRevenue > 0 ? Math.round((amount / totalRevenue) * 100) : 0;
                return (
                  <div key={method} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{method}</span>
                      <span className="font-mono text-blue-950">{amount.toLocaleString()} FCFA ({pct}%)</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-700 to-indigo-600 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Regional Throughput */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-700" />
              <span>Volume des Demandes par Centre Régional</span>
            </h3>

            <div className="space-y-4">
              {Object.entries(regionalDistribution).map(([center, count]) => {
                const pct = Math.round((count / applications.length) * 100) || 0;
                return (
                  <div key={center} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{center}</span>
                      <span className="font-mono text-slate-600">{count} dossiers ({pct}%)</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
