import { useState, useEffect } from 'react';
import { Header, Sidebar } from './components/Navigation';
import { Dashboard, SIPSimulator, LoanSimulator, InflationSimulator, RetirementPlanner, GoalPlanner, Settings } from './pages';
import { useTheme, CurrencyProvider } from './hooks';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useTheme();
  useEffect(() => {
    const theme = localStorage.getItem('finance_simulator_data');
    if (theme) {
      try {
        const data = JSON.parse(theme);
        if (data.preferences?.theme) {
          document.documentElement.classList.add(data.preferences.theme);
        }
      } catch {}
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={handleNavigate} />;
      case 'sip': return <SIPSimulator />;
      case 'loan': return <LoanSimulator />;
      case 'inflation': return <InflationSimulator />;
      case 'retirement': return <RetirementPlanner />;
      case 'goals': return <GoalPlanner />;
      case 'settings': return <Settings />;
      default: return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <CurrencyProvider>
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex">
        <Sidebar currentPage={currentPage} onNavigate={handleNavigate} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 lg:ml-64 p-4 lg:p-6 min-h-[calc(100vh-4rem)]">
          <div className="max-w-7xl mx-auto">{renderPage()}</div>
        </main>
      </div>
    </div>
    </CurrencyProvider>
  );
}

export default App;
