import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Bell,
  ClipboardList,
  Building2,
  Users,
  BarChart,
  FileText,
} from 'lucide-react';
import Section from '../../ui/sections/Section';
import SectionTitle from '../../ui/sections/SectionTitle';
import FeatureCard from '../../ui/cards/FeatureCard';
import { useTranslation } from 'react-i18next';

const FeaturesSection = () => {
  const { t } = useTranslation();
  const features = [
    {
      icon: AlertTriangle,
      title: t('home.featuresSection.disasterRiskIntelligencePanel.title'),
      description: t('home.featuresSection.disasterRiskIntelligencePanel.description'),
    },
    {
      icon: Bell,
      title: t('home.featuresSection.realTimeWarningSystem.title'),
      description: t('home.featuresSection.realTimeWarningSystem.description'),
      comingSoon: t('home.featuresSection.comingSoon'),
    },
    {
      icon: ClipboardList,
      title: t('home.featuresSection.customActionPlans.title'),
      description: t('home.featuresSection.customActionPlans.description'),
    },
    {
      icon: Building2,
      title: t('home.featuresSection.criticalAssetPlanning.title'),
      description: t('home.featuresSection.criticalAssetPlanning.description'),
    },
    {
      icon: Users,
      title: t('home.featuresSection.supplierAssessment.title'),
      description: t('home.featuresSection.supplierAssessment.description'),
    },
    {
      icon: BarChart,
      title: t('home.featuresSection.automatedEsgScoring.title'),
      description: t('home.featuresSection.automatedEsgScoring.description'),
    },
    {
      icon: FileText,
      title: t('home.featuresSection.regulatoryCompliance.title'),
      description: t('home.featuresSection.regulatoryCompliance.description'),
    },
  ];

  return (
    <Section>
      <SectionTitle
        title={t('home.featuresSection.title')}
        subtitle={t('home.featuresSection.subtitle')}
        center={true}
        subCenter={true}
      />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12'
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            comingSoon={feature.comingSoon}
            delay={index}
            opacity={feature.opacity}
          />
        ))}
      </motion.div>
    </Section>
  );
};

export default FeaturesSection;
