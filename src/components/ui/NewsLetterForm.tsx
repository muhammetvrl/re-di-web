import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const NewsletterForm = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would send the email to your backend
    console.log('Subscribing email:', email);
    setIsSubmitted(true);
    setEmail('');
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-2'>
      {isSubmitted ? (
        <p className='text-sm text-accent-blue animate-fade-in'>
          {t('ui.newsletterForm.thankYou')}
        </p>
      ) : (
        <>
          <div className='relative'>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('ui.newsletterForm.emailPlaceholder')}
              className='w-full px-4 py-2 rounded-md border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-accent-blue'
              required
            />
          </div>
          <button
            type='submit'
            className='w-full bg-accent-blue text-gray-800 font-medium py-2 px-4 rounded-md hover:bg-accent-blue/90 transition-colors'
          >
            {t('ui.newsletterForm.subscribe')}
          </button>
        </>
      )}
    </form>
  );
};

export default NewsletterForm;
