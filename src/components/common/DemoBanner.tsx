import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, UserCheck, Eye, Database, RefreshCw, Sparkles, Terminal } from 'lucide-react';

export const DemoBanner: React.FC = () => {
  const { currentUser, quickLogin, logout, setActiveView, resetToDemoData } = useApp();

  return (
    <aside aria-label="Bandeau de démonstration" className="bg-[#0F172A] text-slate-100 text-xs px-4 py-2 border-b border-slate-700 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: Environment Info */}
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 bg-blue-600 text-white rounded text-[10px] font-mono font-bold tracking-wider uppercase">
            MODE DÉMONSTRATION
          </span>
          <span className="hidden sm:inline text-[11px] text-slate-400 font-medium">
            Portail National des Titres Numériques de Conduite
          </span>
        </div>

        {/* Right: Quick Switchers & Tools */}
        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
          <span className="hidden md:inline text-slate-400 text-[11px] font-medium mr-1">Rôles rapides :</span>
          
          <button
            id="demo-btn-citizen"
            onClick={() => quickLogin('citizen')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
              currentUser?.role === 'citizen'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
            title="Se connecter en tant que Citoyen Démo"
          >
            <UserCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Citoyen</span>
          </button>

          <button
            id="demo-btn-admin"
            onClick={() => quickLogin('admin')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
              currentUser?.role === 'admin'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
            title="Se connecter en tant qu'Administrateur / Instructeur"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Instructeur DGTT</span>
          </button>

          <button
            id="demo-btn-verify"
            onClick={() => setActiveView('public_verification')}
            className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-1.5 transition-all border border-slate-700"
            title="Tester la vérification publique QR Code"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">Vérifier Permis</span>
          </button>

          <button
            id="demo-btn-db-export"
            onClick={() => setActiveView('admin_db_export')}
            className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-1.5 transition-all border border-slate-700"
            title="Schéma MySQL & Export SQL"
          >
            <Database className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">MySQL</span>
          </button>

          <button
            id="demo-btn-reset"
            onClick={() => {
              if (window.confirm('Voulez-vous réinitialiser toutes les données de démonstration ?')) {
                resetToDemoData();
              }
            }}
            className="px-2 py-1 rounded-md text-xs font-semibold bg-slate-800 text-rose-300 hover:bg-rose-950/60 hover:text-rose-200 flex items-center gap-1 transition-all border border-slate-700"
            title="Réinitialiser les données de démo"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden lg:inline">Reset</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

