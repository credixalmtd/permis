import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  FileText, 
  Award, 
  User, 
  CreditCard, 
  ShieldCheck, 
  Eye, 
  RotateCw, 
  Building2, 
  Calendar,
  Phone,
  Mail,
  Send,
  MessageSquare
} from 'lucide-react';
import { ApplicationDocument } from '../../types';

export const AdminApplicationReviewView: React.FC = () => {
  const { 
    applications, 
    selectedApplicationId, 
    setActiveView, 
    updateApplicationStatus, 
    generatePermitForApplication, 
    showToast 
  } = useApp();

  const application = applications.find(a => a.id === selectedApplicationId) || applications[0];

  const [adminComment, setAdminComment] = useState(application?.adminComment || '');
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showRequestInfoModal, setShowRequestInfoModal] = useState(false);
  const [documentsState, setDocumentsState] = useState<ApplicationDocument[]>(application?.documents || []);
  const [previewDoc, setPreviewDoc] = useState<ApplicationDocument | null>(null);

  if (!application) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-12 text-center">
        <p className="text-slate-600 text-sm">Aucun dossier en cours d'examen.</p>
        <button
          onClick={() => setActiveView('admin_applications')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700"
        >
          Retour aux dossiers
        </button>
      </div>
    );
  }

  const handleVerifyDoc = (docId: string, status: 'verified' | 'rejected') => {
    setDocumentsState(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          status,
          verificationDate: new Date().toISOString()
        };
      }
      return d;
    }));
    showToast('info', 'Document mis à jour', `Pièce marquée comme ${status === 'verified' ? 'conforme' : 'non-conforme'}.`);
  };

  const handleApproveAndGeneratePermit = () => {
    generatePermitForApplication(application.id);
    showToast('success', 'Permis délivré avec succès !', `Le permis officiel a été généré avec QR Code certifié.`);
    setActiveView('admin_permits');
  };

  const handleRejectSubmit = () => {
    if (!rejectionReason.trim()) {
      showToast('error', 'Erreur', 'Veuillez préciser le motif officiel du rejet.');
      return;
    }
    updateApplicationStatus(application.id, 'rejected', adminComment, rejectionReason);
    setShowRejectModal(false);
    showToast('warning', 'Dossier rejeté', 'La notification de rejet avec motif a été transmise à l’usager.');
    setActiveView('admin_applications');
  };

  const handleRequestInfoSubmit = () => {
    if (!adminComment.trim()) {
      showToast('error', 'Erreur', 'Veuillez préciser la nature des pièces ou informations manquantes.');
      return;
    }
    updateApplicationStatus(application.id, 'additional_info_required', adminComment);
    setShowRequestInfoModal(false);
    showToast('info', 'Complément demandé', 'L’usager a été invité à compléter son dossier.');
    setActiveView('admin_applications');
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Header & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('admin_applications')}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors shadow-xs"
              title="Retour aux dossiers"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-500">
                  Instruction Dossier {application.applicationNumber}
                </span>
                <StatusBadge status={application.status} size="sm" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                {application.applicant.firstname} {application.applicant.lastname} — {application.permitTypeSnapshot.name}
              </h1>
            </div>
          </div>

          {/* Decision Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowRequestInfoModal(true)}
              className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Complément</span>
            </button>

            <button
              onClick={() => setShowRejectModal(true)}
              className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Rejeter</span>
            </button>

            <button
              onClick={handleApproveAndGeneratePermit}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>Délivrer le Permis</span>
            </button>
          </div>
        </div>

        {/* 2-Column Inspector Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Applicant Information & Documents */}
          <div className="lg:col-span-8 space-y-6">
            {/* Applicant Summary */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                <img
                  src={application.applicant.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120'}
                  alt={application.applicant.firstname}
                  className="w-14 h-16 rounded-lg object-cover ring-1 ring-slate-200 shadow-xs shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {application.applicant.lastname.toUpperCase()} {application.applicant.firstname}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono font-bold text-[10px]">
                      CAT. {application.permitTypeSnapshot.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Né(e) le {application.applicant.birthDate} • Sexe : {application.applicant.gender} • NNI : {application.applicant.nationalId || 'N/A'}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {application.applicant.phone} • {application.applicant.email}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 text-[10px] uppercase font-bold">Centre d'instruction</span>
                  <span className="font-semibold text-slate-800">{application.processingCenter}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 text-[10px] uppercase font-bold">Date de soumission</span>
                  <span className="font-semibold text-slate-800 font-mono">{new Date(application.createdAt).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 text-[10px] uppercase font-bold">Droits d'instruction</span>
                  <span className="font-semibold text-emerald-700 font-mono">{application.permitTypeSnapshot.price.toLocaleString()} FCFA (Réglé)</span>
                </div>
              </div>
            </div>

            {/* Documents Verification Table */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Pièces justificatives ({documentsState.length})</span>
                </h3>
                <span className="text-xs text-slate-400">Contrôle de conformité OACI & légal</span>
              </div>

              <div className="space-y-2.5">
                {documentsState.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 truncate">{doc.title}</h4>
                        <p className="text-[10px] text-slate-500 font-mono">{doc.fileName} • {doc.fileSize}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setPreviewDoc(doc)}
                        className="px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1 shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-500" />
                        <span>Aperçu</span>
                      </button>

                      <button
                        onClick={() => handleVerifyDoc(doc.id, 'verified')}
                        className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors ${
                          doc.status === 'verified'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Conforme</span>
                      </button>

                      <button
                        onClick={() => handleVerifyDoc(doc.id, 'rejected')}
                        className={`px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors ${
                          doc.status === 'rejected'
                            ? 'bg-rose-600 text-white'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Refuser</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Administrative Notes & Decision Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>Notes d'instruction</span>
              </h3>

              <textarea
                rows={4}
                value={adminComment}
                onChange={(e) => setAdminComment(e.target.value)}
                placeholder="Observations pour le dossier..."
                className="w-full p-3 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <button
                onClick={() => {
                  updateApplicationStatus(application.id, application.status, adminComment);
                  showToast('success', 'Note enregistrée', 'Les observations ont été sauvegardées.');
                }}
                className="w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
              >
                Enregistrer la note
              </button>
            </div>

            {/* Quick Permit Issuance Preview Card */}
            <div className="bg-[#0F172A] text-white rounded-xl p-5 shadow-sm space-y-3 border border-slate-800">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider font-mono">Délivrance Titre</span>
              </div>
              <h4 className="text-sm font-bold text-white">
                Génération du Permis Numérique
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                La validation délivre le titre sécurisé avec QR Code vérifiable, valide 5 ans avec solde de 12 points.
              </p>

              <button
                onClick={handleApproveAndGeneratePermit}
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Award className="w-4 h-4" />
                <span>Délivrer le Permis</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal: Document Preview */}
        {previewDoc && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">{previewDoc.title}</h3>
                <button onClick={() => setPreviewDoc(null)} className="font-bold text-slate-400 hover:text-slate-600">✕</button>
              </div>
              <div className="bg-slate-100 rounded-lg p-6 text-center flex flex-col items-center justify-center min-h-[200px]">
                {previewDoc.type === 'photo' && previewDoc.fileUrl && previewDoc.fileUrl !== '#' ? (
                  <img src={previewDoc.fileUrl} alt={previewDoc.title} className="w-32 h-40 rounded-lg object-cover shadow-md" />
                ) : (
                  <>
                    <FileText className="w-12 h-12 text-blue-600 mb-2" />
                    <p className="text-xs font-mono font-bold text-slate-700">{previewDoc.fileName}</p>
                    <p className="text-[11px] text-slate-400 mt-1">Pièce justificative certifiée</p>
                  </>
                )}
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Request Info */}
        {showRequestInfoModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Demander un complément d'information</h3>
              <p className="text-xs text-slate-500">Précisez les pièces à corriger ou les justificatifs manquants :</p>
              <textarea
                rows={3}
                value={adminComment}
                onChange={(e) => setAdminComment(e.target.value)}
                placeholder="Ex: Le certificat médical transmis est illisible. Merci de fournir un scan net..."
                className="w-full p-3 bg-slate-50 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowRequestInfoModal(false)} className="px-3.5 py-2 bg-slate-100 text-xs font-bold rounded-lg text-slate-700 hover:bg-slate-200">Annuler</button>
                <button onClick={handleRequestInfoSubmit} className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-lg">Envoyer la demande</button>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Reject */}
        {showRejectModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl space-y-4">
              <h3 className="text-sm font-bold text-rose-900">Rejeter la demande de permis</h3>
              <p className="text-xs text-slate-500">Sélectionnez ou saisissez le motif officiel de rejet :</p>
              <select
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full p-2 bg-slate-50 text-xs rounded-lg border border-slate-200 font-medium"
              >
                <option value="">-- Choisir un motif prédéfini --</option>
                <option value="Non-conformité des pièces d’identité fournies">Non-conformité des pièces d’identité fournies</option>
                <option value="Inaptitude médicale constatée lors de l'examen">Inaptitude médicale constatée lors de l'examen</option>
                <option value="Fraude ou falsification documentaire avérée">Fraude ou falsification documentaire avérée</option>
                <option value="Suspension judiciaire du droit de conduire en vigueur">Suspension judiciaire du droit de conduire en vigueur</option>
              </select>
              <textarea
                rows={2}
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Détails du motif officiel..."
                className="w-full p-3 bg-slate-50 text-xs rounded-lg border border-slate-200 focus:outline-none"
              />
              <div className="flex justify-end gap-2">
                <button onClick={() => setShowRejectModal(false)} className="px-3.5 py-2 bg-slate-100 text-xs font-bold rounded-lg text-slate-700 hover:bg-slate-200">Annuler</button>
                <button onClick={handleRejectSubmit} className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg">Confirmer le rejet</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

