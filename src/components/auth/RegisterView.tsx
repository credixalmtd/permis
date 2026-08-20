import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  UserPlus, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Lock, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const RegisterView: React.FC = () => {
  const { registerCitizen, setActiveView } = useApp();

  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    birthDate: '1998-06-15',
    gender: 'M' as 'M' | 'F',
    phone: '',
    email: '',
    address: '',
    city: 'Abidjan',
    country: "Côte d'Ivoire",
    nationalId: '',
    password: '',
    confirmPassword: '',
    termsAccepted: true
  });

  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrorMsg('');
  };

  const handleFillDemoData = () => {
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    setFormData({
      firstname: 'Marc',
      lastname: 'Koffi',
      birthDate: '1996-04-20',
      gender: 'M',
      phone: '+225 07 45 88 12 34',
      email: `marc.koffi${randomSuffix}@demo.com`,
      address: '25 Rue des Jardins, Cocody Deux-Plateaux',
      city: 'Abidjan',
      country: "Côte d'Ivoire",
      nationalId: `CI-1996-${Math.floor(10000000 + Math.random() * 90000000)}`,
      password: 'DemoPassword123',
      confirmPassword: 'DemoPassword123',
      termsAccepted: true
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstname || !formData.lastname || !formData.email || !formData.phone) {
      setErrorMsg('Veuillez renseigner tous les champs obligatoires.');
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      setErrorMsg('Les mots de passe ne correspondent pas.');
      return;
    }

    const success = registerCitizen({
      firstname: formData.firstname,
      lastname: formData.lastname,
      birthDate: formData.birthDate,
      gender: formData.gender,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      city: formData.city,
      country: formData.country,
      nationalId: formData.nationalId
    });

    if (!success) {
      setErrorMsg('Impossible de créer le compte. Vérifiez l’adresse email.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-mono font-bold mb-1 border border-blue-200">
                <ShieldCheck className="w-3 h-3 text-blue-600" />
                <span>NOUVEAU CITOYEN</span>
              </div>
              <h1 className="text-xl font-bold text-slate-900">Création de Compte Citoyen</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Renseignez vos informations d’état civil pour initier vos démarches administratives.
              </p>
            </div>

            {/* Quick Demo Pre-fill Button */}
            <button
              type="button"
              onClick={handleFillDemoData}
              className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-300 flex items-center gap-1.5 transition-colors shrink-0"
              title="Pré-remplir avec un exemple de test"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Remplir profil test</span>
            </button>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Nom de famille *
                </label>
                <input
                  type="text"
                  required
                  name="lastname"
                  placeholder="Ex: Koffi"
                  value={formData.lastname}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Prénom(s) *
                </label>
                <input
                  type="text"
                  required
                  name="firstname"
                  placeholder="Ex: Marc"
                  value={formData.firstname}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Date de naissance *
                </label>
                <input
                  type="date"
                  required
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Sexe *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                >
                  <option value="M">Masculin (M)</option>
                  <option value="F">Féminin (F)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Numéro de téléphone *
                </label>
                <input
                  type="tel"
                  required
                  name="phone"
                  placeholder="+225 07 00 00 00 00"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Adresse e-mail *
                </label>
                <input
                  type="email"
                  required
                  name="email"
                  placeholder="marc.koffi@exemple.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Adresse de résidence *
                </label>
                <input
                  type="text"
                  required
                  name="address"
                  placeholder="Rue, quartier, numéro de porte"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Ville *
                </label>
                <input
                  type="text"
                  required
                  name="city"
                  placeholder="Ex: Abidjan"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Pays *
                </label>
                <input
                  type="text"
                  required
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  N° CNI / Passeport (facultatif)
                </label>
                <input
                  type="text"
                  name="nationalId"
                  placeholder="Ex: CI-1996-00123456"
                  value={formData.nationalId}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  required
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-600">
                <input
                  type="checkbox"
                  required
                  checked={formData.termsAccepted}
                  onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                  className="mt-0.5 rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
                />
                <span className="text-[11px] leading-relaxed">
                  Je certifie sur l’honneur l’exactitude des renseignements fournis et j'accepte les conditions d'utilisation du service PERMIS DIGITAL.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white font-semibold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 mt-3"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Confirmer mon inscription & Accéder à mon espace</span>
            </button>
          </form>

          {/* Footer */}
          <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-600">
            <span>Vous possédez déjà un compte ? </span>
            <button
              onClick={() => setActiveView('login')}
              className="font-bold text-blue-600 hover:underline ml-1"
            >
              Se connecter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

