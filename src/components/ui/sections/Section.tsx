import { motion } from 'framer-motion';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  darker?: boolean;
}

const Section: React.FC<SectionProps> = ({ children, className = '', darker = false }) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`py-16 md:py-24 ${darker ? 'bg-gray-100' : 'bg-white'} ${className}`}
    >
      <div className='container mx-auto px-4 md:px-6'>{children}</div>
    </motion.section>
  );
};

export default Section;
