import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from '../../ui/buttons/Button';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const { t } = useTranslation();
  return (
    <section className='pt-32 pb-20 md:pt-40 md:pb-28 bg-gray-50 relative overflow-hidden'>
      <div className='container mx-auto px-4 md:px-6 relative z-10'>
        <div className='max-w-4xl mx-auto text-center mb-12'>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='text-4xl md:text-5xl lg:text-6xl font-bold font-raleway leading-tight mb-6'
          >
            <span className='text-primary-blue'>{t('home.heroSection.reveal')}</span>{' '}
            <span className='text-primary-red'>{t('home.heroSection.resolve')}</span>{' '}
            <span>{t('home.heroSection.ready')}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto'
          >
            {t('home.heroSection.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='flex flex-col sm:flex-row justify-center gap-4'
          >
            <Button variant='primary' size='lg' href='mailto:info@useredi.com?subject=Demo Talebi'>
              {t('home.heroSection.bookDemo')}
            </Button>
            <Button variant='outline' size='lg'>
              {t('home.heroSection.learnMore')} <ArrowRight size={16} className='ml-2' />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Background Elements */}
      <div className='absolute top-0 left-0 w-full h-full overflow-hidden'>
        <div className='absolute top-0 right-0 w-1/3 h-1/3 bg-accent-blue opacity-10 rounded-bl-full'></div>
        <div className='absolute bottom-0 left-0 w-1/4 h-1/4 bg-primary-blue opacity-5 rounded-tr-full'></div>
      </div>
    </section>
  );
};

export default HeroSection;
