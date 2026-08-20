import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  Trash2, 
  Eye, 
  Download, 
  ShieldCheck, 
  Plus, 
  FileCheck,
  AlertCircle
} from 'lucide-react';
import { ApplicationDocument } from '../../types';

export const CitizenDocumentsView: React.FC = () => {
  const { applications, showToast } = useApp();

  // Aggregate all documents from citizen's applications
  const allDocs = applications.flatMap(a => a.documents);

  const [docFilter, setDocFilter] = useState<'all' | 'id_card' | 'medical_cert' | 'photo' | 'proof_residence'>('all');
  const [previewDoc, setPreviewDoc] = useState<ApplicationDocument | null>(null);

  const filteredDocs = docFilter === 'all'
    ? allDocs
    : allDocs.filter(d => d.type === docFilter);

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-50 text-blue-800 text-[11px] font-mono font-bold uppercase tracking-wider mb-2 border border-blue-200">
              <FileText className="w-3.5 h-3.5 text-blue-700" />
              <span>Coffre-Fort Numérique</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Mes Documents & Pièces Justificatives
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Gérez l’ensemble de vos pièces certifiées transmises pour vos demandes administratives.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'Tous les documents' },
            { id: 'id_card', label: 'Pièces d’identité' },
            { id: 'photo', label: 'Photos d’identité' },
            { id: 'medical_cert', label: 'Certificats médicaux' },
            { id: 'proof_residence', label: 'Justificatifs de domicile' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setDocFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                docFilter === f.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Documents Grid */}
        {filteredDocs.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-slate-200 shadow-sm">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-800">Aucun document dans cette catégorie</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Les documents ajoutés lors de vos démarches apparaîtront automatiquement dans cet espace.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:border-slate-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded bg-slate-50 text-blue-600 flex items-center justify-center border border-slate-200">
                      <FileCheck className="w-4 h-4" />
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      doc.status === 'verified'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : doc.status === 'rejected'
                        ? 'bg-red-50 text-red-800 border border-red-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {doc.status === 'verified' ? 'Certifié Conforme' : doc.status === 'rejected' ? 'Rejeté' : 'En examen'}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 mb-1 line-clamp-1">{doc.title}</h4>
                  <p className="text-[11px] text-slate-500 font-mono mb-3">{doc.fileName} • {doc.fileSize}</p>

                  <div className="text-[10px] text-slate-400 space-y-0.5">
                    <p>Déposé : {new Date(doc.uploadedAt).toLocaleDateString('fr-FR')}</p>
                    {doc.verificationDate && (
                      <p className="text-emerald-700 font-medium">
                        Validé : {new Date(doc.verificationDate).toLocaleDateString('fr-FR')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setPreviewDoc(doc)}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Aperçu</span>
                  </button>

                  <button
                    onClick={() => {
                      showToast('info', 'Téléchargement', `Téléchargement du fichier ${doc.fileName} initié.`);
                    }}
                    className="p-1.5 rounded bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs transition-colors border border-slate-200"
                    title="Télécharger"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Document Preview Modal */}
        {previewDoc && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">{previewDoc.title}</h3>
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="p-1 rounded text-slate-400 hover:text-slate-700 text-xs font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="bg-slate-50 rounded-lg p-6 text-center flex flex-col items-center justify-center min-h-[200px] border border-slate-200">
                {previewDoc.type === 'photo' && previewDoc.fileUrl && previewDoc.fileUrl !== '#' ? (
                  <img
                    src={previewDoc.fileUrl}
                    alt={previewDoc.title}
                    className="w-32 h-40 rounded object-cover shadow-sm ring-1 ring-slate-300"
                  />
                ) : (
                  <>
                    <FileText className="w-12 h-12 text-slate-400 mb-2" />
                    <p className="text-xs font-mono font-bold text-slate-700">{previewDoc.fileName}</p>
                    <p className="text-[10px] text-slate-400 mt-1">Aperçu sécurisé du document PDF scanné</p>
                  </>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setPreviewDoc(null)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    showToast('info', 'Téléchargement', `Téléchargement du fichier ${previewDoc.fileName}`);
                    setPreviewDoc(null);
                  }}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

