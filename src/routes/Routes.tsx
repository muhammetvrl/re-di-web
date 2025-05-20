import { Routes as RouterRoutes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import ComingSoon from '../pages/ComingSoon';

const Routes = () => {
  return (
    <RouterRoutes>
      <Route path='/' element={<LandingPage />} />
      <Route path='/coming-soon' element={<ComingSoon />} />
    </RouterRoutes>
  );
};

export default Routes;
