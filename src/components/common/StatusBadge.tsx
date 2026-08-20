import React from 'react';
import { ApplicationStatus } from '../../types';
import { 
  FileText, 
  Send, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Award, 
  XCircle 
} from 'lucide-react';

interface StatusBadgeProps {
  status: ApplicationStatus | string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md', showIcon = true }) => {
  let label = status;
  let bg = 'bg-slate-100 text-slate-700 border-slate-200';
  let Icon = Clock;

  switch (status) {
    case 'draft':
      label = 'Brouillon';
      bg = 'bg-slate-100 text-slate-700 border-slate-200';
      Icon = FileText;
      break;
    case 'submitted':
      label = 'Soumise';
      bg = 'bg-blue-100 text-blue-700 border-blue-200';
      Icon = Send;
      break;
    case 'payment_pending':
      label = 'Paiement en attente';
      bg = 'bg-orange-100 text-orange-700 border-orange-200';
      Icon = CreditCard;
      break;
    case 'paid':
      label = 'Payé';
      bg = 'bg-blue-100 text-blue-700 border-blue-200';
      Icon = CheckCircle2;
      break;
    case 'in_review':
    case 'under_review':
      label = 'En vérification';
      bg = 'bg-orange-100 text-orange-700 border-orange-200';
      Icon = Clock;
      break;
    case 'changes_requested':
    case 'additional_info_required':
      label = 'Complément requis';
      bg = 'bg-orange-100 text-orange-700 border-orange-200';
      Icon = AlertTriangle;
      break;
    case 'approved':
      label = 'Approuvé';
      bg = 'bg-green-100 text-green-700 border-green-200';
      Icon = CheckCircle;
      break;
    case 'issued':
    case 'permit_generated':
      label = 'Permis délivré';
      bg = 'bg-green-100 text-green-700 border-green-200';
      Icon = Award;
      break;
    case 'rejected':
      label = 'Rejeté';
      bg = 'bg-red-100 text-red-700 border-red-200';
      Icon = XCircle;
      break;
    case 'valid':
      label = 'VALIDE';
      bg = 'bg-green-100 text-green-700 border-green-200';
      Icon = CheckCircle;
      break;
    case 'suspended':
      label = 'SUSPENDU';
      bg = 'bg-orange-100 text-orange-700 border-orange-200';
      Icon = AlertTriangle;
      break;
    case 'revoked':
      label = 'RÉVOQUÉ';
      bg = 'bg-red-100 text-red-700 border-red-200';
      Icon = XCircle;
      break;
    case 'completed':
      label = 'Réglé';
      bg = 'bg-green-100 text-green-700 border-green-200';
      Icon = CheckCircle;
      break;
    case 'pending':
      label = 'En attente';
      bg = 'bg-orange-100 text-orange-700 border-orange-200';
      Icon = Clock;
      break;
    case 'verified':
      label = 'Conforme';
      bg = 'bg-green-100 text-green-700 border-green-200';
      Icon = CheckCircle2;
      break;
    default:
      label = status;
  }

  const sizeClasses = {
    sm: 'text-[9px] px-1.5 py-0.5 gap-1',
    md: 'text-[10px] px-2 py-0.5 gap-1',
    lg: 'text-xs px-2.5 py-1 gap-1.5'
  }[size];

  return (
    <span className={`inline-flex items-center rounded-full border font-bold uppercase tracking-wider ${bg} ${sizeClasses}`}>
      {showIcon && <Icon className={size === 'lg' ? 'w-3.5 h-3.5 shrink-0' : 'w-3 h-3 shrink-0'} />}
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
};

