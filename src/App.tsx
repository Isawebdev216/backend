import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProtectedRoute } from './components/ProtectedRoute';

// Eager load Login for better UX
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Devices from './pages/Devices';
import Automation from './pages/Automation';
import Analytics from './pages/Analytics';
import ApiWebhooks from './pages/ApiWebhooks';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';

// Lazy load dashboard pages for code splitting
// const Dashboard = lazy(() => import('./pages/Dashboard'));
// const Devices = lazy(() => import('./pages/Devices'));
// const Automation = lazy(() => import('./pages/Automation'));
// const Analytics = lazy(() => import('./pages/Analytics'));
// const ApiWebhooks = lazy(() => import('./pages/ApiWebhooks'));
// const Settings = lazy(() => import('./pages/Settings'));
// const NotFound = lazy(() => import('./pages/NotFound'));

// Loading component
const LoadingScreen = () => (
  <div className="min-h-screen bg-dark flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gray-400">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#0A4531',
            color: '#E5E7EB',
            border: '1px solid #DA9928',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#E5E7EB',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#E5E7EB',
            },
          },
        }}
      />
      
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/devices"
            element={
              <ProtectedRoute>
                <Devices />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/automation"
            element={
              <ProtectedRoute>
                <Automation />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/api"
            element={
              <ProtectedRoute>
                <ApiWebhooks />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
