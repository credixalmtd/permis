import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '../../context/AppContext';
import { PaymentMethod, PermitApplication } from '../../types';
import { 
  CreditCard, 
  Smartphone, 
  Building, 
  CheckCircle2, 
  X, 
  Loader2, 
  ShieldCheck, 
  Receipt, 
  Download,
  Sparkles
} from 'lucide-react';

interface SimulatedPaymentModalProps {
  application: PermitApplication;
  onClose: () => void;
}

export const SimulatedPaymentModal: React.FC<SimulatedPaymentModalProps> = ({ application, onClose }) => {
  const { processSimulatedPayment, currentUser } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('orange_money');
  const [phoneNumber, setPhoneNumber] = useState(currentUser?.phone || '+225 07 12 34 56 78');
  const [cardNumber, setCardNumber] = useState('4821 •••• •••• 9012');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvc, setCardCvc] = useState('834');
  
  const [step, setStep] = useState<'input' | 'processing' | 'success'>('input');
  const [completedPayment, setCompletedPayment] = useState<any>(null);

  const amount = application.permitTypeSnapshot?.price || 25000;
  const currency = application.permitTypeSnapshot?.currency || 'FCFA';

  const handlePay = async () => {
    setStep('processing');
    try {
      const payment = await processSimulatedPayment(application.id, paymentMethod, {
        phoneNumber: paymentMethod.includes('money') || paymentMethod === 'wave' || paymentMethod === 'moov' ? phoneNumber : undefined,
        cardLast4: paymentMethod === 'credit_card' ? cardNumber.slice(-4) : undefined
      });

      setCompletedPayment(payment);
      setStep('success');

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe fallback
      }
    } catch (err) {
      setStep('input');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
        {/* Close Button */}
        {step !== 'processing' && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
            <span>Passerelle de Paiement Sécurisée (Simulation)</span>
          </div>
          <h3 className="text-xl font-black text-slate-900">
            Règlement des Frais de Dossier
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Dossier N° <strong className="font-mono text-slate-800">{application.applicationNumber}</strong> ({application.permitTypeSnapshot.name})
          </p>
        </div>

        {/* Total to pay box */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-center justify-between mb-6">
          <div>
            <span className="text-xs text-slate-500 font-medium">Montant à régler :</span>
            <p className="text-xs text-slate-400">Droits d’enregistrement & instruction</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-blue-900 font-mono">
              {amount.toLocaleString()} {currency}
            </span>
          </div>
        </div>

        {/* STEP 1: PAYMENT METHOD SELECTION & INPUT */}
        {step === 'input' && (
          <div className="space-y-5">
            {/* Method selection grid */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Choisissez votre mode de règlement :
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'orange_money', label: 'Orange Money', color: 'border-orange-500 text-orange-700 bg-orange-50/50' },
                  { id: 'wave', label: 'Wave Money', color: 'border-cyan-500 text-cyan-700 bg-cyan-50/50' },
                  { id: 'mtn_momo', label: 'MTN MoMo', color: 'border-amber-500 text-amber-700 bg-amber-50/50' },
                  { id: 'moov', label: 'Moov Money', color: 'border-blue-500 text-blue-700 bg-blue-50/50' },
                  { id: 'credit_card', label: 'Carte Bancaire', color: 'border-indigo-500 text-indigo-700 bg-indigo-50/50' },
                  { id: 'bank_transfer', label: 'Virement', color: 'border-slate-500 text-slate-700 bg-slate-50' }
                ].map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                    className={`p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                      paymentMethod === m.id
                        ? `${m.color} ring-2 ring-blue-600 shadow-xs font-black`
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Method specific inputs */}
            {paymentMethod !== 'credit_card' && paymentMethod !== 'bank_transfer' ? (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Numéro Mobile Money du payeur :
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+225 07 00 00 00 00"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 focus:bg-white text-slate-900 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Une notification de débit sera envoyée sur ce numéro pour validation.
                </p>
              </div>
            ) : paymentMethod === 'credit_card' ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Numéro de carte Visa / Mastercard
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 focus:bg-white text-slate-900 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Expiration
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      CVC / CVV
                    </label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 focus:bg-white text-slate-900 text-sm font-mono rounded-xl border border-slate-200 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                <p><strong>Compte Trésor Public :</strong> CI093 01001 02938472910 44</p>
                <p><strong>Bénéficiaire :</strong> Direction Générale des Transports Terrestres</p>
                <p><strong>Référence obligatoire :</strong> {application.applicationNumber}</p>
              </div>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={handlePay}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simuler le paiement ({amount.toLocaleString()} {currency})</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PROCESSING ANIMATION */}
        {step === 'processing' && (
          <div className="py-12 text-center space-y-4">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
            <h4 className="text-lg font-bold text-slate-800">
              Paiement en cours...
            </h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Interconnexion avec la passerelle Mobile Money / Banque partenaire en cours de validation.
            </p>
          </div>
        )}

        {/* STEP 3: SUCCESS & RECEIPT */}
        {step === 'success' && completedPayment && (
          <div className="space-y-6 text-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-2xl font-black text-slate-900">
                Paiement réussi ✅
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Vos frais ont été enregistrés avec succès. Votre dossier passe à l’instruction.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left text-xs space-y-2.5 font-mono">
              <div className="flex justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500">N° Transaction :</span>
                <span className="font-bold text-slate-900">{completedPayment.transactionNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">N° Reçu officiel :</span>
                <span className="font-bold text-blue-900">{completedPayment.receiptNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Moyen de paiement :</span>
                <span className="text-slate-800">{completedPayment.methodLabel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date et heure :</span>
                <span className="text-slate-800">{new Date(completedPayment.paidAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-sans">
                <span className="font-bold text-slate-700">Montant total réglé :</span>
                <span className="font-black text-emerald-700 font-mono">{completedPayment.amount.toLocaleString()} {completedPayment.currency}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger le reçu</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <span>Accéder au suivi du dossier</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
