import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ThreeBackground from '../components/ThreeBackground';
import DemoModal from '../components/DemoModal';
import OnboardingModal from '../components/OnboardingModal';
import { useAppStore } from '../store/useAppStore';

import Landing from '../pages/Landing/Landing';
import SignIn from '../pages/Auth/SignIn';
import SignUp from '../pages/Auth/SignUp';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import ResetPassword from '../pages/Auth/ResetPassword';
import Profile from '../pages/Profile/Profile';
import QA from '../pages/QA/QA';
import Tasks from '../pages/Tasks/Tasks';
import Community from '../pages/Community/Community';
import Blogs from '../pages/Blogs/Blogs';
import PrivacyPolicy from '../pages/Legal/PrivacyPolicy';
import TermsOfService from '../pages/Legal/TermsOfService';
import SecurityStandards from '../pages/Legal/SecurityStandards';

// Auto Scroll To Top Component on Route / Search Query Navigation
const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search]);

  return null;
};

// Protected Route Wrapper - Requires Authenticated User Session
const ProtectedRoute = ({ children }) => {
  const { user } = useAppStore();
  if (!user) {
    return <Navigate to="/signin" replace />;
  }
  return children;
};

const AppRoutes = () => {
  const { theme } = useAppStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen flex flex-col bg-white text-black dark:bg-black dark:text-white transition-colors duration-300 selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black">
        {/* Ambient Subtle Background */}
        <ThreeBackground />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Global Demo Modal Popup */}
        <DemoModal />

        {/* First Time OAuth User Onboarding Popup */}
        <OnboardingModal />

        {/* Dynamic Route Pages */}
        <main className="flex-1 relative z-10">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/security" element={<SecurityStandards />} />
            
            {/* Protected Workspace Content Routes */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/qa"
              element={
                <ProtectedRoute>
                  <QA />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Tasks />
                </ProtectedRoute>
              }
            />
            <Route
              path="/community"
              element={
                <ProtectedRoute>
                  <Community />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blogs"
              element={
                <ProtectedRoute>
                  <Blogs />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default AppRoutes;