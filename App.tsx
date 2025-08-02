import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OCMPortfolioProjectWorkbenchPage from './pages/OCMPortfolioProjectWorkbenchPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import { RoutePath } from './constants';
import { DataProvider } from './contexts/DataContext';
import OCMReportingPage from './pages/OCMReportingPage';
import OCMWorkbenchSetupPage from './pages/OCMWorkbenchSetupPage';
import ProjectAssetsPage from './pages/ProjectAssetsPage';
import OCMEngagementHubPage from './pages/OCMEngagementHubPage';
import AboutRoadmapPage from './pages/AboutRoadmapPage';
import DesignDevelopmentPage from './pages/DesignDevelopmentPage';
import FinancePage from './pages/FinancePage';
import HumanResourcesPage from './pages/HumanResourcesPage';
import ManufacturingPage from './pages/ManufacturingPage';
import TestingPage from './pages/TestingPage';
import TeamOperationsPage from './pages/TeamOperationsPage';
import MediaMarketingPage from './pages/MediaMarketingPage';
import SafetyPage from './pages/SafetyPage';
import RegulatoryPage from './pages/RegulatoryPage';
import PortfolioOfficePage from './pages/PortfolioOfficePage';
import DocumentLibraryPage from './pages/DocumentLibraryPage';
import MeetTheTeamPage from './pages/MeetTheTeamPage';
import ArticlesPage from './pages/ArticlesPage';
import NewslettersPage from './pages/NewslettersPage';
import ProjectHubPage from './pages/ProjectHubPage';
import ProjectModalPage from './pages/ProjectModalPage';

// Placeholder components for other routes
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold text-center text-[#91CB7E]">{title}</h1>
    <p className="text-center mt-4 text-[#E0E9CE]">This page is under construction or is a placeholder for a newly created item.</p>
    <img src={`https://picsum.photos/seed/${title.replace(/\s+/g, '')}/1200/600`} alt="Placeholder" className="mt-8 rounded-lg shadow-xl mx-auto" />
  </div>
);

const AppContent: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // On initial mount (i.e., page load or refresh), check the path.
    // If it's not the root or home path, redirect to the home page.
    // This ensures the application always starts at the main Technology Hub.
    const isHomePage = location.pathname === '/' || location.pathname === RoutePath.HOME;
    if (!isHomePage && sessionStorage.getItem('isInitialLoad') !== 'false') {
      navigate(RoutePath.HOME, { replace: true });
    }
    sessionStorage.setItem('isInitialLoad', 'false');
  }, [navigate]); // The empty dependency array ensures this effect runs only once on mount.

  return (
    <div className="dark">
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#005859] to-[#003a3d]">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <Header onMenuClick={() => setIsSidebarOpen(true)} />

            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path={RoutePath.HOME} element={<HomePage />} />
                    <Route path={RoutePath.OCM_PORTFOLIO_PROJECT_WORKBENCH} element={<OCMPortfolioProjectWorkbenchPage />} />
                    
                    {/* New Project Hub and Modal Routes */}
                    <Route path="/project/:projectId" element={<ProjectHubPage />} />
                    <Route path="/project/:projectId/:tab" element={<ProjectModalPage />} />

                    <Route path="/module/:moduleId" element={<PlaceholderPage title="Module Detail" />} />
                    <Route path={RoutePath.OCM_CONFIG} element={<OCMEngagementHubPage />} />
                    <Route path={RoutePath.OCM_ENGAGEMENT_ROADMAP} element={<AboutRoadmapPage />} />
                    <Route path={RoutePath.OCM_ENGAGEMENT} element={<OCMWorkbenchSetupPage />} />
                    <Route path={RoutePath.OCM_ADMIN} element={<PlaceholderPage title="OCM Admin Backend" />} />
                    <Route path={RoutePath.OCM_REPORTING} element={<OCMReportingPage />} />
                    <Route path={RoutePath.OCM_PROJECT_ASSETS} element={<ProjectAssetsPage />} />
                    <Route path={RoutePath.SETTINGS} element={<PlaceholderPage title="Settings" />} />

                    {/* Programme Routes */}
                    <Route path={RoutePath.PROGRAMME_PORTFOLIO_OFFICE} element={<PortfolioOfficePage />} />
                    <Route path={RoutePath.PROGRAMME_DESIGN_DEVELOPMENT} element={<DesignDevelopmentPage />} />
                    <Route path={RoutePath.PROGRAMME_FINANCE} element={<FinancePage />} />
                    <Route path={RoutePath.PROGRAMME_HUMAN_RESOURCES} element={<HumanResourcesPage />} />
                    <Route path={RoutePath.PROGRAMME_MANUFACTURING} element={<ManufacturingPage />} />
                    <Route path={RoutePath.PROGRAMME_TESTING} element={<TestingPage />} />
                    <Route path={RoutePath.PROGRAMME_TEAM_OPERATIONS} element={<TeamOperationsPage />} />
                    <Route path={RoutePath.PROGRAMME_MEDIA_MARKETING} element={<MediaMarketingPage />} />
                    <Route path={RoutePath.PROGRAMME_SAFETY} element={<SafetyPage />} />
                    <Route path={RoutePath.PROGRAMME_REGULATORY} element={<RegulatoryPage />} />
                    <Route path={RoutePath.PROGRAMME_DOCUMENT_LIBRARY} element={<DocumentLibraryPage />} />

                    {/* Meet The Team Route */}
                    <Route path={RoutePath.TEAM_DETAIL_PAGE} element={<MeetTheTeamPage />} />

                    {/* News & Insights Route */}
                    <Route path={RoutePath.NEWS_ARTICLES} element={<ArticlesPage />} />
                    <Route path={RoutePath.NEWS_NEWSLETTERS} element={<NewslettersPage />} />
                </Routes>
            </main>
            <Footer />
        </div>
    </div>
  );
};

const App: React.FC = () => {
  // Clear the flag on first entry to the app in a session
  useEffect(() => {
    sessionStorage.setItem('isInitialLoad', 'true');
  }, []);

  return (
    <DataProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </DataProvider>
  );
};

export default App;