import { Link } from 'react-router-dom';
import { Mail, Linkedin, Twitter } from 'lucide-react';
import Logo from '../ui/Logo';

import { useTranslation } from 'react-i18next';
import NewsletterForm from '../ui/NewsLetterForm';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className='bg-gray-800 text-white pt-16 pb-8'>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12'>
          <div>
            <Logo light />
            <p className='mt-4 text-gray-300 text-sm'>{t('layout.footer.description')}</p>
            <div className='flex mt-6 space-x-4'>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noopener noreferrer'
                className='text-gray-300 hover:text-white transition'
                aria-label='LinkedIn'
              >
                <Linkedin size={20} />
              </a>
              <a
                href='https://twitter.com'
                target='_blank'
                rel='noopener noreferrer'
                className='text-gray-300 hover:text-white transition'
                aria-label='Twitter'
              >
                <Twitter size={20} />
              </a>
              <a
                href='mailto:contact@redi-platform.com'
                className='text-gray-300 hover:text-white transition'
                aria-label='Email'
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className='text-lg font-semibold mb-4 font-raleway'>
              {t('layout.footer.solutions')}
            </h3>
            <ul className='space-y-3'>
              <li>
                <Link
                  to='/solutions/disaster-pack'
                  className='text-gray-300 hover:text-white transition'
                >
                  {t('layout.footer.disasterRiskPack')}
                </Link>
              </li>
              <li>
                <Link
                  to='/solutions/esg-pack'
                  className='text-gray-300 hover:text-white transition'
                >
                  {t('layout.footer.esgRiskPack')}
                </Link>
              </li>
              <li>
                <span className='text-gray-400'>
                  {t('layout.footer.climatePack')}{' '}
                  <span className='text-xs'>({t('layout.footer.comingSoon')})</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='text-lg font-semibold mb-4 font-raleway'>
              {t('layout.footer.company')}
            </h3>
            <ul className='space-y-3'>
              <li>
                <Link to='/about' className='text-gray-300 hover:text-white transition'>
                  {t('layout.footer.aboutUs')}
                </Link>
              </li>
              <li>
                <Link to='/resources' className='text-gray-300 hover:text-white transition'>
                  {t('layout.footer.resources')}
                </Link>
              </li>
              <li>
                <Link to='/contact' className='text-gray-300 hover:text-white transition'>
                  {t('layout.footer.contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className='text-lg font-semibold mb-4 font-raleway'>
              {t('layout.footer.newsletter')}
            </h3>
            <p className='text-gray-300 text-sm mb-4'>{t('layout.footer.newsletterDescription')}</p>
            <NewsletterForm />
          </div>
        </div>

        <div className='border-t border-gray-700 pt-8'>
          <div className='flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm'>
            <div className='mb-4 md:mb-0'>
              &copy; {new Date().getFullYear()} RE-DI. {t('layout.footer.rightsReserved')}
            </div>
            <div className='flex space-x-6'>
              <Link to='/privacy' className='hover:text-white transition'>
                {t('layout.footer.privacyPolicy')}
              </Link>
              <Link to='/terms' className='hover:text-white transition'>
                {t('layout.footer.termsOfService')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
