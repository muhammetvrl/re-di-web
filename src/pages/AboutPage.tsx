import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, BarChart3, Linkedin } from 'lucide-react';

import SolutionPillar from '../components/ui/SolutionPillar';
import Section from '../components/ui/sections/Section';
import SectionTitle from '../components/ui/sections/SectionTitle';
import { useTranslation } from 'react-i18next';

const AboutPage = () => {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = t('about.metaTitle');
  }, [t]);

  const disasterCapabilities = [
    t('about.disasterCapabilities.0'),
    t('about.disasterCapabilities.1'),
    t('about.disasterCapabilities.2'),
    t('about.disasterCapabilities.3'),
    t('about.disasterCapabilities.4'),
    t('about.disasterCapabilities.5'),
  ];
  const esgFeatures = [
    t('about.esgFeatures.0'),
    t('about.esgFeatures.1'),
    t('about.esgFeatures.2'),
    t('about.esgFeatures.3'),
    t('about.esgFeatures.4'),
    t('about.esgFeatures.5'),
  ];
  const founders = [
    {
      name: 'Faruk Eczacıbaşı',
      title: t('about.founders.0.title'),
      linkedin: 'https://www.linkedin.com/in/faruk-eczacibasi-5708b94/',
    },
    {
      name: 'Özlem Kurtuluş',
      title: t('about.founders.1.title'),
      linkedin: 'https://www.linkedin.com/in/%C3%B6zlem-kurtulu%C5%9F-55929584/',
    },
    {
      name: 'Cem Leon Menase',
      title: t('about.founders.2.title'),
      linkedin: 'https://www.linkedin.com/in/cemmenase/',
    },
    {
      name: 'Mehmet Can İrhan',
      title: t('about.founders.3.title'),
      linkedin: 'https://www.linkedin.com/in/mehmetirhan/',
    },
    {
      name: 'Taha Bartu Vatansever',
      title: t('about.founders.4.title'),
      linkedin: 'https://www.linkedin.com/in/taha-bartu-vatansever/',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className='pt-32 pb-16 md:pt-40 md:pb-20 bg-gray-50'>
        <div className='container mx-auto px-4 md:px-6'>
          <div className='max-w-4xl mx-auto'>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='text-4xl md:text-5xl text-center font-bold font-raleway mb-6 text-gray-900'
            >
              {t('about.heroTitle')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='text-xl text-gray-600 mb-8 text-center'
            >
              {t('about.heroSubtitle')}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Disaster Risk Management Section */}
      <Section>
        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className='inline-flex items-center px-4 py-2 rounded-full bg-primary-blue/10 text-primary-blue font-medium mb-4'>
                <Shield className='mr-2' size={18} /> {t('about.disasterBadge')}
              </div>
              <h2 className='text-3xl font-bold font-raleway mb-6 text-gray-900'>
                {t('about.disasterTitle')}
              </h2>
              <p className='text-gray-600 mb-8'>{t('about.disasterDescription')}</p>
            </motion.div>

            <div className='space-y-6'>
              <SolutionPillar
                number={1}
                title={t('about.disasterPillars.0.title')}
                description={t('about.disasterPillars.0.description')}
                delay={1}
              />
              <SolutionPillar
                number={2}
                title={t('about.disasterPillars.1.title')}
                description={t('about.disasterPillars.1.description')}
                delay={2}
              />
              <SolutionPillar
                number={3}
                title={t('about.disasterPillars.2.title')}
                description={t('about.disasterPillars.2.description')}
                delay={3}
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='bg-gray-100 p-6 rounded-xl'
          >
            <h3 className='text-xl font-bold font-raleway mb-4 text-gray-900'>
              {t('about.keyCapabilities')}
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {disasterCapabilities.map((capability, index) => (
                <div key={index} className='flex items-center p-3 bg-white rounded-lg shadow-sm'>
                  <span className='mr-2 text-primary-blue'>✓</span>
                  <span className='text-gray-700 text-sm font-medium'>{capability}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ESG Pack Section */}
      <Section darker>
        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='bg-white p-6 rounded-xl order-2 md:order-1'
          >
            <h3 className='text-xl font-bold font-raleway mb-4 text-gray-900'>
              {t('about.esgIntegrationFeatures')}
            </h3>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
              {esgFeatures.map((feature, index) => (
                <div key={index} className='flex items-center p-3 bg-gray-50 rounded-lg shadow-sm'>
                  <span className='mr-2 text-primary-red'>✓</span>
                  <span className='text-gray-700 text-sm font-medium'>{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className='order-1 md:order-2'>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className='inline-flex items-center px-4 py-2 rounded-full bg-primary-red/10 text-primary-red font-medium mb-4'>
                <BarChart3 className='mr-2' size={18} /> {t('about.esgBadge')}
              </div>
              <h2 className='text-3xl font-bold font-raleway mb-6 text-gray-900'>
                {t('about.esgTitle')}
              </h2>
              <p className='text-gray-600 mb-8'>{t('about.esgDescription')}</p>
            </motion.div>

            <div className='space-y-6'>
              <SolutionPillar
                number={1}
                title={t('about.esgPillars.0.title')}
                description={t('about.esgPillars.0.description')}
                delay={1}
              />
              <SolutionPillar
                number={2}
                title={t('about.esgPillars.1.title')}
                description={t('about.esgPillars.1.description')}
                delay={2}
              />
              <SolutionPillar
                number={3}
                title={t('about.esgPillars.2.title')}
                description={t('about.esgPillars.2.description')}
                delay={3}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Founders Section */}
      <Section>
        <SectionTitle
          title={t('about.foundersTitle')}
          subtitle={t('about.foundersSubtitle')}
          center={true}
          subCenter={true}
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-12'>
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className='text-center'
            >
              <div className='w-40 h-40 bg-gray-200 rounded-full mx-auto mb-4'></div>
              <h3 className='text-xl font-bold font-raleway text-gray-900'>{founder.name}</h3>
              <p className='text-gray-600 mb-2'>{founder.title}</p>
              <a
                href={founder.linkedin}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={t('about.founderLinkedinLabel', { name: founder.name })}
                className='inline-block transition-colors duration-200 hover:text-primary-blue text-gray-400'
              >
                <Linkedin size={24} />
              </a>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
};

export default AboutPage;
