import { Routes as RouterRoutes, Route } from 'react-router-dom';
import Layout from '../layouts/Layout';
import DashboardLayout from '../layouts/DashboardLayout';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import DisasterPackPage from '../pages/DisasterPackPage';
import ESGPackPage from '../pages/ESGPackPage';
import ResourcesPage from '../pages/ResourcesPage';
import BlogPage from '../pages/BlogPage';
import LoginPage from '../pages/auth/LoginPage';
import ChatBotPage from '../pages/ChatBotPage';
import AlertsPage from '../pages/AlertsPage';
import TemplateBuilderPage from '../pages/TemplateBuilderPage';
import AssessmentPage from '../pages/AssessmentPage';
import ReportsPage from '../pages/ReportsPage';
import RiskMapPage from '../pages/RiskMapPage';
import NotFoundPage from '../pages/NotFoundPage';

const Routes = () => {
  return (
    <RouterRoutes>
      {/* Marketing / public site */}
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path='about' element={<AboutPage />} />
        <Route path='solutions/disaster-pack' element={<DisasterPackPage />} />
        <Route path='solutions/esg-pack' element={<ESGPackPage />} />
        <Route path='resources' element={<ResourcesPage />} />
        <Route path='blog' element={<BlogPage />} />
      </Route>
      <Route path='login' element={<LoginPage />} />
      <Route path='chatbot' element={<ChatBotPage />} />
      <Route path='alerts' element={<AlertsPage />} />
      {/* Authenticated dashboard */}
      <Route element={<DashboardLayout />}>
        <Route path='builder' element={<TemplateBuilderPage />} />
        <Route path='assessment' element={<AssessmentPage />} />
        <Route path='reports' element={<ReportsPage />} />
        <Route path='risk-map' element={<RiskMapPage />} />
      </Route>

      {/* Error pages - handle specific error codes */}
      <Route path='404' element={<NotFoundPage />} />
      <Route path='500' element={<NotFoundPage />} />
      <Route path='403' element={<NotFoundPage />} />
      <Route path='401' element={<NotFoundPage />} />

      {/* Fallback 404 - catches all other invalid routes */}
      <Route path='*' element={<NotFoundPage />} />
    </RouterRoutes>
  );
};

export default Routes;
