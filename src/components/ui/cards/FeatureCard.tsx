import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: typeof LucideIcon;
  comingSoon?: string;
  delay?: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  comingSoon,
  icon: Icon,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className='bg-white border-t-[1px] border-gray-200 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 relative'
    >
      {/* Coming Soon label in top right corner */}
      {comingSoon && (
        <div className='absolute top-0 right-0 bg-gray-200 px-3 py-1 text-xs font-medium text-gray-700 rounded-bl-md'>
          {comingSoon}
        </div>
      )}

      <div className='text-primary-blue mb-4'>
        <Icon size={28} />
      </div>
      <h3 className='text-xl font-bold font-raleway mb-2 text-gray-900'>{title}</h3>
      <p className='text-gray-600'>{description}</p>
    </motion.div>
  );
};

export default FeatureCard;
