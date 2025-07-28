import { useState } from 'react';
import { ArrowUp, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const quickLinks = [
  {
    titleKey: 'chatbot.quickLinks.0.title',
    descKey: 'chatbot.quickLinks.0.desc',
    path: '/builder',
  },
  {
    titleKey: 'chatbot.quickLinks.1.title',
    descKey: 'chatbot.quickLinks.1.desc',
    path: '/assessment',
  },
  {
    titleKey: 'chatbot.quickLinks.2.title',
    descKey: 'chatbot.quickLinks.2.desc',
    path: '/reports',
  },
];

const ChatView: React.FC = () => {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const navigate = useNavigate();

  const role = localStorage.getItem('role');

  // Determine which quick-link buttons should be visible based on the user's role
  const visibleLinks = quickLinks.filter((link) => {
    if (role === 'admin') {
      // Admins should not see any quick-link buttons
      return false;
    }
    if (role === 'customer') {
      // Customers should see everything except the GAP Analysis button
      return link.titleKey !== 'chatbot.quickLinks.0.title';
    }
    // For any other role (or if no role is set), show all buttons
    return true;
  });

  return (
    <div className='w-full max-w-[95vw] ms:max-w-[90vw] mm:max-w-[85vw] ml:max-w-[80vw] sm:max-w-[75vw] md:max-w-[70vw] lg:max-w-[65vw] flex flex-col'>
      <h3 className='text-lg ms:text-xl mm:text-2xl ml:text-2xl sm:text-3xl md:text-4xl font-normal text-center text-gray-900 mb-4 ms:mb-6 mm:mb-8 ml:mb-10'>
        {t('chatbot.heading')}
      </h3>

      <div className='flex flex-col justify-end w-full'>
        {/* Chat Input */}
        <div className='w-full flex items-center justify-center'>
          <div className='w-full bg-white flex justify-between items-center rounded-2xl ms:rounded-3xl border border-gray-200 shadow px-4 ms:px-5 mm:px-6 py-3 ms:py-4 gap-1 max-w-2xl min-h-[60px] ms:min-h-[72px]'>
            <input
              type='text'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className='w-full bg-transparent outline-none border-none text-base ms:text-lg text-gray-800 placeholder-gray-400 px-2 py-2 ms:py-3 rounded-xl mb-2'
              placeholder={t('chatbot.inputPlaceholder')}
            />
            {input && (
              <button
                className='w-8 h-8 ms:w-10 ms:h-10 rounded-full bg-black flex items-center justify-center'
                aria-label={t('chatbot.sendMessageAria')}
              >
                <ArrowUp className='w-4 h-4 ms:w-5 ms:h-5 text-white' />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Links Buttons */}
      <div className='flex justify-center w-full mt-6 ms:mt-8 mm:mt-10'>
        <div className='w-full flex flex-col gap-4 sm:flex-row sm:gap-6 sm:justify-center max-w-full lg:max-w-4xl mx-auto'>
          {visibleLinks.map((link) => (
            <button
              key={link.titleKey}
              className='md:w-[18rem] lg:w-[20rem] flex items-center justify-between px-6 py-4 rounded-2xl bg-gradient-to-br from-primary-blue/10 via-accent-blue/20 to-transparent border border-primary-blue/10 hover:bg-primary-blue/10 transition text-left shadow-sm'
              onClick={() => link.path !== '#' && navigate(link.path)}
            >
              <span className='flex flex-col items-start'>
                <span className='font-semibold text-base text-gray-900 mb-1'>
                  {t(link.titleKey)}
                </span>
                <span className='text-sm text-gray-600'>{t(link.descKey)}</span>
              </span>
              <ChevronRight className='w-5 h-5 text-primary-blue ml-3 flex-shrink-0' />
            </button>
          ))}
        </div>
      </div>

      <div className='text-xs ms:text-sm text-gray-400 text-center mt-4 ms:mt-6 mm:mt-8'>
        {t('chatbot.footer')}
      </div>
    </div>
  );
};

export default ChatView;
