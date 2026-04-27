import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import AlertBanner from './components/alerts/AlertBanner';
import Dashboard from './pages/Dashboard';
import LiveMonitoring from './pages/LiveMonitoring';
import Alerts from './pages/Alerts';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { ALERT_LOG } from './data/mockData';
import socketService from './services/socketService';

export default function App() {
  const [bannerAlert, setBannerAlert] = useState(null);
  const [sidebarWidth, setSidebarWidth] = useState(240);

  // Initialize socket connection
  useEffect(() => {
    socketService.connect();

    // Listen for new alerts from backend
    socketService.onAlert((alert) => {
      setBannerAlert(alert);
    });

    return () => socketService.disconnect();
  }, []);

  // Demo: show a banner alert after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setBannerAlert(ALERT_LOG[0]);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const activeAlertCount = ALERT_LOG.filter(a => !a.acknowledged).length;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface-900">
        {/* Alert Banner — floats above everything */}
        <AlertBanner
          alert={bannerAlert}
          onDismiss={() => setBannerAlert(null)}
        />

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="ml-[240px] transition-all duration-250">
          <TopBar alertCount={activeAlertCount} />

          <main className="p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/monitoring" element={<LiveMonitoring />} />
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
