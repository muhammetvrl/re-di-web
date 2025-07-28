import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ShieldCheck,
  Activity,
  Zap,
  Bell,
  ClipboardList,
  Building2,
  FileText,
  Layers,
  GraduationCap,
  Stethoscope,
  Hotel,
  Store,
  Factory,
  Building,
  ArrowRight,
} from 'lucide-react';

import SolutionPillar from '../components/ui/SolutionPillar';
import Button from '../components/ui/buttons/Button';
import Section from '../components/ui/sections/Section';
import SectionTitle from '../components/ui/sections/SectionTitle';
import FeatureCard from '../components/ui/cards/FeatureCard';
import { useTranslation } from 'react-i18next';

type BuildingTypeCardProps = {
  icon: React.ElementType;
  title: string;
  description: string;
  delay?: number;
};

// Building type card component
const BuildingTypeCard = ({ icon: Icon, title, description, delay = 0 }: BuildingTypeCardProps) => {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border-t border-gray-200'
    >
      <div className='h-40 bg-gray-200 flex items-center justify-center'>
        <Icon size={64} className='text-gray-500' />
      </div>
      <div className='p-6'>
        <h3 className='text-xl font-bold font-raleway mb-2'>{title}</h3>
        <p className='text-gray-600 mb-4'>{description}</p>
        <Button variant='text' className='flex items-center'>
          {t('disasterPack.learnMore')} <ArrowRight size={16} className='ml-2' />
        </Button>
      </div>
    </motion.div>
  );
};

