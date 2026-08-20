import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  UserCheck, 
  FileText, 
  UploadCloud, 
  CreditCard, 
  Clock, 
  Award, 
  CheckCircle, 
  ShieldCheck, 
  HelpCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const { quickLogin, setActiveView } = useApp();

  const steps = [
    {
      num: '1',
      title: 'Création du compte citoyen',
      desc: 'Remplissez le formulaire en ligne avec vos informations d’état civil (nom, prénom, date de naissance, contact, adresse). La création est instantanée.',
      icon: UserCheck,
      details: ['Pièce d’identité officielle nécessaire', 'Numéro de téléphone actif', 'Adresse e-mail valide']
    },
    {
      num: '2',
      title: 'Sélection du type de permis',
      desc: 'Choisissez la catégorie adaptée à votre besoin : permis de conduire A, B, C, D, permis professionnel transport de personnes, ou simple renouvellement.',
      icon: FileText,
      details: ['Première demande ou renouvellement', 'Choix du centre de retrait régional', 'Précision des motifs et options']
    },
    {
      num: '3',
      title: 'Dépôt des pièces justificatives',
      desc: 'Téléversez vos documents scannés ou photographiés en haute définition via notre interface de prévisualisation sécurisée.',
      icon: UploadCloud,
      details: ['Photo d’identité récente (fond clair)', 'Certificat médical d’aptitude', 'Justificatif de domicile récent (< 3 mois)']
    },
    {
      num: '4',
      title: 'Règlement des droits de chancellerie',
      desc: 'Payez les frais légaux en toute sécurité via le moyen de paiement de votre choix. La validation est immédiate et génère un reçu officiel.',
      icon: CreditCard,
      details: ['Orange Money, MTN MoMo, Wave, Moov', 'Carte bancaire Visa & Mastercard', 'Reçu officiel téléchargeable immédiatement']
    },
    {
      num: '5',
      title: 'Instruction et vérification administrative',
      desc: 'Les agents assermentés de la Direction Générale des Transports examinent votre dossier, vérifient l’authenticité des pièces et valident les examens.',
      icon: Clock,
      details: ['Délai moyen d’instruction : 48h à 5 jours', 'Notification SMS/Email à chaque étape', 'Demande de complément si document illisible']
    },
    {
      num: '6',
      title: 'Délivrance du permis numérique sécurisé',
      desc: 'Votre permis officiel est immédiatement généré. Il intègre un QR Code infalsifiable pour contrôle rapide par les forces de l’ordre et les employeurs.',
      icon: Award,
      details: ['Carte numérique 3D téléchargeable en PDF', 'QR Code infalsifiable lié au registre central', 'Vérifiable publiquement 24h/24 sans frais']
    }
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 text-xs font-mono font-bold mb-2 border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>GUIDE DES DÉMARCHES ADMINISTRATIVES</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Comment fonctionne la plateforme PERMIS DIGITAL ?
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Toutes vos formalités de délivrance de permis de conduire et titres professionnels sont 100% numérisées pour un service rapide, transparent et sécurisé.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="space-y-4 mb-10">
          {steps.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-start"
            >
              <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-white flex items-center justify-center shrink-0 shadow-xs">
                <step.icon className="w-5 h-5 text-blue-400" />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold font-mono border border-blue-200">
                    ÉTAPE {step.num}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">{step.title}</h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {step.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-2.5 border-t border-slate-100 text-xs text-slate-700">
                  {step.details.map((d, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="text-[11px] text-slate-600">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action Banner */}
        <div className="bg-[#0F172A] rounded-xl p-6 sm:p-8 text-white text-center shadow-md border border-slate-800">
          <Sparkles className="w-8 h-8 text-blue-400 mx-auto mb-3" />
          <h2 className="text-xl sm:text-2xl font-bold mb-2">
            Prêt à démarrer votre demande en ligne ?
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-6">
            Rejoignez des milliers de citoyens qui obtiennent leur permis de conduire sans faire la queue.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <button
              onClick={() => quickLogin('citizen')}
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5"
            >
              <span>Commencer ma demande maintenant</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveView('permit_types')}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs transition-colors"
            >
              <span>Consulter les tarifs & conditions</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

