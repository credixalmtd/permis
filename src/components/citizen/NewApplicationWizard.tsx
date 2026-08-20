import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ApplicationDocument, PermitType } from '../../types';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  User, 
  FileText, 
  Building2, 
  UploadCloud, 
  ShieldCheck, 
  FileCheck, 
  Trash2, 
  Eye, 
  Sparkles,
  CreditCard,
  AlertCircle
} from 'lucide-react';

export const NewApplicationWizard: React.FC = () => {
  const { 
    currentUser, 
    permitTypes, 
    createNewApplication, 
    setActiveView, 
    setSelectedApplicationId,
    showToast 
  } = useApp();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [selectedPermitTypeId, setSelectedPermitTypeId] = useState<string>(permitTypes[0]?.id || 'pt_cat_b');
  const [applicationType, setApplicationType] = useState<'first_time' | 'renewal' | 'temporary' | 'professional'>('first_time');
  const [processingCenter, setProcessingCenter] = useState<string>('Centre Principal DGTT Plateau — Abidjan');
  const [requestedDate, setRequestedDate] = useState<string>('2026-09-01');
  const [reason, setReason] = useState<string>('Première obtention du permis de conduire pour usage personnel et professionnel.');

  // Personal Info State (Pre-filled from currentUser)
  const [applicantInfo, setApplicantInfo] = useState({
    firstname: currentUser?.firstname || 'Jean',
    lastname: currentUser?.lastname || 'Dupont',
    birthDate: currentUser?.birthDate || '1998-05-15',
    gender: currentUser?.gender || ('M' as 'M' | 'F'),
    phone: currentUser?.phone || '+225 07 12 34 56 78',
    email: currentUser?.email || 'citoyen@demo.com',
    address: currentUser?.address || '14 Boulevard de la République, Plateau',
    city: currentUser?.city || 'Abidjan',
    country: currentUser?.country || "Côte d'Ivoire",
    nationalId: currentUser?.nationalId || 'CI-1998-84729104',
    photoUrl: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    bloodGroup: 'O+',
    emergencyContact: '+225 07 88 99 00 11 (Contact d’urgence)'
  });

  // Uploaded Documents State
  const [documents, setDocuments] = useState<ApplicationDocument[]>([
    {
      id: 'doc_' + Date.now() + '_1',
      applicationId: '',
      type: 'id_card',
      title: 'Pièce Nationale d’Identité ou Passeport',
      fileName: 'cni_recto_verso_scan.pdf',
      fileSize: '1.8 MB',
      fileUrl: '#',
      status: 'pending',
      uploadedAt: new Date().toISOString()
    },
    {
      id: 'doc_' + Date.now() + '_2',
      applicationId: '',
      type: 'photo',
      title: 'Photo d’identité récente (fond blanc OACI)',
      fileName: 'photo_identite_oaci.jpg',
      fileSize: '850 KB',
      fileUrl: applicantInfo.photoUrl,
      status: 'pending',
      uploadedAt: new Date().toISOString()
    },
    {
      id: 'doc_' + Date.now() + '_3',
      applicationId: '',
      type: 'medical_cert',
      title: 'Certificat médical d’aptitude à la conduite',
      fileName: 'certificat_medical_dr_kone.pdf',
      fileSize: '1.2 MB',
      fileUrl: '#',
      status: 'pending',
      uploadedAt: new Date().toISOString()
    },
    {
      id: 'doc_' + Date.now() + '_4',
      applicationId: '',
      type: 'proof_residence',
      title: 'Justificatif de domicile (< 3 mois)',
      fileName: 'facture_electricite_cie.pdf',
      fileSize: '950 KB',
      fileUrl: '#',
      status: 'pending',
      uploadedAt: new Date().toISOString()
    }
  ]);

  const [newDocType, setNewDocType] = useState<any>('other');
  const [newDocTitle, setNewDocTitle] = useState('');

  const selectedPermit = permitTypes.find(p => p.id === selectedPermitTypeId) || permitTypes[0];

  const handleAddSampleDoc = () => {
    const newDoc: ApplicationDocument = {
      id: 'doc_' + Date.now(),
      applicationId: '',
      type: newDocType,
      title: newDocTitle || 'Document complémentaire',
      fileName: `document_televerse_${Date.now().toString().slice(-4)}.pdf`,
      fileSize: '1.4 MB',
      fileUrl: '#',
      status: 'pending',
      uploadedAt: new Date().toISOString()
    };
    setDocuments(prev => [...prev, newDoc]);
    setNewDocTitle('');
    showToast('info', 'Document ajouté', 'Le fichier a été téléversé avec succès.');
  };

  const handleRemoveDoc = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const handleSubmitApplication = () => {
    const appId = createNewApplication({
      permitTypeId: selectedPermitTypeId,
      applicationType,
      processingCenter,
      reason,
      applicant: applicantInfo,
      documents
    });

    setSelectedApplicationId(appId);
    setActiveView('citizen_application_detail');
    showToast('success', 'Dossier créé !', 'Votre demande a été enregistrée. Vous pouvez maintenant procéder au règlement.');
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Wizard Progress Bar */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-base font-bold text-slate-900">
              Nouvelle Demande de Permis
            </h1>
            <span className="text-[11px] font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
              Étape {currentStep} sur 5
            </span>
          </div>

          {/* Steps Indicator */}
          <div className="grid grid-cols-5 gap-2 text-center text-xs">
            {[
              { num: 1, label: '1. Type de permis' },
              { num: 2, label: '2. Identité' },
              { num: 3, label: '3. Centre & Motif' },
              { num: 4, label: '4. Documents' },
              { num: 5, label: '5. Récapitulatif' }
            ].map((s) => (
              <div key={s.num} className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs mb-1 transition-colors ${
                    currentStep === s.num
                      ? 'bg-blue-600 text-white ring-2 ring-blue-200'
                      : currentStep > s.num
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {currentStep > s.num ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.num}
                </div>
                <span className={`text-[11px] hidden sm:block ${currentStep === s.num ? 'font-bold text-slate-900' : 'text-slate-500'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content Container */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm mb-6">
          {/* STEP 1: PERMIT TYPE */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-0.5">
                  Étape 1 : Choisissez le type et la catégorie de permis
                </h3>
                <p className="text-xs text-slate-500">
                  Sélectionnez la catégorie de véhicule ou le type de démarche souhaité.
                </p>
              </div>

              {/* Application Nature Selection */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Nature de la démarche :
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'first_time', label: 'Première demande' },
                    { id: 'renewal', label: 'Renouvellement' },
                    { id: 'professional', label: 'Permis Professionnel' },
                    { id: 'temporary', label: 'Permis Temporaire' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setApplicationType(t.id as any)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold transition-colors text-center ${
                        applicationType === t.id
                          ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Permit Category Selection */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Catégorie de permis :
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {permitTypes.map((pt) => (
                    <div
                      key={pt.id}
                      onClick={() => setSelectedPermitTypeId(pt.id)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                        selectedPermitTypeId === pt.id
                          ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="px-2 py-0.5 rounded bg-[#0F172A] text-white font-mono font-bold text-[10px]">
                            CAT. {pt.category}
                          </span>
                          <span className="font-mono font-bold text-slate-900 text-xs">
                            {pt.price.toLocaleString()} {pt.currency}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900">{pt.name}</h4>
                        <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{pt.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PERSONAL INFO */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-0.5">
                    Étape 2 : Informations personnelles du demandeur
                  </h3>
                  <p className="text-xs text-slate-500">
                    Données pré-remplies depuis votre profil citoyen certifié.
                  </p>
                </div>
                <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  Profil vérifié
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nom</label>
                  <input
                    type="text"
                    value={applicantInfo.lastname}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, lastname: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Prénom(s)</label>
                  <input
                    type="text"
                    value={applicantInfo.firstname}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, firstname: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Date de naissance</label>
                  <input
                    type="date"
                    value={applicantInfo.birthDate}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, birthDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Groupe Sanguin</label>
                  <select
                    value={applicantInfo.bloodGroup}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, bloodGroup: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 font-bold"
                  >
                    <option value="O+">O Positif (O+)</option>
                    <option value="A+">A Positif (A+)</option>
                    <option value="B+">B Positif (B+)</option>
                    <option value="AB+">AB Positif (AB+)</option>
                    <option value="O-">O Négatif (O-)</option>
                    <option value="A-">A Négatif (A-)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Téléphone de contact</label>
                  <input
                    type="tel"
                    value={applicantInfo.phone}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Adresse e-mail</label>
                  <input
                    type="email"
                    value={applicantInfo.email}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Adresse complète de résidence</label>
                  <input
                    type="text"
                    value={applicantInfo.address}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, address: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: DETAILS & CENTRE */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-0.5">
                  Étape 3 : Centre d'instruction et motifs
                </h3>
                <p className="text-xs text-slate-500">
                  Définissez le centre de retrait de votre carte physique et le motif de votre dossier.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Centre d'instruction & de délivrance régional :
                </label>
                <select
                  value={processingCenter}
                  onChange={(e) => setProcessingCenter(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 focus:bg-white text-slate-900 text-xs font-semibold rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                >
                  <option value="Centre Principal DGTT Plateau — Abidjan">Centre Principal DGTT Plateau — Abidjan</option>
                  <option value="Centre Régional de Cocody — Abidjan">Centre Régional de Cocody — Abidjan</option>
                  <option value="Centre Régional de Yopougon — Abidjan">Centre Régional de Yopougon — Abidjan</option>
                  <option value="Centre Régional de Bouaké">Centre Régional de Bouaké</option>
                  <option value="Délégation Régionale de San Pedro">Délégation Régionale de San Pedro</option>
                  <option value="Centre Régional de Yamoussoukro">Centre Régional de Yamoussoukro</option>
                  <option value="Centre Express Aéroport & Voyages — Abidjan">Centre Express Aéroport & Voyages — Abidjan</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Motif ou remarques pour l'administration :
                </label>
                <textarea
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Précisez le contexte de votre demande..."
                  className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>
          )}

          {/* STEP 4: DOCUMENTS */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-0.5">
                  Étape 4 : Téléversement des pièces justificatives
                </h3>
                <p className="text-xs text-slate-500">
                  Déposez les pièces requises au format PDF ou JPG (taille max: 5 Mo).
                </p>
              </div>

              {/* Uploaded files list */}
              <div className="space-y-2">
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
                  Documents versés au dossier ({documents.length}) :
                </label>

                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded bg-blue-50 text-blue-700 flex items-center justify-center shrink-0 border border-blue-200">
                        <FileCheck className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{doc.title}</p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          {doc.fileName} • {doc.fileSize}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                        Prêt
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDoc(doc.id)}
                        className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upload simulation tool */}
              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 space-y-2">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex-1 w-full">
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Ajouter une pièce complémentaire :
                    </label>
                    <input
                      type="text"
                      placeholder="Intitulé du document (ex: Attestation de formation)..."
                      value={newDocTitle}
                      onChange={(e) => setNewDocTitle(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAddSampleDoc}
                    className="w-full sm:w-auto px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-colors shrink-0 flex items-center justify-center gap-1.5 mt-auto shadow-xs"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>Téléverser</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: RECAPITULATIF */}
          {currentStep === 5 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-0.5">
                  Étape 5 : Récapitulatif et confirmation
                </h3>
                <p className="text-xs text-slate-500">
                  Vérifiez l’ensemble des éléments avant de transmettre votre demande.
                </p>
              </div>

              {/* Recap Card */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                  <span className="font-semibold text-slate-500 uppercase text-[10px]">Type de permis :</span>
                  <span className="font-bold text-slate-900">{selectedPermit.name} (Catégorie {selectedPermit.category})</span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                  <span className="font-semibold text-slate-500 uppercase text-[10px]">Demandeur :</span>
                  <span className="font-bold text-slate-900">{applicantInfo.firstname} {applicantInfo.lastname} (Né le {applicantInfo.birthDate})</span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                  <span className="font-semibold text-slate-500 uppercase text-[10px]">Centre d'instruction :</span>
                  <span className="font-semibold text-slate-800">{processingCenter}</span>
                </div>

                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                  <span className="font-semibold text-slate-500 uppercase text-[10px]">Documents joints :</span>
                  <span className="font-bold text-emerald-700">{documents.length} pièce(s) téléversée(s)</span>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="font-bold text-slate-900">Droits de délivrance à régler :</span>
                  <span className="text-base font-bold text-blue-600 font-mono">
                    {selectedPermit.price.toLocaleString()} {selectedPermit.currency}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-blue-50 text-blue-900 text-xs flex items-start gap-2 border border-blue-200">
                <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  En soumettant cette demande, votre dossier sera automatiquement créé. Vous serez ensuite invité à régler les frais de dossier pour initier l'examen par les services de l'administration.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-5 mt-6 border-t border-slate-100">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Précédent</span>
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < 5 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep + 1)}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <span>Continuer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitApplication}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Soumettre ma demande & Poursuivre vers le paiement</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

