import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { SimulatedPaymentModal } from './SimulatedPaymentModal';
import { 
  ArrowLeft, 
  CreditCard, 
  FileText, 
  Award, 
  Clock, 
  Building2, 
  User, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink,
  Calendar,
  Phone,
  Mail,
  Download,
  QrCode
} from 'lucide-react';

export const ApplicationDetailView: React.FC = () => {
  const { 
    applications, 
    selectedApplicationId, 
    setActiveView, 
    permits, 
    setSelectedPermitId,
    setVerificationQueryId 
  } = useApp();

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const application = applications.find(a => a.id === selectedApplicationId) || applications[0];

  if (!application) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] py-12 px-4 text-center">
        <p className="text-slate-600 text-sm">Aucun dossier sélectionné.</p>
        <button
          onClick={() => setActiveView('citizen_dashboard')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-xs hover:bg-blue-700"
        >
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  // Related permit if generated
  const relatedPermit = permits.find(p => p.applicationId === application.id || p.permitNumber === application.digitalPermitNumber);

  const isPaid = application.status !== 'draft' && application.status !== 'payment_pending';
  const isApproved = application.status === 'approved' || application.status === 'issued';

  // Step stages
  const workflowSteps = [
    { key: 'created', label: '1. Dépôt dossier', completed: true, date: application.createdAt },
    { key: 'paid', label: '2. Paiement droits', completed: isPaid, date: application.paymentDate },
    { key: 'review', label: '3. Instruction', completed: ['under_review', 'additional_info_required', 'approved', 'issued', 'rejected'].includes(application.status), active: application.status === 'under_review' },
    { key: 'decision', label: '4. Décision', completed: ['approved', 'issued', 'rejected'].includes(application.status), rejected: application.status === 'rejected' },
    { key: 'issued', label: '5. Délivrance', completed: application.status === 'issued' || Boolean(relatedPermit) }
  ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('citizen_dashboard')}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors shadow-xs"
              title="Retour aux dossiers"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-500">
                  Dossier {application.applicationNumber}
                </span>
                <StatusBadge status={application.status} size="sm" />
              </div>
              <h1 className="text-xl font-bold text-slate-900 mt-0.5">
                {application.permitTypeSnapshot.name}
              </h1>
            </div>
          </div>

          {/* Direct Actions */}
          <div className="flex items-center gap-2">
            {!isPaid && (
              <button
                onClick={() => setShowPaymentModal(true)}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-2"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Payer les frais ({application.permitTypeSnapshot.price.toLocaleString()} FCFA)</span>
              </button>
            )}

            {relatedPermit && (
              <button
                onClick={() => {
                  setSelectedPermitId(relatedPermit.id);
                  setActiveView('citizen_permits');
                }}
                className="px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-2 border border-slate-700"
              >
                <Award className="w-3.5 h-3.5 text-blue-400" />
                <span>Voir mon permis numérique</span>
              </button>
            )}
          </div>
        </div>

        {/* Timeline Progression Bar */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-5 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Progression du traitement du dossier</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {workflowSteps.map((step, idx) => (
              <div key={step.key} className="relative flex flex-col items-center text-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-all ${
                    step.rejected
                      ? 'bg-red-600 text-white'
                      : step.completed
                      ? 'bg-emerald-600 text-white'
                      : step.active
                      ? 'bg-blue-600 text-white animate-pulse'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <span className="text-xs font-bold text-slate-800">{step.label}</span>
                {step.date && (
                  <span className="text-[10px] text-slate-400 mt-0.5 font-mono">
                    {new Date(step.date).toLocaleDateString('fr-FR')}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Admin Rejection or Additional info notice if any */}
        {application.status === 'additional_info_required' && application.adminComment && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-start gap-3 text-orange-900">
            <AlertCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider">Complément d'information demandé :</h4>
              <p className="text-xs mt-1 leading-relaxed text-orange-800">{application.adminComment}</p>
            </div>
          </div>
        )}

        {application.status === 'rejected' && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-red-900">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider">Demande rejetée par l'administration</h4>
              <p className="text-xs mt-1 leading-relaxed text-red-800">
                Motif officiel : {application.rejectionReason || application.adminComment || 'Dossier non conforme aux exigences légales.'}
              </p>
            </div>
          </div>
        )}

        {/* Grid of details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Details & Documents */}
          <div className="lg:col-span-2 space-y-6">
            {/* Applicant & Request Metadata */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-blue-600" />
                <span>Informations administratives</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 uppercase tracking-wider text-[10px] font-medium">Demandeur</span>
                  <span className="font-bold text-slate-900">
                    {application.applicant.firstname} {application.applicant.lastname}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 uppercase tracking-wider text-[10px] font-medium">Centre d'instruction</span>
                  <span className="font-bold text-slate-900">{application.processingCenter}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 uppercase tracking-wider text-[10px] font-medium">Coordonnées</span>
                  <span className="font-medium text-slate-800">
                    {application.applicant.phone} • {application.applicant.email}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 uppercase tracking-wider text-[10px] font-medium">Date de dépôt</span>
                  <span className="font-medium text-slate-800 font-mono">
                    {new Date(application.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Documents List */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Pièces justificatives ({application.documents.length})</span>
              </h3>

              <div className="space-y-2">
                {application.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded bg-white border border-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{doc.title}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{doc.fileName} • {doc.fileSize}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        doc.status === 'verified'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : doc.status === 'rejected'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {doc.status === 'verified' ? 'Vérifié' : doc.status === 'rejected' ? 'À corriger' : 'En attente'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Payment Status & Summary */}
          <div className="space-y-6">
            {/* Payment Card */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-2">
                <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                <span>Statut du règlement</span>
              </h3>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2.5 text-xs mb-4">
                <div className="flex justify-between">
                  <span className="text-slate-500">Montant :</span>
                  <span className="font-bold text-slate-900 font-mono">
                    {application.permitTypeSnapshot.price.toLocaleString()} FCFA
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">État :</span>
                  <span className={`font-bold ${isPaid ? 'text-emerald-700' : 'text-orange-600'}`}>
                    {isPaid ? 'Payé et validé' : 'En attente de paiement'}
                  </span>
                </div>
                {application.paymentMethod && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">Moyen :</span>
                    <span className="font-semibold text-slate-800 uppercase">{application.paymentMethod}</span>
                  </div>
                )}
              </div>

              {!isPaid ? (
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Régler les frais en ligne</span>
                </button>
              ) : (
                <div className="p-2.5 bg-emerald-50 rounded-lg border border-emerald-200 text-center text-xs text-emerald-800 font-medium">
                  Reçu officiel émis lors du règlement.
                </div>
              )}
            </div>

            {/* If Permit Generated */}
            {relatedPermit && (
              <div className="bg-[#0F172A] text-white rounded-xl p-5 border border-slate-800 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Award className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">Titre Officiel Disponible</span>
                </div>
                <h4 className="text-sm font-bold leading-tight text-white">
                  Permis de Conduire Numérique Prêt
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                  N° {relatedPermit.permitNumber}
                </p>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedPermitId(relatedPermit.id);
                      setActiveView('citizen_permits');
                    }}
                    className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Afficher le titre</span>
                  </button>
                  <button
                    onClick={() => {
                      setVerificationQueryId(relatedPermit.permitNumber);
                      setActiveView('public_verification');
                    }}
                    className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <QrCode className="w-3.5 h-3.5 text-blue-400" />
                    <span>Contrôle QR Code</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <SimulatedPaymentModal
          application={application}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
};

