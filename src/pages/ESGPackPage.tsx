import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Users,
  LineChart,
  Layers,
  BarChart,
  FileCheck,
  Activity,
  FileText,
} from 'lucide-react';

import SolutionPillar from '../components/ui/SolutionPillar';
import Button from '../components/ui/buttons/Button';
import Section from '../components/ui/sections/Section';
import SectionTitle from '../components/ui/sections/SectionTitle';
import FeatureCard from '../components/ui/cards/FeatureCard';
import { useTranslation } from 'react-i18next';

const ESGPackPage = () => {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = t('esgPack.metaTitle');
  }, [t]);

  return (
    <>
      {/* Hero Section */}
      <section className='pt-32 pb-20 md:pt-40 md:pb-24 bg-gray-50 relative overflow-hidden'>
        <div className='container mx-auto px-4 md:px-6'>
          <div className='max-w-4xl'>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className='inline-flex items-center px-4 py-2 rounded-full bg-primary-red/10 text-primary-red font-medium mb-6'
            >
              <BarChart3 className='mr-2' size={18} /> {t('esgPack.heroBadge')}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='text-4xl md:text-5xl font-bold font-raleway leading-tight mb-6'
            >
              <span className='text-primary-red'>{t('esgPack.heroTitle')}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='text-xl text-gray-600 mb-8 max-w-3xl'
            >
              {t('esgPack.heroSubtitle')}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button
                variant='primary'
                size='lg'
                href='mailto:info@useredi.com?subject=Demo Talebi'
              >
                {t('esgPack.bookDemo')}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Background elements */}
        <div className='absolute top-0 right-0 w-1/3 h-full opacity-10'>
          <div className='absolute right-0 top-1/4 w-full h-1/3 bg-primary-red rounded-l-full'></div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <Section>
        <SectionTitle title={t('esgPack.pillarsTitle')} subtitle={t('esgPack.pillarsSubtitle')} />

        <div className='space-y-6 mt-12'>
          <SolutionPillar
            number={1}
            title={t('esgPack.pillars.0.title')}
            description={t('esgPack.pillars.0.description')}
          />
          <SolutionPillar
            number={2}
            title={t('esgPack.pillars.1.title')}
            description={t('esgPack.pillars.1.description')}
            delay={1}
          />
          <SolutionPillar
            number={3}
            title={t('esgPack.pillars.2.title')}
            description={t('esgPack.pillars.2.description')}
            delay={2}
          />
        </div>
      </Section>

      {/* Platform Capabilities */}
      <Section darker>
        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='bg-primary-red/5 p-8 rounded-xl border border-primary-red/20'
          >
            <img
              src='https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
              alt={t('esgPack.dashboardAlt')}
              className='rounded-lg shadow-lg w-full'
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className='text-3xl font-bold font-raleway mb-6 text-gray-900'>
              {t('esgPack.platformCapabilitiesTitle')}
            </h2>
            <p className='text-gray-600 mb-8'>{t('esgPack.platformCapabilitiesDescription')}</p>
            <div className='space-y-6'>
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-red text-white'>
                    <BarChart size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-xl font-bold font-raleway mb-2 text-gray-900'>
                    {t('esgPack.aiEsgIntelligenceTitle')}
                  </h3>
                  <p className='text-gray-600'>{t('esgPack.aiEsgIntelligenceDescription')}</p>
                </div>
              </div>

              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-red text-white'>
                    <Activity size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-xl font-bold font-raleway mb-2 text-gray-900'>
                    {t('esgPack.performanceDashboardsTitle')}
                  </h3>
                  <p className='text-gray-600'>{t('esgPack.performanceDashboardsDescription')}</p>
                </div>
              </div>

              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-red text-white'>
                    <FileText size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-xl font-bold font-raleway mb-2 text-gray-900'>
                    {t('esgPack.complianceMonitoringTitle')}
                  </h3>
                  <p className='text-gray-600'>{t('esgPack.complianceMonitoringDescription')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Features Grid */}
      <Section>
        <SectionTitle
          title={t('esgPack.featuresTitle')}
          subtitle={t('esgPack.featuresSubtitle')}
          center={true}
          subCenter={true}
        />

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8 mt-12'>
          <FeatureCard
            icon={Users}
            title={t('esgPack.features.0.title')}
            description={t('esgPack.features.0.description')}
            delay={1}
          />
          <FeatureCard
            icon={BarChart}
            title={t('esgPack.features.1.title')}
            description={t('esgPack.features.1.description')}
            delay={2}
          />
          <FeatureCard
            icon={FileCheck}
            title={t('esgPack.features.2.title')}
            description={t('esgPack.features.2.description')}
            delay={3}
          />
          <FeatureCard
            icon={LineChart}
            title={t('esgPack.features.3.title')}
            description={t('esgPack.features.3.description')}
            delay={4}
          />
          <FeatureCard
            icon={Activity}
            title={t('esgPack.features.4.title')}
            description={t('esgPack.features.4.description')}
            delay={5}
          />
          <FeatureCard
            icon={Layers}
            title={t('esgPack.features.5.title')}
            description={t('esgPack.features.5.description')}
            delay={6}
          />
        </div>
      </Section>
    </>
  );
};

export default ESGPackPage;
