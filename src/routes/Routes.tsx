import { Routes as RouterRoutes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import ComingSoon from '../pages/ComingSoon';
// import DashboardPage from '../pages/DashboardPage';
// import CrisisAlertPage from '../pages/CrisisAlertPage';

const Routes = () => {
  return (
    <RouterRoutes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/coming-soon' element={<ComingSoon />} />
      {/* <Route path='/dashboard' element={<DashboardPage />} />
      <Route path='/crisis-alert' element={<CrisisAlertPage />} /> */}
    </RouterRoutes>
  );
};

export default Routes;
