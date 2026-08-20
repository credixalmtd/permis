import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DemoBanner } from './components/common/DemoBanner';
import { Navbar } from './components/common/Navbar';
import { ToastContainer } from './components/common/ToastContainer';

// Public views
import { HomeView } from './components/public/HomeView';
import { HowItWorksSection } from './components/public/HowItWorksSection';
import { PermitTypesSection } from './components/public/PermitTypesSection';
import { PublicVerificationView } from './components/public/PublicVerificationView';

// Auth views
import { LoginView } from './components/auth/LoginView';
import { RegisterView } from './components/auth/RegisterView';

// Citizen views
import { CitizenDashboard } from './components/citizen/CitizenDashboard';
import { NewApplicationWizard } from './components/citizen/NewApplicationWizard';
import { ApplicationDetailView } from './components/citizen/ApplicationDetailView';
import { CitizenPermitsView } from './components/citizen/CitizenPermitsView';
import { CitizenDocumentsView } from './components/citizen/CitizenDocumentsView';
import { CitizenPaymentsView } from './components/citizen/CitizenPaymentsView';

// Admin views
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminApplicationsListView } from './components/admin/AdminApplicationsListView';
import { AdminApplicationReviewView } from './components/admin/AdminApplicationReviewView';
import { AdminPermitsManagementView } from './components/admin/AdminPermitsManagementView';
import { AdminStatisticsView } from './components/admin/AdminStatisticsView';
import { AdminUsersManagementView } from './components/admin/AdminUsersManagementView';

const AppContent: React.FC = () => {
  const { activeView } = useApp();

  const renderCurrentView = () => {
    switch (activeView) {
      // Public Views
      case 'home':
        return <HomeView />;
      case 'how_it_works':
        return <HowItWorksSection />;
      case 'permit_types':
        return <PermitTypesSection />;
      case 'public_verification':
        return <PublicVerificationView />;

      // Auth Views
      case 'login':
        return <LoginView />;
      case 'register':
        return <RegisterView />;

      // Citizen Views
      case 'citizen_dashboard':
        return <CitizenDashboard />;
      case 'citizen_new_application':
        return <NewApplicationWizard />;
      case 'citizen_application_detail':
        return <ApplicationDetailView />;
      case 'citizen_permits':
        return <CitizenPermitsView />;
      case 'citizen_documents':
        return <CitizenDocumentsView />;
      case 'citizen_payments':
        return <CitizenPaymentsView />;

      // Admin Views
      case 'admin_dashboard':
        return <AdminDashboard />;
      case 'admin_applications':
        return <AdminApplicationsListView />;
      case 'admin_review':
        return <AdminApplicationReviewView />;
      case 'admin_permits':
        return <AdminPermitsManagementView />;
      case 'admin_statistics':
        return <AdminStatisticsView />;
      case 'admin_users':
        return <AdminUsersManagementView />;

      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      {/* 1. Fast evaluator demo toolbar */}
      <DemoBanner />

      {/* 2. Main Institutional Navbar */}
      <Navbar />

      {/* 3. Main View Slot */}
      <main className="flex-1">
        {renderCurrentView()}
      </main>

      {/* 4. Global Toast Notifications Container */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
