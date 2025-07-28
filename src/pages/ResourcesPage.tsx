import { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Building,
  Building2,
  Factory,
  Store,
  Hotel,
  Stethoscope,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import Section from '../components/ui/sections/Section';
import SectionTitle from '../components/ui/sections/SectionTitle';
import Button from '../components/ui/buttons/Button';
import { useTranslation } from 'react-i18next';

// TODO: Used in multiple component later add to types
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
          {t('resources.learnMore')} <ArrowRight size={16} className='ml-2' />
        </Button>
      </div>
    </motion.div>
  );
};

const ResourcesPage = () => {
  const { t } = useTranslation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = t('resources.metaTitle');
  }, [t]);

  const buildingTypes = [
    {
      icon: Building,
      title: t('resources.buildingTypes.0.title'),
      description: t('resources.buildingTypes.0.description'),
    },
    {
      icon: Building2,
      title: t('resources.buildingTypes.1.title'),
      description: t('resources.buildingTypes.1.description'),
    },
    {
      icon: Factory,
      title: t('resources.buildingTypes.2.title'),
      description: t('resources.buildingTypes.2.description'),
    },
    {
      icon: Building2,
      title: t('resources.buildingTypes.3.title'),
      description: t('resources.buildingTypes.3.description'),
    },
    {
      icon: Store,
      title: t('resources.buildingTypes.4.title'),
      description: t('resources.buildingTypes.4.description'),
    },
    {
      icon: Hotel,
      title: t('resources.buildingTypes.5.title'),
      description: t('resources.buildingTypes.5.description'),
    },
    {
      icon: Stethoscope,
      title: t('resources.buildingTypes.6.title'),
      description: t('resources.buildingTypes.6.description'),
    },
    {
      icon: GraduationCap,
      title: t('resources.buildingTypes.7.title'),
      description: t('resources.buildingTypes.7.description'),
    },
  ];

  const caseStudies = [
    {
      company: t('resources.caseStudies.0.company'),
      field: t('resources.caseStudies.0.field'),
      location: t('resources.caseStudies.0.location'),
      risk: t('resources.caseStudies.0.risk'),
      title: t('resources.caseStudies.0.title'),
      summary: t('resources.caseStudies.0.summary'),
    },
    {
      company: t('resources.caseStudies.1.company'),
      field: t('resources.caseStudies.1.field'),
      location: t('resources.caseStudies.1.location'),
      risk: t('resources.caseStudies.1.risk'),
      title: t('resources.caseStudies.1.title'),
      summary: t('resources.caseStudies.1.summary'),
    },
    {
      company: t('resources.caseStudies.2.company'),
      field: t('resources.caseStudies.2.field'),
      location: t('resources.caseStudies.2.location'),
      risk: t('resources.caseStudies.2.risk'),
      title: t('resources.caseStudies.2.title'),
      summary: t('resources.caseStudies.2.summary'),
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
              className='text-4xl md:text-5xl font-bold font-raleway mb-6 text-gray-900 text-center'
            >
              {t('resources.heroTitle')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='text-xl text-gray-600 mb-8 text-center'
            >
              {t('resources.heroSubtitle')}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Building Types Section */}
      <Section>
        <SectionTitle
          title={t('resources.productCatalogTitle')}
          subtitle={t('resources.productCatalogSubtitle')}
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

      {/* Case Studies */}
      <Section>
        <SectionTitle
          title={t('resources.caseStudiesTitle')}
          subtitle={t('resources.caseStudiesSubtitle')}
          center={true}
          subCenter={true}
        />

        {/* Filter Bar */}
        <div className='flex flex-wrap gap-3 mb-8 items-center justify-center'>
          <select
            className='px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue'
            defaultValue=''
          >
            <option value=''>{t('resources.filters.allBuildings')}</option>
            <option>{t('resources.filters.office')}</option>
            <option>{t('resources.filters.factory')}</option>
            <option>{t('resources.filters.hospital')}</option>
            <option>{t('resources.filters.school')}</option>
          </select>
          <select
            className='px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue'
            defaultValue=''
          >
            <option value=''>{t('resources.filters.allIndustries')}</option>
            <option>{t('resources.filters.manufacturing')}</option>
            <option>{t('resources.filters.healthcare')}</option>
            <option>{t('resources.filters.education')}</option>
            <option>{t('resources.filters.retail')}</option>
          </select>
          <select
            className='px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue'
            defaultValue=''
          >
            <option value=''>{t('resources.filters.allLocations')}</option>
            <option>{t('resources.filters.istanbul')}</option>
            <option>{t('resources.filters.izmir')}</option>
            <option>{t('resources.filters.ankara')}</option>
          </select>
          <select
            className='px-3 py-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue'
            defaultValue=''
          >
            <option value=''>{t('resources.filters.allRiskStatus')}</option>
            <option>{t('resources.filters.high')}</option>
            <option>{t('resources.filters.moderate')}</option>
            <option>{t('resources.filters.low')}</option>
          </select>
        </div>

        {/* Case Study Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6'>
          {caseStudies.map((cs, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className='bg-white border-t-[1px] border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full'
            >
              {/* Tag Bar */}
              <div className=' flex flex-wrap min-h-[5rem] gap-2 px-6 py-3 border-b border-gray-100 bg-gray-50 rounded-t-lg text-xs font-medium'>
                <span className='h-fit px-2 py-1 rounded-lg bg-primary-blue/10 text-primary-blue'>
                  {cs.company}
                </span>
                <span className='h-fit px-2 py-1 rounded-lg bg-green-100 text-green-700'>
                  {cs.field}
                </span>
                <span className='h-fit px-2 py-1 rounded-lg bg-yellow-100 text-yellow-700'>
                  {cs.location}
                </span>
                <span
                  className={`h-fit px-2 py-1 rounded-lg ${cs.risk === t('resources.filters.high') ? 'bg-red-100 text-red-700' : cs.risk === t('resources.filters.moderate') ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}
                >
                  {cs.risk} {t('resources.risk')}
                </span>
              </div>
              {/* Main Content */}
              <div className='p-6 flex flex-col flex-1'>
                <h3 className='text-xl font-bold font-raleway mb-2 text-gray-900'>{cs.title}</h3>
                <p className='text-gray-600 mb-4 flex-1'>{cs.summary}</p>
                <Button variant='text' className='flex items-center mt-auto'>
                  {t('resources.readCaseStudy')} <ArrowRight size={16} className='ml-2' />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
};

export default ResourcesPage;
