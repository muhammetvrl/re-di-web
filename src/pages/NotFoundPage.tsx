import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, Home, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/buttons/Button';

const NotFoundPage = () => {
  const location = useLocation();

  // Extract error code from pathname (e.g., /404, /500, /XYZ)
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const errorCode = pathSegments[0] || '404';

  // Define error messages based on common error codes
  const getErrorInfo = (code: string) => {
    switch (code) {
      case '404':
        return {
          title: '404 – Page Not Found',
          description:
            'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.',
          icon: AlertTriangle,
        };
      case '500':
        return {
          title: '500 – Internal Server Error',
          description:
            'Something went wrong on our end. Please try again later or contact support if the problem persists.',
          icon: AlertTriangle,
        };
      case '403':
        return {
          title: '403 – Forbidden',
          description:
            'You do not have permission to access this resource. Please contact your administrator if you believe this is an error.',
          icon: AlertTriangle,
        };
      case '401':
        return {
          title: '401 – Unauthorized',
          description:
            'You need to be authenticated to access this resource. Please log in and try again.',
          icon: AlertTriangle,
        };
      default:
        return {
          title: `${errorCode} – Error`,
          description:
            'An unexpected error occurred. Please try again or contact support if the problem persists.',
          icon: AlertTriangle,
        };
    }
  };

  const errorInfo = getErrorInfo(errorCode);
  const IconComponent = errorInfo.icon;

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className='max-w-md w-full text-center'
      >
        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className='mx-auto mb-8 w-24 h-24 bg-red-100 rounded-full flex items-center justify-center'
        >
          <IconComponent className='w-12 h-12 text-red-600' />
        </motion.div>

        {/* Error Code */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className='text-6xl font-bold text-gray-900 mb-4 font-raleway'
        >
          {errorCode}
        </motion.h1>

        {/* Error Title */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className='text-2xl font-semibold text-gray-800 mb-4 font-raleway'
        >
          {errorInfo.title}
        </motion.h2>

        {/* Error Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className='text-gray-600 mb-8 leading-relaxed'
        >
          {errorInfo.description}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className='flex flex-col sm:flex-row gap-4 justify-center'
        >
          <Button to='/' variant='primary' className='flex items-center justify-center'>
            <Home size={16} className='mr-2' />
            Go Home
          </Button>

          <Button
            onClick={() => window.history.back()}
            variant='outline'
            className='flex items-center justify-center'
          >
            <ArrowLeft size={16} className='mr-2' />
            Go Back
          </Button>
        </motion.div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className='mt-8 p-4 bg-blue-50 rounded-lg'
        >
          <p className='text-sm text-blue-700'>
            Need help? Contact our support team or check our{' '}
            <a href='/resources' className='underline hover:text-blue-900'>
              resources
            </a>
            .
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
