export type UserRole = 'citizen' | 'admin';

export interface User {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: 'M' | 'F';
  address: string;
  city: string;
  country: string;
  nationalId?: string;
  role: UserRole;
  status: 'active' | 'blocked' | 'pending';
  avatar?: string;
  createdAt: string;
}

export interface PermitType {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  conditions: string[];
  requiredDocuments: string[];
  price: number; // in FCFA
  currency: string;
  validityYears: number;
  estimatedDays: number;
  isActive: boolean;
  iconName?: string;
}

export type ApplicationStatus =
  | 'draft'               // Brouillon
  | 'submitted'           // Soumise
  | 'payment_pending'     // Paiement en attente
  | 'paid'                // Payée
  | 'in_review'           // En vérification
  | 'changes_requested'   // Documents incomplets / Modifications demandées
  | 'approved'            // Approuvée
  | 'permit_generated'    // Permis disponible
  | 'rejected';           // Rejetée

export interface ApplicationDocument {
  id: string;
  applicationId: string;
  type: 'id_card' | 'photo' | 'medical_cert' | 'proof_residence' | 'previous_permit' | 'criminal_record' | 'other';
  title: string;
  fileName: string;
  fileSize: string;
  fileUrl: string;
  status: 'pending' | 'verified' | 'rejected' | 'missing';
  comment?: string;
  uploadedAt: string;
}

export type PaymentMethod = 'orange_money' | 'mtn_momo' | 'wave' | 'moov' | 'credit_card' | 'bank_transfer';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface Payment {
  id: string;
  applicationId: string;
  applicationNumber: string;
  userId: string;
  userName: string;
  transactionNumber: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  methodLabel: string;
  phoneNumber?: string;
  cardLast4?: string;
  receiptNumber: string;
  status: PaymentStatus;
  paidAt: string;
}

export interface DigitalPermit {
  id: string;
  applicationId: string;
  applicationNumber: string;
  userId: string;
  permitNumber: string; // e.g. PD-2026-000125
  category: string; // A, B, C, D, Pro, etc.
  permitTypeName: string;
  holderFirstname: string;
  holderLastname: string;
  holderBirthDate: string;
  holderAddress: string;
  holderPhoto: string;
  issueDate: string;
  expiryDate: string;
  issuingAuthority: string;
  status: 'valid' | 'expired' | 'suspended' | 'revoked';
  qrCodeUrl: string;
  securityHash: string;
  bloodGroup?: string;
  restrictions?: string[];
  points?: number;
}

export interface Notification {
  id: string;
  userId: string; // 'all' or specific user ID
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  description: string;
  targetId?: string;
  createdAt: string;
}

export interface PermitApplication {
  id: string;
  applicationNumber: string; // e.g. PER-2026-000125
  userId: string;
  permitTypeId: string;
  permitTypeSnapshot: PermitType;
  applicationType: 'first_time' | 'renewal' | 'temporary' | 'professional' | 'conversion';
  category: string;
  processingCenter: string;
  requestedDate?: string;
  reason?: string;
  
  // Applicant personal info snapshot
  applicant: {
    firstname: string;
    lastname: string;
    birthDate: string;
    gender: 'M' | 'F';
    phone: string;
    email: string;
    address: string;
    city: string;
    country: string;
    nationalId?: string;
    photoUrl?: string;
    bloodGroup?: string;
    emergencyContact?: string;
  };

  documents: ApplicationDocument[];
  payment?: Payment;
  status: ApplicationStatus;
  
  adminNotes?: string;
  rejectionReason?: string;
  changesRequestedComment?: string;
  
  submittedAt?: string;
  reviewedAt?: string;
  reviewedByAdminId?: string;
  approvedAt?: string;
  permitId?: string;
  
  createdAt: string;
  updatedAt: string;
}

export type ActiveView = 
  | 'home' 
  | 'public_verification' 
  | 'permit_types' 
  | 'how_it_works'
  | 'login' 
  | 'register'
  // Citizen views
  | 'citizen_dashboard' 
  | 'citizen_new_application' 
  | 'citizen_application_detail'
  | 'citizen_documents'
  | 'citizen_payments'
  | 'citizen_permits'
  // Admin views
  | 'admin_dashboard' 
  | 'admin_applications' 
  | 'admin_application_review'
  | 'admin_citizens' 
  | 'admin_payments' 
  | 'admin_permits' 
  | 'admin_permit_types' 
  | 'admin_logs'
  | 'admin_db_export';
