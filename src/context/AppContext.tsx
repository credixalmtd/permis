import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  PermitType,
  PermitApplication,
  Payment,
  DigitalPermit,
  Notification,
  ActivityLog,
  ActiveView,
  PaymentMethod
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_PERMIT_TYPES,
  INITIAL_APPLICATIONS,
  INITIAL_PAYMENTS,
  INITIAL_PERMITS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITY_LOGS
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // State
  currentUser: User | null;
  activeView: ActiveView;
  users: User[];
  permitTypes: PermitType[];
  applications: PermitApplication[];
  payments: Payment[];
  permits: DigitalPermit[];
  notifications: Notification[];
  activityLogs: ActivityLog[];
  toasts: ToastMessage[];
  
  // Navigation & selected item state
  selectedApplicationId: string | null;
  selectedPermitId: string | null;
  verificationQueryId: string;
  
  // Actions
  setActiveView: (view: ActiveView) => void;
  setSelectedApplicationId: (id: string | null) => void;
  setSelectedPermitId: (id: string | null) => void;
  setVerificationQueryId: (id: string) => void;
  showToast: (type: 'success' | 'error' | 'info' | 'warning', title: string, message: string) => void;
  dismissToast: (id: string) => void;
  
  // Auth
  login: (email: string, password?: string) => boolean;
  quickLogin: (role: 'citizen' | 'admin') => void;
  logout: () => void;
  registerCitizen: (data: Partial<User>) => boolean;
  
  // Application Actions
  createNewApplication: (data: {
    permitTypeId: string;
    applicationType: 'first_time' | 'renewal' | 'temporary' | 'professional' | 'conversion';
    processingCenter: string;
    reason?: string;
    applicant: PermitApplication['applicant'];
    documents: PermitApplication['documents'];
  }) => string; // returns appId
  
  updateApplicationDraft: (appId: string, updates: Partial<PermitApplication>) => void;
  submitApplicationForReview: (appId: string) => void;
  
  // Payment Simulation
  processSimulatedPayment: (appId: string, method: PaymentMethod, details: { phoneNumber?: string; cardLast4?: string }) => Promise<Payment>;
  
  // Admin Decisions
  adminApproveApplication: (appId: string, adminNotes?: string) => void;
  adminRejectApplication: (appId: string, rejectionReason: string) => void;
  adminRequestChanges: (appId: string, comment: string) => void;
  adminUpdateDocStatus: (appId: string, docId: string, status: 'verified' | 'rejected' | 'pending', comment?: string) => void;
  
  // Permit Type Management
  savePermitType: (permitType: PermitType) => void;
  togglePermitTypeActive: (id: string) => void;
  
  // Citizen account status
  toggleUserStatus: (userId: string) => void;
  
  // Notifications & Logs
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  addActivityLog: (action: string, description: string, targetId?: string) => void;
  
  // Reset demo
  resetToDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'permis_digital_app_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from LocalStorage or use initial fallback data
  const loadStoredData = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to load state from localStorage', e);
    }
    return null;
  };

  const stored = loadStoredData();

  const [users, setUsers] = useState<User[]>(stored?.users || INITIAL_USERS);
  const [permitTypes, setPermitTypes] = useState<PermitType[]>(stored?.permitTypes || INITIAL_PERMIT_TYPES);
  const [applications, setApplications] = useState<PermitApplication[]>(stored?.applications || INITIAL_APPLICATIONS);
  const [payments, setPayments] = useState<Payment[]>(stored?.payments || INITIAL_PAYMENTS);
  const [permits, setPermits] = useState<DigitalPermit[]>(stored?.permits || INITIAL_PERMITS);
  const [notifications, setNotifications] = useState<Notification[]>(stored?.notifications || INITIAL_NOTIFICATIONS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(stored?.activityLogs || INITIAL_ACTIVITY_LOGS);
  
  // By default start as guest on home page, or load previously active user
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    if (stored?.currentUserId) {
      const found = (stored.users || INITIAL_USERS).find((u: User) => u.id === stored.currentUserId);
      if (found) return found;
    }
    return null;
  });

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>('app_001');
  const [selectedPermitId, setSelectedPermitId] = useState<string | null>('perm_001');
  const [verificationQueryId, setVerificationQueryId] = useState<string>('PD-2026-000125');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Persist state to localStorage on changes
  useEffect(() => {
    try {
      const stateToSave = {
        users,
        permitTypes,
        applications,
        payments,
        permits,
        notifications,
        activityLogs,
        currentUserId: currentUser?.id || null
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('Failed to persist state to localStorage', e);
    }
  }, [users, permitTypes, applications, payments, permits, notifications, activityLogs, currentUser]);

  // Toast helper
  const showToast = (type: 'success' | 'error' | 'info' | 'warning', title: string, message: string) => {
    const id = 'toast_' + Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      dismissToast(id);
    }, 5000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Activity Log helper
  const addActivityLog = (action: string, description: string, targetId?: string) => {
    const newLog: ActivityLog = {
      id: 'log_' + Date.now(),
      userId: currentUser?.id || 'system',
      userName: currentUser ? `${currentUser.firstname} ${currentUser.lastname} (${currentUser.role === 'admin' ? 'Admin' : 'Citoyen'})` : 'Système',
      userRole: currentUser?.role || 'citizen',
      action,
      description,
      targetId,
      createdAt: new Date().toISOString()
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Auth
  const login = (email: string, password?: string): boolean => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(u => u.email.toLowerCase() === normalizedEmail);
    if (!user) {
      showToast('error', 'Erreur de connexion', 'Identifiant ou mot de passe incorrect.');
      return false;
    }
    if (user.status === 'blocked') {
      showToast('error', 'Compte bloqué', 'Ce compte a été suspendu par l’administration.');
      return false;
    }
    setCurrentUser(user);
    showToast('success', 'Connexion réussie', `Bienvenue, ${user.firstname} ${user.lastname} !`);
    addActivityLog('Connexion', `Connexion au compte ${user.email}`);

    if (user.role === 'admin') {
      setActiveView('admin_dashboard');
    } else {
      setActiveView('citizen_dashboard');
    }
    return true;
  };

  const quickLogin = (role: 'citizen' | 'admin') => {
    if (role === 'citizen') {
      const demoCitizen = users.find(u => u.id === 'user_citoyen_demo') || users.find(u => u.role === 'citizen');
      if (demoCitizen) {
        setCurrentUser(demoCitizen);
        setActiveView('citizen_dashboard');
        showToast('info', 'Espace Citoyen activé', `Connecté en tant que ${demoCitizen.firstname} ${demoCitizen.lastname} (Compte démo).`);
        addActivityLog('Connexion Rapide Démo', 'Connexion au profil Citoyen Démo');
      }
    } else {
      const demoAdmin = users.find(u => u.id === 'user_admin_demo') || users.find(u => u.role === 'admin');
      if (demoAdmin) {
        setCurrentUser(demoAdmin);
        setActiveView('admin_dashboard');
        showToast('info', 'Espace Administrateur activé', `Connecté en tant que ${demoAdmin.firstname} ${demoAdmin.lastname} (Administrateur DGTT).`);
        addActivityLog('Connexion Rapide Démo', 'Connexion au profil Administrateur Démo');
      }
    }
  };

  const logout = () => {
    if (currentUser) {
      addActivityLog('Déconnexion', `Déconnexion de ${currentUser.email}`);
    }
    setCurrentUser(null);
    setActiveView('home');
    showToast('info', 'Déconnexion', 'Vous avez été déconnecté avec succès.');
  };

  const registerCitizen = (data: Partial<User>): boolean => {
    if (!data.email || !data.firstname || !data.lastname) {
      showToast('error', 'Formulaire incomplet', 'Veuillez remplir tous les champs obligatoires.');
      return false;
    }
    
    // Check if email already exists
    if (users.some(u => u.email.toLowerCase() === data.email!.toLowerCase())) {
      showToast('error', 'Email déjà utilisé', 'Un compte existe déjà avec cette adresse email.');
      return false;
    }

    const newUser: User = {
      id: 'user_' + Date.now(),
      firstname: data.firstname,
      lastname: data.lastname,
      email: data.email,
      phone: data.phone || '',
      birthDate: data.birthDate || '1995-01-01',
      gender: data.gender || 'M',
      address: data.address || '',
      city: data.city || 'Abidjan',
      country: data.country || "Côte d'Ivoire",
      nationalId: data.nationalId || `CI-${new Date().getFullYear()}-${Math.floor(10000000 + Math.random() * 90000000)}`,
      role: 'citizen',
      status: 'active',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [newUser, ...prev]);
    setCurrentUser(newUser);
    setActiveView('citizen_dashboard');
    showToast('success', 'Compte créé avec succès !', 'Bienvenue sur la plateforme PERMIS DIGITAL.');
    addActivityLog('Inscription', `Création d'un nouveau compte citoyen (${newUser.email})`);
    
    // Add welcome notification
    const welcomeNotif: Notification = {
      id: 'notif_' + Date.now(),
      userId: newUser.id,
      title: 'Bienvenue sur PERMIS DIGITAL',
      message: 'Votre compte est prêt. Vous pouvez dès à présent initier votre première demande de permis en ligne.',
      type: 'info',
      link: 'citizen_new_application',
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [welcomeNotif, ...prev]);
    return true;
  };

  // Create Application
  const createNewApplication = (data: {
    permitTypeId: string;
    applicationType: 'first_time' | 'renewal' | 'temporary' | 'professional' | 'conversion';
    processingCenter: string;
    reason?: string;
    applicant: PermitApplication['applicant'];
    documents: PermitApplication['documents'];
  }): string => {
    const permitType = permitTypes.find(p => p.id === data.permitTypeId) || permitTypes[0];
    const appSeq = 135 + applications.length + 1;
    const applicationNumber = `PER-${new Date().getFullYear()}-000${appSeq}`;
    const appId = 'app_' + Date.now();

    const newApp: PermitApplication = {
      id: appId,
      applicationNumber,
      userId: currentUser?.id || 'user_guest',
      permitTypeId: permitType.id,
      permitTypeSnapshot: permitType,
      applicationType: data.applicationType,
      category: permitType.category,
      processingCenter: data.processingCenter,
      reason: data.reason,
      applicant: data.applicant,
      documents: data.documents,
      status: 'payment_pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setApplications(prev => [newApp, ...prev]);
    setSelectedApplicationId(appId);
    
    addActivityLog('Création de demande', `Nouvelle demande ${applicationNumber} enregistrée (${permitType.name})`, applicationNumber);
    
    // Add notification
    const notif: Notification = {
      id: 'notif_' + Date.now(),
      userId: currentUser?.id || 'user_citoyen_demo',
      title: 'Demande enregistrée',
      message: `Votre demande ${applicationNumber} a été créée. Veuillez procéder au règlement des frais pour lancer l'instruction.`,
      type: 'info',
      link: 'citizen_application_detail',
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [notif, ...prev]);

    return appId;
  };

  const updateApplicationDraft = (appId: string, updates: Partial<PermitApplication>) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      return app;
    }));
  };

  const submitApplicationForReview = (appId: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status: 'submitted',
          submittedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
      }
      return app;
    }));
    showToast('success', 'Demande transmise', 'Votre dossier est maintenant soumis aux services d’instruction.');
    addActivityLog('Soumission de dossier', `Dossier ${appId} soumis pour instruction administrative.`);
  };

  // Simulated Payment
  const processSimulatedPayment = async (
    appId: string,
    method: PaymentMethod,
    details: { phoneNumber?: string; cardLast4?: string }
  ): Promise<Payment> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const app = applications.find(a => a.id === appId);
        const amount = app?.permitTypeSnapshot.price || 25000;
        const now = new Date().toISOString();
        const trxNum = `TRX-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
        const recNum = `REC-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
        
        let methodLabel = 'Mobile Money';
        if (method === 'orange_money') methodLabel = 'Orange Money';
        else if (method === 'mtn_momo') methodLabel = 'MTN MoMo';
        else if (method === 'wave') methodLabel = 'Wave';
        else if (method === 'moov') methodLabel = 'Moov Money';
        else if (method === 'credit_card') methodLabel = 'Carte Bancaire';
        else if (method === 'bank_transfer') methodLabel = 'Virement Bancaire';

        const newPayment: Payment = {
          id: 'pay_' + Date.now(),
          applicationId: appId,
          applicationNumber: app?.applicationNumber || 'PER-2026-UNKNOWN',
          userId: app?.userId || currentUser?.id || 'user_citoyen_demo',
          userName: app?.applicant ? `${app.applicant.firstname} ${app.applicant.lastname}` : (currentUser ? `${currentUser.firstname} ${currentUser.lastname}` : 'Citoyen'),
          transactionNumber: trxNum,
          amount,
          currency: 'FCFA',
          method,
          methodLabel,
          phoneNumber: details.phoneNumber,
          cardLast4: details.cardLast4,
          receiptNumber: recNum,
          status: 'completed',
          paidAt: now
        };

        setPayments(prev => [newPayment, ...prev]);

        // Update application status to 'paid' -> 'in_review'
        setApplications(prev => prev.map(a => {
          if (a.id === appId) {
            return {
              ...a,
              payment: newPayment,
              status: 'in_review',
              submittedAt: a.submittedAt || now,
              updatedAt: now
            };
          }
          return a;
        }));

        // Notify user
        const notif: Notification = {
          id: 'notif_' + Date.now(),
          userId: app?.userId || currentUser?.id || 'user_citoyen_demo',
          title: 'Paiement confirmé ✅',
          message: `Votre paiement de ${amount.toLocaleString()} FCFA (${methodLabel}) a été validé. Votre dossier #${app?.applicationNumber} est désormais en cours de vérification.`,
          type: 'success',
          link: 'citizen_application_detail',
          isRead: false,
          createdAt: now
        };
        setNotifications(prev => [notif, ...prev]);

        addActivityLog('Paiement validé', `Paiement ${trxNum} de ${amount} FCFA pour ${app?.applicationNumber}`, trxNum);
        
        resolve(newPayment);
      }, 1500);
    });
  };

  // Admin Actions
  const adminApproveApplication = (appId: string, adminNotes?: string) => {
    const app = applications.find(a => a.id === appId);
    if (!app) return;

    const now = new Date().toISOString();
    const issueDateFormatted = new Date().toISOString().split('T')[0];
    const expiryYear = new Date().getFullYear() + (app.permitTypeSnapshot.validityYears || 10);
    const expiryDateFormatted = `${expiryYear}-${issueDateFormatted.substring(5)}`;
    
    // Permit number format: PD-YYYY-XXXXXX
    const permitNumber = `PD-${new Date().getFullYear()}-${app.applicationNumber.split('-')[2] || Math.floor(100000 + Math.random() * 900000)}`;
    const permitId = 'perm_' + Date.now();
    const securityHash = 'SHA256:' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');

    const newPermit: DigitalPermit = {
      id: permitId,
      applicationId: app.id,
      applicationNumber: app.applicationNumber,
      userId: app.userId,
      permitNumber,
      category: app.category,
      permitTypeName: app.permitTypeSnapshot.name,
      holderFirstname: app.applicant.firstname,
      holderLastname: app.applicant.lastname,
      holderBirthDate: app.applicant.birthDate,
      holderAddress: `${app.applicant.address}, ${app.applicant.city}`,
      holderPhoto: app.applicant.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      issueDate: issueDateFormatted,
      expiryDate: expiryDateFormatted,
      issuingAuthority: app.processingCenter || 'Direction Générale des Transports Terrestres (DGTT)',
      status: 'valid',
      qrCodeUrl: `/verification?id=${permitNumber}`,
      securityHash,
      bloodGroup: app.applicant.bloodGroup || 'O+',
      restrictions: ['Titulaire certifié conforme aux normes réglementaires'],
      points: 12
    };

    setPermits(prev => [newPermit, ...prev]);

    // Update application
    setApplications(prev => prev.map(a => {
      if (a.id === appId) {
        return {
          ...a,
          status: 'permit_generated',
          permitId,
          approvedAt: now,
          reviewedAt: now,
          reviewedByAdminId: currentUser?.id || 'user_admin_demo',
          adminNotes: adminNotes || 'Dossier vérifié et approuvé par la commission administrative. Titre délivré.',
          documents: a.documents.map(d => ({ ...d, status: 'verified' as const })),
          updatedAt: now
        };
      }
      return a;
    }));

    // Notification to citizen
    const notif: Notification = {
      id: 'notif_' + Date.now(),
      userId: app.userId,
      title: 'Permis numérique disponible ! 🪪',
      message: `Votre demande #${app.applicationNumber} a été approuvée avec succès ! Votre permis ${permitNumber} est prêt et immédiatement consultable avec son QR code.`,
      type: 'success',
      link: 'citizen_permits',
      isRead: false,
      createdAt: now
    };
    setNotifications(prev => [notif, ...prev]);

    showToast('success', 'Dossier Approuvé !', `Le permis ${permitNumber} a été généré et mis à disposition du citoyen.`);
    addActivityLog('Approbation & Délivrance', `Permis ${permitNumber} délivré pour ${app.applicant.firstname} ${app.applicant.lastname} (Demande ${app.applicationNumber})`, permitNumber);
  };

  const adminRejectApplication = (appId: string, rejectionReason: string) => {
    const app = applications.find(a => a.id === appId);
    if (!app) return;
    const now = new Date().toISOString();

    setApplications(prev => prev.map(a => {
      if (a.id === appId) {
        return {
          ...a,
          status: 'rejected',
          rejectionReason,
          reviewedAt: now,
          reviewedByAdminId: currentUser?.id || 'user_admin_demo',
          updatedAt: now
        };
      }
      return a;
    }));

    const notif: Notification = {
      id: 'notif_' + Date.now(),
      userId: app.userId,
      title: 'Décision administrative : Demande non accordée',
      message: `Votre demande #${app.applicationNumber} a été rejetée. Motif : ${rejectionReason}`,
      type: 'error',
      link: 'citizen_application_detail',
      isRead: false,
      createdAt: now
    };
    setNotifications(prev => [notif, ...prev]);

    showToast('warning', 'Dossier Rejeté', `La demande #${app.applicationNumber} a été rejetée.`);
    addActivityLog('Rejet de demande', `Dossier #${app.applicationNumber} rejeté. Motif : ${rejectionReason}`, app.applicationNumber);
  };

  const adminRequestChanges = (appId: string, comment: string) => {
    const app = applications.find(a => a.id === appId);
    if (!app) return;
    const now = new Date().toISOString();

    setApplications(prev => prev.map(a => {
      if (a.id === appId) {
        return {
          ...a,
          status: 'changes_requested',
          changesRequestedComment: comment,
          reviewedAt: now,
          reviewedByAdminId: currentUser?.id || 'user_admin_demo',
          updatedAt: now
        };
      }
      return a;
    }));

    const notif: Notification = {
      id: 'notif_' + Date.now(),
      userId: app.userId,
      title: 'Action requise : Modifications demandées ⚠️',
      message: `Des pièces complémentaires sont requises pour votre dossier #${app.applicationNumber} : ${comment}`,
      type: 'warning',
      link: 'citizen_application_detail',
      isRead: false,
      createdAt: now
    };
    setNotifications(prev => [notif, ...prev]);

    showToast('info', 'Modifications demandées', `Une notification a été transmise au candidat pour mise en conformité.`);
    addActivityLog('Demande de modifications', `Dossier #${app.applicationNumber} mis en attente de complément.`, app.applicationNumber);
  };

  const adminUpdateDocStatus = (appId: string, docId: string, status: 'verified' | 'rejected' | 'pending', comment?: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          documents: app.documents.map(d => {
            if (d.id === docId) {
              return { ...d, status, comment: comment || d.comment };
            }
            return d;
          }),
          updatedAt: new Date().toISOString()
        };
      }
      return app;
    }));
  };

  const savePermitType = (permitType: PermitType) => {
    setPermitTypes(prev => {
      const exists = prev.some(p => p.id === permitType.id);
      if (exists) {
        return prev.map(p => p.id === permitType.id ? permitType : p);
      }
      return [...prev, permitType];
    });
    showToast('success', 'Type de permis enregistré', `La configuration pour ${permitType.name} a été mise à jour.`);
    addActivityLog('Gestion Types de Permis', `Mise à jour du type ${permitType.name} (${permitType.price} FCFA)`);
  };

  const togglePermitTypeActive = (id: string) => {
    setPermitTypes(prev => prev.map(p => {
      if (p.id === id) {
        const updated = !p.isActive;
        showToast('info', 'Statut modifié', `Type ${p.name} est maintenant ${updated ? 'Actif' : 'Désactivé'}.`);
        return { ...p, isActive: updated };
      }
      return p;
    }));
  };

  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const newStatus = u.status === 'active' ? 'blocked' : 'active';
        showToast('info', 'Statut Citoyen', `Compte ${u.firstname} ${u.lastname} passé en statut : ${newStatus.toUpperCase()}`);
        addActivityLog('Gestion Citoyens', `Changement de statut pour ${u.email} -> ${newStatus}`);
        return { ...u, status: newStatus };
      }
      return u;
    }));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const resetToDemoData = () => {
    setUsers(INITIAL_USERS);
    setPermitTypes(INITIAL_PERMIT_TYPES);
    setApplications(INITIAL_APPLICATIONS);
    setPayments(INITIAL_PAYMENTS);
    setPermits(INITIAL_PERMITS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setCurrentUser(null);
    setActiveView('home');
    localStorage.removeItem(STORAGE_KEY);
    showToast('info', 'Données réinitialisées', 'Le prototype a été remis aux données d’origine de démonstration.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeView,
        users,
        permitTypes,
        applications,
        payments,
        permits,
        notifications,
        activityLogs,
        toasts,
        selectedApplicationId,
        selectedPermitId,
        verificationQueryId,
        setActiveView,
        setSelectedApplicationId,
        setSelectedPermitId,
        setVerificationQueryId,
        showToast,
        dismissToast,
        login,
        quickLogin,
        logout,
        registerCitizen,
        createNewApplication,
        updateApplicationDraft,
        submitApplicationForReview,
        processSimulatedPayment,
        adminApproveApplication,
        adminRejectApplication,
        adminRequestChanges,
        adminUpdateDocStatus,
        savePermitType,
        togglePermitTypeActive,
        toggleUserStatus,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        addActivityLog,
        resetToDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
