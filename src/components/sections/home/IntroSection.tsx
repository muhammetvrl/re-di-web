import { motion } from 'framer-motion';
import Section from '../../ui/sections/Section';
import { useTranslation } from 'react-i18next';

const IntroSection = () => {
  const { t } = useTranslation();
  return (
    <Section>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className='max-w-4xl mx-auto text-center'
      >
        <h2 className='text-2xl md:text-3xl font-semibold font-raleway mb-6 text-gray-900'>
          {t('home.introSection.title')}
        </h2>
        <p className='text-lg text-gray-600 mb-8 leading-relaxed'>
          {t('home.introSection.description')}
        </p>
      </motion.div>
    </Section>
  );
};

export default IntroSection;
