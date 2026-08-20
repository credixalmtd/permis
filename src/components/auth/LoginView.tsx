import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  LogIn, 
  UserCheck, 
  Lock, 
  Mail, 
  ArrowRight, 
  Sparkles,
  Info,
  KeyRound
} from 'lucide-react';

export const LoginView: React.FC = () => {
  const { login, quickLogin, setActiveView } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      login(email, password);
      setIsLoading(false);
    }, 400);
  };

  const handlePreFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full">
        {/* Card */}
        <div className="bg-white rounded-xl p-6 sm:p-7 border border-slate-200 shadow-sm">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-lg bg-[#0F172A] text-white flex items-center justify-center mx-auto mb-3 shadow-xs">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-xl font-bold text-slate-900">Espace de Connexion</h1>
            <p className="text-xs text-slate-500 mt-1">
              Accédez à votre compte citoyen ou au portail administratif
            </p>
          </div>

          {/* Quick Demo Accounts Selection Box */}
          <div className="mb-5 p-3.5 rounded-lg bg-blue-50/70 border border-blue-200 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-blue-900 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Comptes de Démonstration pré-configurés :</span>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => quickLogin('citizen')}
                className="w-full text-left p-2.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 flex items-center justify-between transition-colors group"
              >
                <div>
                  <span className="font-bold text-slate-900 block text-xs">1. Profil Citoyen (Jean Dupont)</span>
                  <span className="text-[11px] text-slate-500 font-mono">citoyen@demo.com • Demo1234</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold border border-blue-200 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  1-Clic
                </span>
              </button>

              <button
                type="button"
                onClick={() => quickLogin('admin')}
                className="w-full text-left p-2.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 flex items-center justify-between transition-colors group"
              >
                <div>
                  <span className="font-bold text-slate-900 block text-xs">2. Profil Instructeur DGTT (Admin)</span>
                  <span className="text-[11px] text-slate-500 font-mono">admin@demo.com • Admin1234</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  1-Clic
                </span>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                Adresse e-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="nom@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Mot de passe
                </label>
                <span className="text-[10px] text-blue-600 hover:underline cursor-pointer">
                  Mot de passe oublié ?
                </span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 mt-2 disabled:opacity-50"
            >
              {isLoading ? (
                <span>Connexion en cours...</span>
              ) : (
                <>
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Se connecter</span>
                </>
              )}
            </button>
          </form>

          {/* Footer Register Link */}
          <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            <span>Vous n’avez pas encore de compte citoyen ? </span>
            <button
              onClick={() => setActiveView('register')}
              className="font-bold text-blue-600 hover:underline ml-1"
            >
              Créer un compte
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

