import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/buttons/Button';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSolutions = () => setIsSolutionsOpen(!isSolutionsOpen);

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${
      isActive ? 'text-primary-blue font-semibold' : 'text-gray-700 hover:text-primary-blue'
    }`;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className='container mx-auto px-4 md:px-6'>
        <div className='flex justify-between items-center'>
          <Link to='/' className='flex items-center'>
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className='hidden md:flex items-center space-x-1'>
            <NavLink to='/' className={navLinkClasses}>
              {t('layout.header.home')}
            </NavLink>
            <NavLink to='/about' className={navLinkClasses}>
              {t('layout.header.aboutUs')}
            </NavLink>
            <div className='relative group'>
              <button
                className='px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-blue flex items-center'
                onClick={() => setIsSolutionsOpen(false)}
              >
                {t('layout.header.solutions')}
                <ChevronDown size={16} className='ml-1' />
              </button>
              <div className='absolute left-0 top-full pt-2 w-56'>
                <div className='rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out'>
                  <div className='py-1' role='menu' aria-orientation='vertical'>
                    <NavLink
                      to='/solutions/disaster-pack'
                      className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                      role='menuitem'
                    >
                      {t('layout.header.disasterPack')}
                    </NavLink>
                    <NavLink
                      to='/solutions/esg-pack'
                      className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                      role='menuitem'
                    >
                      {t('layout.header.esgPack')}
                    </NavLink>
                  </div>
                </div>
              </div>
            </div>
            <NavLink to='/resources' className={navLinkClasses}>
              {t('layout.header.resources')}
            </NavLink>
            <NavLink to='/blog' className={navLinkClasses}>
              {t('layout.header.blog')}
            </NavLink>

            <div className='ml-4 flex items-center space-x-2'>
              <Button
                variant='primary'
                size='sm'
                href='mailto:info@useredi.com?subject=Demo Talebi'
              >
                {t('layout.header.bookDemo')}
              </Button>

              <Button variant='outline' size='sm' onClick={() => window.open('/login', '_blank')}>
                {t('layout.header.login')}
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className='md:hidden flex items-center'>
            <button onClick={toggleMenu} className='text-gray-800 hover:text-primary-blue'>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className='md:hidden pt-4 pb-4 space-y-2 animate-slide-down'>
            <NavLink
              to='/'
              className='block py-2 px-4 text-base font-medium hover:bg-gray-100 rounded-md'
              onClick={toggleMenu}
            >
              {t('layout.header.home')}
            </NavLink>
            <NavLink
              to='/about'
              className='block py-2 px-4 text-base font-medium hover:bg-gray-100 rounded-md'
              onClick={toggleMenu}
            >
              {t('layout.header.aboutUs')}
            </NavLink>
            <div>
              <button
                onClick={toggleSolutions}
                className='w-full text-left flex items-center justify-between py-2 px-4 text-base font-medium hover:bg-gray-100 rounded-md'
              >
                {t('layout.header.solutions')}
                <ChevronDown
                  size={16}
                  className={`transform transition-transform duration-200 ${
                    isSolutionsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isSolutionsOpen && (
                <div className='pl-4 space-y-2 mt-2'>
                  <NavLink
                    to='/solutions/disaster-pack'
                    className='block py-2 px-4 text-sm font-medium hover:bg-gray-100 rounded-md'
                    onClick={toggleMenu}
                  >
                    {t('layout.header.disasterPack')}
                  </NavLink>
                  <NavLink
                    to='/solutions/esg-pack'
                    className='block py-2 px-4 text-sm font-medium hover:bg-gray-100 rounded-md'
                    onClick={toggleMenu}
                  >
                    {t('layout.header.esgPack')}
                  </NavLink>
                </div>
              )}
            </div>
            <NavLink
              to='/resources'
              className='block py-2 px-4 text-base font-medium hover:bg-gray-100 rounded-md'
              onClick={toggleMenu}
            >
              {t('layout.header.resources')}
            </NavLink>
            <NavLink
              to='/blog'
              className='block py-2 px-4 text-base font-medium hover:bg-gray-100 rounded-md'
              onClick={toggleMenu}
            >
              {t('layout.header.blog')}
            </NavLink>
            <div className='pt-2 pb-1'>
              <Button
                variant='primary'
                fullWidth
                href='mailto:info@useredi.com?subject=Demo Talebi'
              >
                {t('layout.header.bookDemo')}
              </Button>
            </div>
            <div className='pt-2 pb-1'>
              <Button
                variant='outline'
                fullWidth
                onClick={() => {
                  toggleMenu();
                  window.open('/login', '_blank');
                }}
              >
                {t('layout.header.login')}
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
