import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CreditCard, 
  Receipt, 
  Download, 
  CheckCircle2, 
  ExternalLink,
  Calendar,
  Smartphone,
  Building,
  Sparkles
} from 'lucide-react';
import { Payment } from '../../types';

export const CitizenPaymentsView: React.FC = () => {
  const { payments, currentUser, showToast } = useApp();
  const [selectedPaymentReceipt, setSelectedPaymentReceipt] = useState<Payment | null>(null);

  // Filter citizen payments
  const userPayments = payments.filter(p => p.userId === currentUser?.id || currentUser?.role === 'admin');

  const totalSpent = userPayments.reduce((acc, p) => acc + (p.status === 'completed' ? p.amount : 0), 0);

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#1E293B] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[11px] font-mono font-bold uppercase tracking-wider mb-2 border border-emerald-200">
              <Receipt className="w-3.5 h-3.5 text-emerald-700" />
              <span>Facturation & Quittances</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Historique des Règlements & Reçus
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Retrouvez l'ensemble de vos transactions officielles et téléchargez vos reçus d’encaissement du Trésor Public.
            </p>
          </div>

          <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-semibold uppercase block">Total Réglé</span>
              <span className="text-sm font-bold text-slate-900 font-mono">
                {totalSpent.toLocaleString()} FCFA
              </span>
            </div>
          </div>
        </div>

        {/* Payments Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-100">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              Transactions enregistrées ({userPayments.length}) :
            </h3>
          </div>

          {userPayments.length === 0 ? (
            <div className="text-center py-12">
              <Receipt className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-700">Aucun reçu de paiement disponible</p>
              <p className="text-xs text-slate-400 mt-1">Les reçus s’affichent ici après le règlement des frais de dossier.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-500 uppercase text-[10px] font-semibold">
                    <th className="py-2.5 px-4">N° Reçu</th>
                    <th className="py-2.5 px-4">Transaction & Mode</th>
                    <th className="py-2.5 px-4">Date & Heure</th>
                    <th className="py-2.5 px-4">Montant</th>
                    <th className="py-2.5 px-4">Statut</th>
                    <th className="py-2.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {userPayments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-blue-600">
                        {p.receiptNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-slate-800 text-[11px]">{p.transactionNumber}</div>
                        <div className="text-slate-500 text-[11px]">{p.methodLabel}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {new Date(p.paidAt).toLocaleString('fr-FR')}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">
                        {p.amount.toLocaleString()} {p.currency}
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          Payé & Validé
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setSelectedPaymentReceipt(p)}
                          className="px-2.5 py-1 rounded bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-700 text-xs font-semibold transition-colors inline-flex items-center gap-1 border border-slate-200"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>Voir le reçu</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Official Receipt Modal */}
        {selectedPaymentReceipt && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
              {/* Receipt Header */}
              <div className="text-center border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded bg-[#0F172A] text-white flex items-center justify-center mx-auto mb-2">
                  <Receipt className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 uppercase">
                  Quittance Officielle de Paiement
                </h3>
                <p className="text-[10px] text-slate-500">Direction Générale du Trésor et de la Comptabilité Publique</p>
              </div>

              {/* Receipt Body */}
              <div className="space-y-2 font-mono text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">N° Quittance :</span>
                  <span className="font-bold text-slate-900">{selectedPaymentReceipt.receiptNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">N° Transaction :</span>
                  <span className="font-bold text-slate-800">{selectedPaymentReceipt.transactionNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">Mode :</span>
                  <span className="text-slate-800">{selectedPaymentReceipt.methodLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-sans">Date :</span>
                  <span className="text-slate-800">{new Date(selectedPaymentReceipt.paidAt).toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-xs font-sans font-bold">
                  <span>Montant perçu :</span>
                  <span className="text-emerald-700 font-mono">{selectedPaymentReceipt.amount.toLocaleString()} {selectedPaymentReceipt.currency}</span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelectedPaymentReceipt(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                >
                  Fermer
                </button>
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Imprimer le reçu</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

