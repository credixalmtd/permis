import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Users, 
  Search, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  Award,
  Sparkles
} from 'lucide-react';
import { UserRole } from '../../types';

export const AdminUsersManagementView: React.FC = () => {
  const { users, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.firstname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.lastname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.phone.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-2">
              <Users className="w-4 h-4 text-blue-700" />
              <span>Répertoire des Utilisateurs</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Gestion des Comptes & Droits d'Accès
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Liste des citoyens enregistrés et des agents instructeurs du Ministère des Transports.
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, email, téléphone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setRoleFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                roleFilter === 'all'
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Tous ({users.length})
            </button>
            <button
              onClick={() => setRoleFilter('citizen')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                roleFilter === 'citizen'
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Citoyens ({users.filter(u => u.role === 'citizen').length})
            </button>
            <button
              onClick={() => setRoleFilter('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                roleFilter === 'admin'
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Administrateurs ({users.filter(u => u.role === 'admin').length})
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-400 uppercase text-[10px] font-bold border-b border-slate-200">
                  <th className="pb-3 font-semibold">Utilisateur</th>
                  <th className="pb-3 font-semibold">Contact</th>
                  <th className="pb-3 font-semibold">Ville & Résidence</th>
                  <th className="pb-3 font-semibold">Rôle & Droits</th>
                  <th className="pb-3 font-semibold">Inscription</th>
                  <th className="pb-3 font-semibold text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={u.firstname}
                          className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-slate-900">{u.firstname} {u.lastname}</p>
                          <p className="text-[10px] text-slate-400 font-mono">ID: {u.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4">
                      <p className="text-slate-800">{u.email}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{u.phone}</p>
                    </td>

                    <td className="py-4 text-slate-600">
                      <p>{u.city}, {u.country}</p>
                      <p className="text-[10px] text-slate-400 truncate max-w-xs">{u.address}</p>
                    </td>

                    <td className="py-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        u.role === 'admin'
                          ? 'bg-purple-100 text-purple-900 border border-purple-200'
                          : 'bg-blue-100 text-blue-900 border border-blue-200'
                      }`}>
                        {u.role === 'admin' ? 'AGENT INSTRUCTEUR (ADMIN)' : 'CITOYEN USAGER'}
                      </span>
                    </td>

                    <td className="py-4 text-slate-500 font-mono text-[11px]">
                      {new Date(u.createdAt).toLocaleDateString('fr-FR')}
                    </td>

                    <td className="py-4 text-right">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Actif
                      </span>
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
