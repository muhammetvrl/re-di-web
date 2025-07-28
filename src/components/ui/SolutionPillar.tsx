import { motion } from 'framer-motion';

interface SolutionPillarProps {
  number: number;
  title: string;
  description: string;
  delay?: number;
}

const SolutionPillar: React.FC<SolutionPillarProps> = ({
  number,
  title,
  description,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.2 }}
      className='flex flex-col md:flex-row items-start gap-4 p-6 bg-white border-t-[1px] border-gray-200 rounded-lg shadow-md'
    >
      <div className='flex-shrink-0'>
        <div className='flex items-center justify-center w-12 h-12 rounded-full bg-primary-blue text-white text-lg font-bold'>
          {number}
        </div>
      </div>
      <div>
        <h3 className='text-xl font-bold font-raleway mb-2 text-gray-900'>{title}</h3>
        <p className='text-gray-600'>{description}</p>
      </div>
    </motion.div>
  );
};

export default SolutionPillar;
