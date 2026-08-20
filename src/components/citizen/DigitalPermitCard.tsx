import React, { useEffect, useState, useRef } from 'react';
import QRCode from 'qrcode';
import { DigitalPermit } from '../../types';
import { 
  ShieldCheck, 
  Award, 
  QrCode, 
  Download, 
  Printer, 
  RotateCw, 
  CheckCircle2, 
  ExternalLink,
  Lock,
  Building2,
  Calendar
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface DigitalPermitCardProps {
  permit: DigitalPermit;
  showActions?: boolean;
}

export const DigitalPermitCard: React.FC<DigitalPermitCardProps> = ({ permit, showActions = true }) => {
  const { setActiveView, setVerificationQueryId } = useApp();
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate authentic QR code image data URL
    const verifyUrl = `${window.location.origin}/verification?id=${permit.permitNumber}`;
    QRCode.toDataURL(verifyUrl, {
      width: 180,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    })
      .then(url => setQrCodeDataUrl(url))
      .catch(err => console.error('QR code error', err));
  }, [permit.permitNumber]);

  const handlePrint = () => {
    window.print();
  };

  const handleVerifyDirectly = () => {
    setVerificationQueryId(permit.permitNumber);
    setActiveView('public_verification');
  };

  return (
    <div className="flex flex-col items-center">
      {/* 3D Flip Card Container */}
      <div 
        ref={cardRef}
        className="w-full max-w-md aspect-[1.586/1] min-h-[250px] sm:min-h-[280px] rounded-xl p-1 bg-slate-300 shadow-lg relative select-none cursor-pointer transition-transform duration-200 hover:scale-[1.01]"
        onClick={() => setIsFlipped(!isFlipped)}
        title="Cliquez pour retourner la carte (Recto / Verso)"
      >
        {/* Card Face: Front */}
        {!isFlipped ? (
          <div className="w-full h-full rounded-lg bg-[#0F172A] text-white p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden border border-slate-700">
            {/* Watermark Emblem */}
            <div className="absolute right-4 bottom-2 opacity-5 pointer-events-none">
              <ShieldCheck className="w-48 h-48 text-white" />
            </div>

            {/* Top Bar */}
            <div className="flex items-start justify-between border-b border-slate-700/60 pb-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-white shadow-xs">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-[10px] sm:text-xs font-bold tracking-wider text-slate-200 uppercase font-mono">
                    RÉPUBLIQUE DE CÔTE D'IVOIRE
                  </h4>
                  <p className="text-[8px] sm:text-[9px] text-slate-400 font-medium tracking-wide">
                    MINISTÈRE DES TRANSPORTS • PERMIS DE CONDUIRE NUMÉRIQUE
                  </p>
                </div>
              </div>

              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-800">
                OFFICIEL
              </span>
            </div>

            {/* Middle: Photo & Core Data */}
            <div className="flex items-center gap-3.5 my-auto">
              <div className="relative shrink-0">
                <img
                  src={permit.holderPhoto}
                  alt={permit.holderFirstname}
                  className="w-20 h-24 sm:w-22 sm:h-26 rounded-lg object-cover ring-1 ring-slate-600 shadow-sm"
                />
                {/* Security Hologram badge */}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 shadow-xs border border-amber-300">
                  <Award className="w-3 h-3" />
                </div>
              </div>

              <div className="flex-1 min-w-0 space-y-1 text-left">
                <div>
                  <span className="text-[8px] uppercase text-slate-400 font-bold block font-mono">1. Nom / Prénom(s)</span>
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {permit.holderLastname.toUpperCase()} {permit.holderFirstname}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[9px]">
                  <div>
                    <span className="text-slate-400 font-medium block font-mono text-[8px]">2. Naissance</span>
                    <p className="text-slate-200 font-semibold">{permit.holderBirthDate}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block font-mono text-[8px]">3. Grp Sanguin</span>
                    <p className="text-red-400 font-bold">{permit.bloodGroup || 'O+'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[9px]">
                  <div>
                    <span className="text-slate-400 font-medium block font-mono text-[8px]">4a. Délivrance</span>
                    <p className="text-slate-200 font-semibold">{permit.issueDate}</p>
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block font-mono text-[8px]">4b. Expiration</span>
                    <p className="text-orange-400 font-bold">{permit.expiryDate}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[8px] uppercase text-slate-400 font-bold block font-mono">5. N° Titre</span>
                  <p className="text-xs sm:text-sm font-bold text-emerald-400 font-mono tracking-wider">
                    {permit.permitNumber}
                  </p>
                </div>
              </div>

              {/* QR Code thumbnail */}
              {qrCodeDataUrl && (
                <div className="shrink-0 bg-white p-1 rounded-lg shadow-sm hidden sm:block">
                  <img src={qrCodeDataUrl} alt="QR Code" className="w-14 h-14" />
                </div>
              )}
            </div>

            {/* Bottom Bar: Category & Microprint */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-700/60 text-[9px]">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold font-mono text-[10px]">
                  CAT. {permit.category}
                </span>
                <span className="text-slate-400 text-[8px] font-mono truncate max-w-[170px]">
                  {permit.securityHash.substring(0, 18)}...
                </span>
              </div>
              <span className="text-[9px] text-slate-400 flex items-center gap-1">
                <RotateCw className="w-3 h-3" />
                Verso
              </span>
            </div>
          </div>
        ) : (
          /* Card Face: Back */
          <div className="w-full h-full rounded-lg bg-[#0F172A] text-white p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden border border-slate-700">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-700">
                <span className="text-[9px] uppercase font-bold text-slate-300 font-mono">
                  Catégories de véhicules autorisées (Verso)
                </span>
                <span className="text-[9px] text-slate-400 flex items-center gap-1">
                  <RotateCw className="w-3 h-3" />
                  Recto
                </span>
              </div>

              {/* Table of categories */}
              <div className="mt-2 grid grid-cols-4 gap-1 text-[9px] text-center font-mono">
                <div className="p-1 bg-slate-800 rounded border border-slate-700">
                  <span className="font-bold block text-slate-400">A</span>
                  <span className={permit.category === 'A' ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                    {permit.category === 'A' ? 'VALIDE' : '—'}
                  </span>
                </div>
                <div className="p-1 bg-slate-800 rounded border border-slate-700">
                  <span className="font-bold block text-slate-400">B</span>
                  <span className={permit.category === 'B' || permit.category === 'PRO' ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                    {permit.category === 'B' || permit.category === 'PRO' ? 'VALIDE' : '—'}
                  </span>
                </div>
                <div className="p-1 bg-slate-800 rounded border border-slate-700">
                  <span className="font-bold block text-slate-400">C</span>
                  <span className={permit.category === 'C' ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                    {permit.category === 'C' ? 'VALIDE' : '—'}
                  </span>
                </div>
                <div className="p-1 bg-slate-800 rounded border border-slate-700">
                  <span className="font-bold block text-slate-400">D</span>
                  <span className={permit.category === 'D' ? 'text-emerald-400 font-bold' : 'text-slate-600'}>
                    {permit.category === 'D' ? 'VALIDE' : '—'}
                  </span>
                </div>
              </div>

              {/* Endorsements & Restrictions */}
              <div className="mt-3 text-[9px] text-slate-300 space-y-1">
                <p><strong>12. Restrictions :</strong> {permit.restrictions?.join(', ') || '01 - Conforme'}</p>
                <p><strong>13. Autorité :</strong> {permit.issuingAuthority}</p>
                <p><strong>14. Solde points :</strong> <span className="text-emerald-400 font-bold font-mono">{permit.points || 12}/12 pts</span></p>
              </div>
            </div>

            {/* Official Digital Signature & Stamp */}
            <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-[8px] text-slate-400 font-mono">
              <div className="text-left">
                <p className="text-slate-300 font-bold">Cachet Électronique DGTT</p>
                <p>CERTIFIÉ ISO 18013-5</p>
              </div>
              {qrCodeDataUrl && (
                <div className="bg-white p-0.5 rounded shadow-xs">
                  <img src={qrCodeDataUrl} alt="QR" className="w-8 h-8" />
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Toolbar */}
      {showActions && (
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <button
            onClick={() => setIsFlipped(!isFlipped)}
            className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Retourner ({isFlipped ? 'Verso' : 'Recto'})</span>
          </button>

          <button
            onClick={handleVerifyDirectly}
            className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-blue-200"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Contrôle QR Code</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Télécharger PDF</span>
          </button>
        </div>
      )}
    </div>
  );
};