const DisasterPackPage = () => {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = t('disasterPack.metaTitle');
  }, [t]);

  const buildingTypes = [
    {
      icon: Building,
      title: t('disasterPack.buildingTypes.0.title'),
      description: t('disasterPack.buildingTypes.0.description'),
    },
    {
      icon: Building2,
      title: t('disasterPack.buildingTypes.1.title'),
      description: t('disasterPack.buildingTypes.1.description'),
    },
    {
      icon: Factory,
      title: t('disasterPack.buildingTypes.2.title'),
      description: t('disasterPack.buildingTypes.2.description'),
    },
    {
      icon: Building2,
      title: t('disasterPack.buildingTypes.3.title'),
      description: t('disasterPack.buildingTypes.3.description'),
    },
    {
      icon: Store,
      title: t('disasterPack.buildingTypes.4.title'),
      description: t('disasterPack.buildingTypes.4.description'),
    },
    {
      icon: Hotel,
      title: t('disasterPack.buildingTypes.5.title'),
      description: t('disasterPack.buildingTypes.5.description'),
    },
    {
      icon: Stethoscope,
      title: t('disasterPack.buildingTypes.6.title'),
      description: t('disasterPack.buildingTypes.6.description'),
    },
    {
      icon: GraduationCap,
      title: t('disasterPack.buildingTypes.7.title'),
      description: t('disasterPack.buildingTypes.7.description'),
    },
  ];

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
              className='inline-flex items-center px-4 py-2 rounded-full bg-primary-blue/10 text-primary-blue font-medium mb-6'
            >
              <Zap className='mr-2' size={18} /> {t('disasterPack.heroBadge')}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='text-4xl md:text-5xl font-bold font-raleway leading-tight mb-6'
            >
              <span className='text-primary-blue'>{t('disasterPack.heroTitle')}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='text-xl text-gray-600 mb-8 max-w-3xl'
            >
              {t('disasterPack.heroSubtitle')}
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
                {t('disasterPack.bookDemo')}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Background elements */}
        <div className='absolute top-0 right-0 w-1/3 h-full opacity-10'>
          <div className='absolute right-0 top-1/4 w-full h-1/3 bg-primary-blue rounded-l-full'></div>
        </div>
      </section>

      {/* Three Pillars Section */}
      <Section>
        <SectionTitle
          title={t('disasterPack.pillarsTitle')}
          subtitle={t('disasterPack.pillarsSubtitle')}
        />

        <div className='space-y-6 mt-12'>
          <SolutionPillar
            number={1}
            title={t('disasterPack.pillars.0.title')}
            description={t('disasterPack.pillars.0.description')}
          />
          <SolutionPillar
            number={2}
            title={t('disasterPack.pillars.1.title')}
            description={t('disasterPack.pillars.1.description')}
            delay={1}
          />
          <SolutionPillar
            number={3}
            title={t('disasterPack.pillars.2.title')}
            description={t('disasterPack.pillars.2.description')}
            delay={2}
          />
        </div>
      </Section>

      {/* Platform Capabilities */}
      <Section darker>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch'>
          {/* Before Disaster: Risk Reduction */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='flex flex-col h-full'
          >
            <div className='mb-6 flex items-center gap-2'>
              <span className='text-2xl'>🔍</span>
              <h2 className='text-2xl md:text-3xl font-bold font-raleway text-gray-900'>
                <span className='block '>{t('disasterPack.beforeDisasterTitle')}</span>
                <span className='block '>{t('disasterPack.riskReductionTitle')}</span>
              </h2>
            </div>
            <p className='text-gray-600 mb-8'>{t('disasterPack.beforeDisasterDescription')}</p>
            <div className='space-y-6 flex-1 flex flex-col justify-center'>
              {/* AI-Assisted Risk Analysis */}
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-blue text-white'>
                    <ShieldCheck size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-lg font-bold font-raleway mb-1 text-gray-900'>
                    {t('disasterPack.aiRiskAnalysisTitle')}
                  </h3>
                  <p className='text-gray-600 text-sm'>
                    {t('disasterPack.aiRiskAnalysisDescription')}
                  </p>
                </div>
              </div>
              {/* Risk Reduction Planning */}
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-blue text-white'>
                    <ClipboardList size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-lg font-bold font-raleway mb-1 text-gray-900'>
                    {t('disasterPack.riskReductionPlanningTitle')}
                  </h3>
                  <p className='text-gray-600 text-sm'>
                    {t('disasterPack.riskReductionPlanningDescription')}
                  </p>
                </div>
              </div>
              {/* Task & Incident Monitoring */}
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-blue text-white'>
                    <Layers size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-lg font-bold font-raleway mb-1 text-gray-900'>
                    {t('disasterPack.taskIncidentMonitoringTitle')}
                  </h3>
                  <p className='text-gray-600 text-sm'>
                    {t('disasterPack.taskIncidentMonitoringDescription')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* After Disaster: Communication & Coordination */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='flex flex-col h-full'
          >
            <div className='mb-6 flex items-center gap-2'>
              <span className='text-2xl'>🚨</span>
              <h2 className='text-2xl md:text-3xl font-bold font-raleway text-gray-900'>
                <span className='block'>{t('disasterPack.afterDisasterTitle')}</span>
                <span className='block'>{t('disasterPack.communicationCoordinationTitle')}</span>
              </h2>
            </div>
            <p className='text-gray-600 mb-8'>{t('disasterPack.afterDisasterDescription')}</p>
            <div className='space-y-6 flex-1 flex flex-col justify-center'>
              {/* Check-In System */}
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-red text-white'>
                    <Bell size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-lg font-bold font-raleway mb-1 text-gray-900'>
                    {t('disasterPack.checkInSystemTitle')}
                  </h3>
                  <p className='text-gray-600 text-sm'>
                    {t('disasterPack.checkInSystemDescription')}
                  </p>
                </div>
              </div>
              {/* Location-Based Tracking */}
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-red text-white'>
                    <Activity size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-lg font-bold font-raleway mb-1 text-gray-900'>
                    {t('disasterPack.locationTrackingTitle')}
                  </h3>
                  <p className='text-gray-600 text-sm'>
                    {t('disasterPack.locationTrackingDescription')}
                  </p>
                </div>
              </div>
              {/* Incident Coordination Panel */}
              <div className='flex'>
                <div className='flex-shrink-0 mt-1'>
                  <div className='flex items-center justify-center w-10 h-10 rounded-full bg-primary-red text-white'>
                    <FileText size={20} />
                  </div>
                </div>
                <div className='ml-4'>
                  <h3 className='text-lg font-bold font-raleway mb-1 text-gray-900'>
                    {t('disasterPack.incidentCoordinationTitle')}
                  </h3>
                  <p className='text-gray-600 text-sm'>
                    {t('disasterPack.incidentCoordinationDescription')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Features Grid */}
      <Section>
        <SectionTitle
          title={t('disasterPack.featuresTitle')}
          subtitle={t('disasterPack.featuresSubtitle')}
          center={true}
          subCenter={true}
        />

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12'>
          <FeatureCard
            icon={AlertTriangle}
            title={t('disasterPack.features.0.title')}
            description={t('disasterPack.features.0.description')}
            delay={1}
          />
          <FeatureCard
            icon={Bell}
            title={t('disasterPack.features.1.title')}
            description={t('disasterPack.features.1.description')}
            delay={2}
            comingSoon={t('disasterPack.comingSoon')}
            opacity={0.5}
          />
          <FeatureCard
            icon={ClipboardList}
            title={t('disasterPack.features.2.title')}
            description={t('disasterPack.features.2.description')}
            delay={3}
          />
          <FeatureCard
            icon={Building2}
            title={t('disasterPack.features.3.title')}
            description={t('disasterPack.features.3.description')}
            delay={4}
          />
          <FeatureCard
            icon={Activity}
            title={t('disasterPack.features.4.title')}
            description={t('disasterPack.features.4.description')}
            delay={5}
          />
          <FeatureCard
            icon={FileText}
            title={t('disasterPack.features.5.title')}
            description={t('disasterPack.features.5.description')}
            delay={6}
          />
        </div>

        <div className='mt-16 text-center'>
          <Button variant='primary' size='lg' href='mailto:info@useredi.com?subject=Demo Talebi'>
            {t('disasterPack.bookDemo')}
          </Button>
        </div>
      </Section>

      {/* Building Types Section */}
      <Section>
        <SectionTitle
          title={t('disasterPack.productCatalogTitle')}
          subtitle={t('disasterPack.productCatalogSubtitle')}
          center={true}
          subCenter={true}
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12'>
          {buildingTypes.map((buildingType, index) => (
            <BuildingTypeCard
              key={index}
              icon={buildingType.icon}
              title={buildingType.title}
              description={buildingType.description}
              delay={index}
            />
          ))}
        </div>
      </Section>
    </>
  );
};

export default DisasterPackPage;
