import  { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { Dashboard } from './components/Dashboard';
import { SurveyManagement } from './components/SurveyManagement';
import { TicketManagement } from './components/TicketManagement';
import { Notifications } from './components/Notifications';
import { Escalation } from './components/Escalation';
import { UserManagement } from './components/UserManagement';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import './styles/globals.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, _setUser] = useState({ name: 'Michael', role: 'Admin' });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('login');
  };

  // Modified navigation handler to prevent access to settings
  const handleNavigation = (page: string) => {
    if (page === 'settings') {
      // Prevent navigation to settings - settings module is disabled
      return;
    }
    setCurrentPage(page);
  };

  if (!isAuthenticated) {
    if (currentPage === 'signup') {
      return <SignupPage onSwitchToLogin={() => setCurrentPage('login')} onSignup={handleLogin} />;
    }
    return <LoginPage onSwitchToSignup={() => setCurrentPage('signup')} onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'survey-management':
        return <SurveyManagement />;
      case 'ticket-management':
        return <TicketManagement />;
      case 'notifications':
        return <Notifications />;
      case 'escalation':
        return <Escalation />;
      case 'user-management':
        return <UserManagement />;
      // Settings case removed - module is disabled
      // Survey Response case removed - module is disabled
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'Roboto, system-ui, -apple-system, sans-serif' }}>
      <div className="flex">
        <Sidebar 
          currentPage={currentPage} 
          onPageChange={handleNavigation}
          onLogout={handleLogout}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <div className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <Header user={user} currentPage={currentPage} />
          <main className="p-6">
            {renderPage()}
          </main>
        </div>
      </div>
    </div>
  );
}