import { motion } from 'framer-motion';
import { ArrowRight, Zap, BarChart3, CloudSun } from 'lucide-react';
import Section from '../../ui/sections/Section';
import SectionTitle from '../../ui/sections/SectionTitle';
import Button from '../../ui/buttons/Button';
import { useTranslation } from 'react-i18next';

const SolutionPacksSection = () => {
  const { t } = useTranslation();
  return (
    <Section darker>
      <SectionTitle
        title={t('home.solutionPacksSection.title')}
        subtitle={t('home.solutionPacksSection.subtitle')}
        center={true}
        subCenter={true}
      />

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-12'>
        {/* Disaster Pack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className='bg-white rounded-xl shadow-lg overflow-hidden border-t border-gray-200'
        >
          <div className='h-3 bg-primary-blue'></div>
          <div className='p-6'>
            <div className='text-primary-blue mb-4'>
              <Zap size={32} />
            </div>
            <h3 className='text-2xl font-bold font-raleway mb-4'>
              {t('home.solutionPacksSection.disasterPack.title')}
            </h3>
            <p className='text-gray-600 mb-6'>
              {t('home.solutionPacksSection.disasterPack.description')}
            </p>
            <ul className='space-y-2 mb-8'>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-blue'>✓</span>{' '}
                {t('home.solutionPacksSection.disasterPack.features.riskAssessment')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-blue'>✓</span>{' '}
                {t('home.solutionPacksSection.disasterPack.features.earlyWarning')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-blue'>✓</span>{' '}
                {t('home.solutionPacksSection.disasterPack.features.responsePlanning')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-blue'>✓</span>{' '}
                {t('home.solutionPacksSection.disasterPack.features.businessContinuity')}
              </li>
            </ul>
            <Button to='/solutions/disaster-pack' variant='outline' className='flex items-center'>
              {t('home.solutionPacksSection.disasterPack.cta')}{' '}
              <ArrowRight size={16} className='ml-2' />
            </Button>
          </div>
        </motion.div>

        {/* ESG Pack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='bg-white rounded-xl shadow-lg overflow-hidden border-t border-gray-200'
        >
          <div className='h-3 bg-primary-red'></div>
          <div className='p-6'>
            <div className='text-primary-red mb-4'>
              <BarChart3 size={32} />
            </div>
            <h3 className='text-2xl font-bold font-raleway mb-4'>
              {t('home.solutionPacksSection.esgPack.title')}
            </h3>
            <p className='text-gray-600 mb-6'>
              {t('home.solutionPacksSection.esgPack.description')}
            </p>
            <ul className='space-y-2 mb-8'>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-red'>✓</span>{' '}
                {t('home.solutionPacksSection.esgPack.features.supplierAssessment')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-red'>✓</span>{' '}
                {t('home.solutionPacksSection.esgPack.features.esgScoring')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-red'>✓</span>{' '}
                {t('home.solutionPacksSection.esgPack.features.complianceMonitoring')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-primary-red'></span>
              </li>
            </ul>
            <Button to='/solutions/esg-pack' variant='outline' className='flex items-center'>
              {t('home.solutionPacksSection.esgPack.cta')} <ArrowRight size={16} className='ml-2' />
            </Button>
          </div>
        </motion.div>

        {/* Climate Pack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className='bg-white rounded-xl shadow-lg overflow-hidden border-t border-gray-200 md:col-span-2 xl:col-span-1 relative'
        >
          <div className='absolute top-0 right-0 bg-gray-200 px-3 py-1 text-xs font-medium text-gray-700 rounded-bl-md'>
            {t('home.solutionPacksSection.climatePack.comingSoon')}
          </div>
          <div className='h-3 bg-gray-400'></div>
          <div className='p-6 opacity-75'>
            <div className='text-gray-500 mb-4'>
              <CloudSun size={32} />
            </div>
            <h3 className='text-2xl font-bold font-raleway mb-4'>
              {t('home.solutionPacksSection.climatePack.title')}
            </h3>
            <p className='text-gray-600 mb-6'>
              {t('home.solutionPacksSection.climatePack.description')}
            </p>
            <ul className='space-y-2 mb-8'>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-gray-500'>✓</span>{' '}
                {t('home.solutionPacksSection.climatePack.features.climateRiskModeling')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-gray-500'>✓</span>{' '}
                {t('home.solutionPacksSection.climatePack.features.carbonTracking')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-gray-500'>✓</span>{' '}
                {t('home.solutionPacksSection.climatePack.features.adaptationStrategies')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-gray-500'>✓</span>{' '}
                {t('home.solutionPacksSection.climatePack.features.scenarioPlanning')}
              </li>
              <li className='flex items-center text-gray-700'>
                <span className='mr-2 text-gray-500'>✓</span>{' '}
                {t('home.solutionPacksSection.climatePack.features.performanceTracking')}
              </li>
            </ul>
            <Button variant='outline' disabled className='opacity-50'>
              {t('home.solutionPacksSection.climatePack.cta')}
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default SolutionPacksSection;
