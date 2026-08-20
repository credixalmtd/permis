import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { NotificationBell } from './NotificationBell';
import { 
  ShieldCheck, 
  User, 
  LogIn, 
  LogOut, 
  Menu, 
  X, 
  FileText, 
  PlusCircle, 
  Award, 
  CreditCard, 
  Search, 
  BarChart3, 
  Users, 
  Layers, 
  Settings, 
  Database,
  ChevronRight
} from 'lucide-react';
import { ActiveView } from '../../types';

export const Navbar: React.FC = () => {
  const { currentUser, activeView, setActiveView, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-8 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group"
            onClick={() => handleNav(currentUser ? (currentUser.role === 'admin' ? 'admin_dashboard' : 'citizen_dashboard') : 'home')}
          >
            <div className="w-10 h-10 rounded-xl bg-[#0F172A] flex items-center justify-center text-white shadow-xs group-hover:bg-blue-600 transition-colors">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black tracking-tight text-slate-900 text-lg sm:text-xl font-mono">
                  PERMIS DIGITAL
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">
                  GOV.CI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Direction Générale des Transports Terrestres & Sécurité Routière
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {!currentUser ? (
              // Public Navigation
              <>
                <button
                  id="nav-home"
                  onClick={() => handleNav('home')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'home' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Accueil
                </button>
                <button
                  id="nav-how-it-works"
                  onClick={() => handleNav('how_it_works')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'how_it_works' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Comment ça marche ?
                </button>
                <button
                  id="nav-permit-types"
                  onClick={() => handleNav('permit_types')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'permit_types' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Types de permis
                </button>
                <button
                  id="nav-verify"
                  onClick={() => handleNav('public_verification')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                    activeView === 'public_verification' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Search className="w-3.5 h-3.5 text-blue-600" />
                  Vérifier un permis
                </button>
              </>
            ) : currentUser.role === 'citizen' ? (
              // Citizen Navigation
              <>
                <button
                  id="nav-citizen-dash"
                  onClick={() => handleNav('citizen_dashboard')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'citizen_dashboard' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Tableau de bord
                </button>
                <button
                  id="nav-citizen-new-app"
                  onClick={() => handleNav('citizen_new_application')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                    activeView === 'citizen_new_application' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <PlusCircle className="w-3.5 h-3.5 text-blue-600" />
                  Nouvelle demande
                </button>
                <button
                  id="nav-citizen-permits"
                  onClick={() => handleNav('citizen_permits')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors ${
                    activeView === 'citizen_permits' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Award className="w-3.5 h-3.5 text-emerald-600" />
                  Mes Permis
                </button>
                <button
                  id="nav-citizen-payments"
                  onClick={() => handleNav('citizen_payments')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'citizen_payments' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Paiements
                </button>
                <button
                  id="nav-citizen-docs"
                  onClick={() => handleNav('citizen_documents')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'citizen_documents' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Documents
                </button>
              </>
            ) : (
              // Admin Navigation
              <>
                <button
                  id="nav-admin-dash"
                  onClick={() => handleNav('admin_dashboard')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'admin_dashboard' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Vue d'ensemble
                </button>
                <button
                  id="nav-admin-apps"
                  onClick={() => handleNav('admin_applications')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'admin_applications' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Demandes
                </button>
                <button
                  id="nav-admin-permits"
                  onClick={() => handleNav('admin_permits')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'admin_permits' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Permis délivrés
                </button>
                <button
                  id="nav-admin-citizens"
                  onClick={() => handleNav('admin_citizens')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'admin_citizens' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Citoyens & Utilisateurs
                </button>
                <button
                  id="nav-admin-logs"
                  onClick={() => handleNav('admin_logs')}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${
                    activeView === 'admin_logs' ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  Journal d'audit
                </button>
              </>
            )}
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-3">
            {currentUser && <NotificationBell />}

            {!currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  id="btn-login-header"
                  onClick={() => handleNav('login')}
                  className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Connexion</span>
                </button>
                <button
                  id="btn-register-header"
                  onClick={() => handleNav('register')}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-all flex items-center gap-1.5"
                >
                  <span>Créer un compte</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                    {currentUser.firstname.charAt(0)}{currentUser.lastname.charAt(0)}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-semibold text-slate-800 leading-tight">
                      {currentUser.firstname} {currentUser.lastname}
                    </p>
                    <p className="text-[10px] text-slate-400 capitalize">
                      {currentUser.role === 'admin' ? 'Instructeur DGTT' : 'Citoyen'}
                    </p>
                  </div>
                </div>

                <button
                  id="btn-logout"
                  onClick={logout}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Se déconnecter"
                  aria-label="Se déconnecter"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200">
          {!currentUser ? (
            <>
              <button
                onClick={() => handleNav('home')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Accueil
              </button>
              <button
                onClick={() => handleNav('how_it_works')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Comment ça marche ?
              </button>
              <button
                onClick={() => handleNav('permit_types')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Types de permis
              </button>
              <button
                onClick={() => handleNav('public_verification')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-blue-600 bg-blue-50"
              >
                Vérifier un permis
              </button>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => handleNav('login')}
                  className="w-full text-center py-2.5 rounded-lg border border-slate-200 text-xs font-bold uppercase text-slate-700"
                >
                  Connexion
                </button>
                <button
                  onClick={() => handleNav('register')}
                  className="w-full text-center py-2.5 rounded-lg bg-blue-600 text-white text-xs font-bold uppercase"
                >
                  Créer un compte
                </button>
              </div>
            </>
          ) : currentUser.role === 'citizen' ? (
            <>
              <button
                onClick={() => handleNav('citizen_dashboard')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Tableau de bord
              </button>
              <button
                onClick={() => handleNav('citizen_new_application')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-blue-600 bg-blue-50"
              >
                + Nouvelle demande
              </button>
              <button
                onClick={() => handleNav('citizen_permits')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Mes Permis
              </button>
              <button
                onClick={() => handleNav('citizen_payments')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Mes Paiements
              </button>
              <button
                onClick={() => handleNav('citizen_documents')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Mes Documents
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => handleNav('admin_dashboard')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Vue d'ensemble
              </button>
              <button
                onClick={() => handleNav('admin_applications')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-blue-600 bg-blue-50"
              >
                Demandes
              </button>
              <button
                onClick={() => handleNav('admin_permits')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Permis délivrés
              </button>
              <button
                onClick={() => handleNav('admin_citizens')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Citoyens & Utilisateurs
              </button>
              <button
                onClick={() => handleNav('admin_logs')}
                className="w-full text-left px-3 py-2 rounded-md text-xs font-semibold uppercase text-slate-700 hover:bg-slate-50"
              >
                Journal d'audit
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

