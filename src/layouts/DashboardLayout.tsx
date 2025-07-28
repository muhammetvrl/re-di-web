import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { HelpCircle, User, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { t } = useTranslation();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  // Get current route to determine page title
  const location = useLocation();

  // Router navigation helper
  const navigate = useNavigate();

  const pageTitle = location.pathname.startsWith('/builder')
    ? t('dashboardLayout.pageTitles.builder')
    : location.pathname.startsWith('/reports')
      ? t('dashboardLayout.pageTitles.reports')
      : location.pathname.startsWith('/assessment')
        ? t('dashboardLayout.pageTitles.assessment')
        : location.pathname.startsWith('/risk-map')
          ? t('dashboardLayout.pageTitles.dashboard')
          : '';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Logout handler
  const handleLogout = () => {
    // Clear stored role (and any other user info if needed)
    localStorage.removeItem('role');
    // Close the profile dropdown
    setProfileOpen(false);
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className='min-h-screen flex flex-col bg-gray-50'>
      {/* Top bar */}
      <header className='h-12 sticky top-0 border-b bg-white px-4 flex items-center justify-between shadow-sm'>
        <div className='text-lg font-semibold text-gray-800'>{pageTitle}</div>
        <div className='flex items-center space-x-4'>
          <button
            className='text-gray-600 hover:text-primary-blue'
            aria-label={t('dashboardLayout.helpAria')}
          >
            <HelpCircle size={20} />
          </button>
          <div className='relative' ref={profileRef}>
            <button
              onClick={() => setProfileOpen((prev) => !prev)}
              className='w-6 h-6 rounded-full bg-primary-blue text-white flex items-center justify-center text-xs font-semibold focus:outline-none'
              aria-label={t('dashboardLayout.userMenuAria')}
            >
              JD
            </button>

            {profileOpen && (
              <div className='absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg z-50'>
                <Link
                  to='#'
                  className='flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 space-x-2'
                  onClick={() => setProfileOpen(false)}
                >
                  <User size={16} />
                  <span>{t('dashboardLayout.profile')}</span>
                </Link>
                <Link
                  to='#'
                  className='flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 space-x-2'
                  onClick={() => setProfileOpen(false)}
                >
                  <SettingsIcon size={16} />
                  <span>{t('dashboardLayout.settings')}</span>
                </Link>
                <button
                  className='w-full flex items-center text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 space-x-2'
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  <span>{t('dashboardLayout.logout')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className=''>{children || <Outlet />}</main>
    </div>
  );
};

export default DashboardLayout;
