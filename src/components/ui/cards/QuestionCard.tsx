import { type ReactNode } from 'react';

interface QuestionCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ title, children, className }) => {
  return (
    <section className={`bg-white rounded-xl border border-gray-200 shadow-sm ${className || ''}`}>
      {title && (
        <div className='px-6 py-4 border-b border-gray-100'>
          <h3 className='text-lg font-semibold text-gray-900'>{title}</h3>
        </div>
      )}
      <div className='p-6 space-y-4'>{children}</div>
    </section>
  );
};

export default QuestionCard;
