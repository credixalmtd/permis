import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ChevronRight, 
  FileText, 
  User,
  ArrowUpDown,
  Building2
} from 'lucide-react';
import { ApplicationStatus } from '../../types';

export const AdminApplicationsListView: React.FC = () => {
  const { applications, setSelectedApplicationId, setActiveView, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date_desc' | 'date_asc' | 'name'>('date_desc');

  // Filter and sort logic
  const filteredApplications = applications.filter((app) => {
    const matchesSearch = 
      app.applicationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicant.firstname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicant.lastname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicant.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.processingCenter.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || app.permitTypeSnapshot.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  }).sort((a, b) => {
    if (sortBy === 'date_desc') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === 'date_asc') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sortBy === 'name') return a.applicant.lastname.localeCompare(b.applicant.lastname);
    return 0;
  });

  const handleExportCsv = () => {
    const headers = "Numero,Demandeur,Email,Telephone,Categorie,Statut,Date,Montant\n";
    const rows = filteredApplications.map(a => 
      `"${a.applicationNumber}","${a.applicant.lastname} ${a.applicant.firstname}","${a.applicant.email}","${a.applicant.phone}","${a.permitTypeSnapshot.category}","${a.status}","${a.createdAt}","${a.permitTypeSnapshot.price}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `export_demandes_permis_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('success', 'Export réussi', 'Le fichier CSV a été téléchargé avec succès.');
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Instruction des Demandes de Permis
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Registre officiel des dossiers déposés et vérification des pièces justificatives
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCsv}
              className="px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors flex items-center gap-2 shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Exporter CSV</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Rechercher par N° dossier, nom, ville, centre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Status select */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs font-medium rounded-lg border border-slate-200 focus:outline-none"
              >
                <option value="all">Tous les statuts</option>
                <option value="payment_pending">En attente de paiement</option>
                <option value="paid">Payé (En attente d'instruction)</option>
                <option value="under_review">En cours d'instruction</option>
                <option value="additional_info_required">Complément requis</option>
                <option value="approved">Approuvé</option>
                <option value="issued">Permis délivré</option>
                <option value="rejected">Rejeté</option>
              </select>
            </div>

            {/* Category select */}
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs font-medium rounded-lg border border-slate-200 focus:outline-none"
              >
                <option value="all">Toutes les catégories</option>
                <option value="A">Catégorie A (Motos)</option>
                <option value="B">Catégorie B (Véhicules légers)</option>
                <option value="C">Catégorie C (Poids lourds)</option>
                <option value="D">Catégorie D (Transport commun)</option>
                <option value="PRO">Catégorie Professionnel</option>
              </select>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
              {filteredApplications.length} dossier(s) répertorié(s)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <th className="px-4 py-3">N° Dossier</th>
                  <th className="px-4 py-3">Demandeur</th>
                  <th className="px-4 py-3">Catégorie</th>
                  <th className="px-4 py-3">Centre</th>
                  <th className="px-4 py-3">Pièces</th>
                  <th className="px-4 py-3">Statut</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-mono font-bold text-slate-800">{app.applicationNumber}</div>
                      <div className="text-[10px] text-slate-400">{new Date(app.createdAt).toLocaleDateString('fr-FR')}</div>
                    </td>

                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{app.applicant.firstname} {app.applicant.lastname}</div>
                      <div className="text-[10px] text-slate-400">{app.applicant.phone}</div>
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono font-bold text-[10px]">
                        CAT. {app.permitTypeSnapshot.category}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">{app.permitTypeSnapshot.name}</p>
                    </td>

                    <td className="px-4 py-3 text-slate-600 text-[11px]">
                      {app.processingCenter}
                    </td>

                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                        {app.documents.length} pièce(s)
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <StatusBadge status={app.status} size="sm" />
                    </td>

                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => {
                          setSelectedApplicationId(app.id);
                          setActiveView('admin_review');
                        }}
                        className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-colors inline-flex items-center gap-1"
                      >
                        <span>Instruire</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

