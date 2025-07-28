import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/buttons/Button';
import { InputOtp } from 'primereact/inputotp';
import { CSSTransition } from 'react-transition-group';
import { motion, AnimatePresence } from 'framer-motion';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const navigate = useNavigate();

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) {
      setError(t('login.errors.fillFields'));
      return;
    }
    // Mock: Only allow demo emails
    const allowed = ['admin@gmail.com', 'customer@gmail.com'];
    if (!allowed.includes(email)) {
      setError(t('login.errors.invalidCredentials'));
      return;
    }
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setLoading(false);
    setStep('otp');
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');
    if (otp.length !== 6) {
      setOtpError(t('login.errorsOtp.invalidOtp') || 'Invalid OTP');
      return;
    }
    setOtpLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    // Mock: Accept any 6-digit OTP
    const role = email === 'admin@gmail.com' ? 'admin' : 'customer';
    localStorage.setItem('role', role);
    navigate('/chatbot');
    setOtpLoading(false);
  };

  const handleCancel = () => {
    setStep('email');
    setOtp('');
    setOtpError('');
  };

  // Error shake animation
  const cardVariants = {
    initial: { scale: 1 },
    shake: error || otpError ? { x: [0, -8, 8, -8, 8, 0], transition: { duration: 0.4 } } : {},
    animate: { scale: 1 },
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden px-2'>
      {/* Animated blue blob background accent */}
      <motion.div
        className='absolute -top-32 -left-32 w-[420px] h-[420px] bg-primary-blue opacity-10 rounded-full z-0'
        animate='animate'
      />
      <div className='absolute bottom-0 right-0 w-[320px] h-[320px] bg-primary-red opacity-10 rounded-full z-0' />
      <motion.div
        className='relative z-10 w-full max-w-md mx-auto p-8 bg-white rounded-2xl shadow-xl flex flex-col items-center transition-all duration-300 hover:shadow-2xl hover:ring-2 hover:ring-primary-blue/10'
        variants={cardVariants}
        initial='initial'
        animate={error || otpError ? 'shake' : 'animate'}
      >
        {/* Logo (optional) */}
        {/* <img src="/logo.svg" alt="Logo" className="h-10 mb-6" /> */}
        <h1 className='text-xl font-semibold font-raleway text-gray-900 mb-4 text-center'>
          {t('login.title', 'Welcome back')}
        </h1>
        {step === 'email' && (
          <form onSubmit={handleEmailSubmit} className='w-full space-y-5'>
            <div>
              <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
                {t('login.emailLabel')}
              </label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={step !== 'email'}
                className='w-full rounded-md border border-gray-300 focus:border-primary-blue focus:ring-primary-blue px-3 py-2 text-sm bg-gray-50 transition-all duration-200 focus:scale-[1.03] disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed'
                placeholder={t('login.emailPlaceholder')}
                required
                autoFocus
              />
              <div className='text-xs text-gray-400 mt-2'>
                {t('login.emailHelper', 'We’ll send you a 6-digit code.')}
              </div>
            </div>
            <AnimatePresence>
              {error && (
                <motion.p
                  className='text-status-error text-sm'
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
            <Button type='submit' variant='primary' size='lg' fullWidth disabled={loading}>
              {loading ? t('login.loggingIn') : t('login.loginButton')}
            </Button>
          </form>
        )}
        <CSSTransition in={step === 'otp'} timeout={400} classNames='otp-fade' unmountOnExit>
          <form onSubmit={handleOtpSubmit} className='w-full space-y-5 mt-6'>
            <div className='text-center mb-2'>
              <h2 className='text-xl font-semibold text-gray-800 mb-1 font-raleway'>
                {t('login.otpTitle', 'Enter OTP')}
              </h2>
              <p className='text-gray-600 text-sm mb-2'>
                {t('login.otpSubtitle', 'We sent a 6-digit code to your email.')}
              </p>
            </div>
            <motion.div
              className='flex justify-center'
              initial='hidden'
              animate='visible'
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.07, delayChildren: 0.1 },
                },
              }}
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                  }}
                  className='mx-1'
                >
                  {/* The actual input is rendered by InputOtp, so this is just for animation timing */}
                  {i === 0 && (
                    <InputOtp
                      value={otp}
                      onChange={(e) => setOtp(String(e.value ?? ''))}
                      length={6}
                      integerOnly
                      autoFocus
                      pt={{
                        input: {
                          className:
                            '!w-12 !h-12 text-2xl text-center border border-gray-300 rounded-md mx-1 focus:ring-2 focus:ring-primary-blue transition-all duration-200',
                        },
                      }}
                      className='flex gap-2 justify-center'
                      disabled={otpLoading}
                    />
                  )}
                </motion.div>
              ))}
            </motion.div>
            <AnimatePresence>
              {otpError && (
                <motion.p
                  className='text-status-error text-sm text-center'
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  {otpError}
                </motion.p>
              )}
            </AnimatePresence>
            <div className='flex gap-3'>
              <Button type='button' variant='outline' size='lg' fullWidth onClick={handleCancel}>
                Cancel
              </Button>
              <Button type='submit' variant='primary' size='lg' fullWidth disabled={otpLoading}>
                {otpLoading ? t('login.loggingIn') : t('login.loginButton')}
              </Button>
            </div>
          </form>
        </CSSTransition>

        {/* Legal text */}
        <div className='mt-6 text-center w-full'>
          <p className='text-gray-500 text-xs'>
            By continuing, you agree to the{' '}
            <a href='/terms' className='text-primary-blue hover:underline'>
              Terms of Use
            </a>{' '}
            and{' '}
            <a href='/privacy' className='text-primary-blue hover:underline'>
              Privacy Policy
            </a>
            .
          </p>
        </div>

        <div className='mt-4 text-center w-full'>
          <span className='text-gray-600 text-sm'>
            {t('login.noAccount', "Don't have an account?")}{' '}
            <a href='/signup' className='text-primary-blue font-semibold hover:underline'>
              {t('login.signUp', 'Sign up')}
            </a>
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
