import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AnnouncementModal } from './components/AnnouncementModal';
import { ScrollToTop } from './components/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { ResumeHubPage } from './pages/ResumeHubPage';
import { ResumeBuilderPage } from './pages/ResumeBuilderPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { ResumeChatPage } from './pages/ResumeChatPage';
import { ResumeReferencePage } from './pages/ResumeReferencePage';
import { InterviewPrepLandingPage } from './pages/InterviewPrepLandingPage';
import { MockInterviewSetupPage } from './pages/MockInterviewSetupPage';
import { ActiveInterviewPage } from './pages/ActiveInterviewPage';
import { PerformanceReportPage } from './pages/PerformanceReportPage';
import { InterviewDashboardPage } from './pages/InterviewDashboardPage';
import { CompaniesPage } from './pages/CompaniesPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string; avatar?: string } | null>(() => {
    const saved = localStorage.getItem('prep2ready_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    // Default initial mock logged-in state matching Figma screen (Jeevamani)
    return {
      name: 'Jeevamani',
      email: 'Jeevamani@example.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    };
  });

  const [knowMoreOpen, setKnowMoreOpen] = useState(false);

  const handleLoginSuccess = (userData: { name: string; email: string; avatar?: string }) => {
    setUser(userData);
    localStorage.setItem('prep2ready_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('prep2ready_user');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#1E293B]">
        {/* Navbar */}
        <Navbar
          user={user}
          onLogout={handleLogout}
          onOpenKnowMore={() => setKnowMoreOpen(true)}
        />

        {/* Main Content View */}
        <main className="flex-1">
          <Routes>
            {/* Core Home Route */}
            <Route path="/" element={<HomePage />} />

            {/* Resume Studio Routes */}
            <Route path="/resume-hub" element={<ResumeHubPage />} />
            <Route path="/resume-builder" element={<ResumeBuilderPage />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/resume-chat" element={<ResumeChatPage />} />
            <Route path="/resume-reference" element={<ResumeReferencePage />} />

            {/* Interview Prep Routes */}
            <Route path="/interview-prep" element={<InterviewPrepLandingPage />} />
            <Route path="/mock-interview-setup" element={<MockInterviewSetupPage />} />
            <Route path="/active-interview" element={<ActiveInterviewPage />} />
            <Route path="/performance-report" element={<PerformanceReportPage />} />
            <Route path="/interview-dashboard" element={<InterviewDashboardPage />} />

            {/* Companies & General */}
            <Route path="/companies" element={<CompaniesPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />

            {/* Auth Routes */}
            <Route
              path="/login"
              element={<LoginPage onLoginSuccess={handleLoginSuccess} />}
            />
            <Route
              path="/signup"
              element={<SignupPage onSignupSuccess={handleLoginSuccess} />}
            />

            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Announcement Modal ("Know More") */}
        <AnnouncementModal
          isOpen={knowMoreOpen}
          onClose={() => setKnowMoreOpen(false)}
        />
      </div>
    </Router>
  );
}
