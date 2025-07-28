import { motion } from 'framer-motion';
import { Building, Factory, Building2, HomeIcon } from 'lucide-react';
import Section from '../../ui/sections/Section';
import SectionTitle from '../../ui/sections/SectionTitle';
import { useTranslation } from 'react-i18next';

const BuildingTypesSection = () => {
  const { t } = useTranslation();
  const buildingTypes = [
    { icon: Building, label: t('home.buildingTypesSection.officeBuildings') },
    { icon: Building2, label: t('home.buildingTypesSection.publicBuildings') },
    { icon: Factory, label: t('home.buildingTypesSection.industrialFacilities') },
    { icon: HomeIcon, label: t('home.buildingTypesSection.factories') },
  ];

  return (
    <Section darker>
      <div className='text-center mb-16'>
        <SectionTitle
          title={t('home.buildingTypesSection.title')}
          subtitle={t('home.buildingTypesSection.subtitle')}
          center={true}
          subCenter={true}
        />
      </div>

      <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
        {buildingTypes.map((building, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className='flex flex-col items-center text-center'
          >
            <div className='w-24 h-24 rounded-full bg-white shadow-md flex items-center justify-center mb-4'>
              <building.icon size={40} className='text-primary-blue' />
            </div>
            <h3 className='text-lg font-medium text-gray-900'>{building.label}</h3>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default BuildingTypesSection;
