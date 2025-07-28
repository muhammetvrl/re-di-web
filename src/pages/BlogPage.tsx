import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import { ArrowRight, Clock } from 'lucide-react';
import Button from '../components/ui/buttons/Button';

type BlogPostCardProps = {
  titleKey: string;
  excerptKey: string;
  categoryKey: string;
  dateKey: string;
  delay?: number;
};

const blogPosts = [
  {
    titleKey: 'blog.posts.0.title',
    excerptKey: 'blog.posts.0.excerpt',
    categoryKey: 'blog.posts.0.category',
    dateKey: 'blog.posts.0.date',
  },
  {
    titleKey: 'blog.posts.1.title',
    excerptKey: 'blog.posts.1.excerpt',
    categoryKey: 'blog.posts.1.category',
    dateKey: 'blog.posts.1.date',
  },
  {
    titleKey: 'blog.posts.2.title',
    excerptKey: 'blog.posts.2.excerpt',
    categoryKey: 'blog.posts.2.category',
    dateKey: 'blog.posts.2.date',
  },
];

// Blog post card component
const BlogPostCard = ({
  titleKey,
  excerptKey,
  categoryKey,
  dateKey,
  delay = 0,
}: BlogPostCardProps) => {
  const { t } = useTranslation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border-t border-gray-200'
    >
      <div className='h-48 bg-gray-200'></div>
      <div className='p-6'>
        <div className='flex items-center mb-3'>
          <span className='text-xs font-medium text-primary-blue px-2 py-1 bg-primary-blue/10 rounded-full'>
            {t(categoryKey)}
          </span>
          <span className='text-xs text-gray-500 ml-3 flex items-center'>
            <Clock size={12} className='mr-1' />
            {t(dateKey)}
          </span>
        </div>
        <h3 className='text-xl font-bold font-raleway mb-2'>{t(titleKey)}</h3>
        <p className='text-gray-600 mb-4'>{t(excerptKey)}</p>
        <Button variant='text' className='flex items-center'>
          {t('blog.readMore')} <ArrowRight size={16} className='ml-2' />
        </Button>
      </div>
    </motion.div>
  );
};

const BlogPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <section className='pt-32 pb-20 bg-gray-100'>
        <div className='container mx-auto px-4 md:px-6'>
          <div className='max-w-4xl mx-auto'>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className='text-4xl md:text-5xl text-center font-bold font-raleway mb-6 text-gray-900'
            >
              {t('blog.title')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className='text-xl text-gray-600 mb-8 text-center'
            >
              {t('blog.subtitle')}
            </motion.p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-12'>
            {blogPosts.map((post, index) => (
              <BlogPostCard key={index} {...post} delay={index} />
            ))}
          </div>

          <div className='mt-12 text-center'>
            <Button variant='outline' size='lg'>
              {t('blog.viewAll')}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
