import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/buttons/Button';
import { InputOtp } from 'primereact/inputotp';
import { CSSTransition } from 'react-transition-group';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog } from 'primereact/dialog';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [timer, setTimer] = useState(60); // 30 saniye timer
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let interval: number;

    if (isTimerRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerRunning(false);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isTimerRunning, timer]);

  useEffect(() => {
    if (step === 'otp') {
      setTimer(60);
      setIsTimerRunning(true);
    }
  }, [step]);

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
      setStep('email');
      setOtp('');
      setOtpError('');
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

  const handleResendOtp = async () => {
    setOtpLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));
    setOtpLoading(false);
    setTimer(60);
    setIsTimerRunning(true);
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
    <div className='min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue/80 to-pink/80 p-6 md:p-0'>
      <motion.div className='w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex'>
        <motion.div
          className='w-full md:w-1/2 p-6 md:p-12'
          variants={cardVariants}
          initial='initial'
          animate={error || otpError ? 'shake' : 'animate'}
        >
          <div className='flex items-center mb-4 gap-3'>
            <img src='/images/logo.png' alt='Logo' className='w-10 h-10' />
            <span className='text-2xl font-bold font-raleway text-gray-900'>RE-DI</span>
          </div>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>
            {t('login.title', 'Welcome back')}
          </h1>
          <p className='text-gray-600 mb-12'>Sign in to continue to your account</p>
          {step === 'email' && (
            <form onSubmit={handleEmailSubmit} className='w-full space-y-5'>
              <div>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
                  {t('login.emailLabel')}
                </label>
                <input
                  autoComplete='email'
                  aria-label={t('login.emailLabel')}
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
                  {t('login.emailHelper', "We'll send you a 6-digit code.")}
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
                {loading ? t('login.loggingIn') : t('assessment.continue')}
              </Button>
            </form>
          )}
          <CSSTransition in={step === 'otp'} timeout={400} classNames='otp-fade' unmountOnExit>
            <form onSubmit={handleOtpSubmit} className='w-full space-y-5 mt-6'>
              <div className='mb-2'>
                <h2 className='block text-sm font-medium text-gray-700 mb-2'>
                  {t('login.otpTitle', 'Enter verification code')}
                </h2>
                <p className='text-gray-600 text-sm mb-2'>
                  {t('login.otpSubtitle', "We've sent a code to {{email}}", { email: email })}
                </p>
              </div>
              <motion.div
                className=''
                initial='hidden'
                animate='visible'
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
                  },
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                  }}
                  className='mx-1'
                >
                  <InputOtp
                    autoComplete='one-time-code'
                    aria-label={t('login.otpLabel')}
                    value={otp}
                    onChange={(e) => setOtp(String(e.value ?? ''))}
                    length={6}
                    integerOnly
                    autoFocus
                    className='flex gap-2 justify-center'
                    disabled={otpLoading}
                  />
                </motion.div>

                <div className='text-center mt-6'>
                  {isTimerRunning ? (
                    <p className='text-gray-500 text-sm'>
                      {t('login.resendCode', 'Resend code in')}{' '}
                      <span className='text-orange font-semibold'>{timer}s</span>
                    </p>
                  ) : (
                    <Button
                      type='button'
                      variant='text'
                      size='sm'
                      onClick={handleResendOtp}
                      disabled={otpLoading}
                      className='text-primary-blue hover:text-primary-red transition-colors'
                    >
                      {otpLoading ? 'Sending...' : 'Resend code'}
                    </Button>
                  )}
                </div>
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
                <Button
                  type='button'
                  variant={otp.length === 6 ? 'primary' : 'outline'}
                  size='lg'
                  fullWidth
                  onClick={handleOtpSubmit}
                >
                  {otp.length !== 6 ? t('login.cancel', 'Cancel') : t('login.loginButton')}
                </Button>
              </div>
            </form>
          </CSSTransition>

          {/* Legal text */}
          <div className='mt-6 text-center w-full'>
            <p className='text-gray-500 text-xs'>
              By continuing, you agree to the{' '}
              <Button
                onClick={() => setTermsModalOpen(true)}
                variant='text'
                className='text-primary-blue hover:underline'
              >
                Terms of Use
              </Button>{' '}
              and{' '}
              <Button
                onClick={() => setPrivacyModalOpen(true)}
                variant='text'
                className='text-primary-blue hover:underline'
              >
                Privacy Policy
              </Button>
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
        <img src='/images/login-bg.jpg' alt='logo' className='w-1/2 hidden md:block' />
      </motion.div>
      <TermsModal visible={termsModalOpen} setVisible={setTermsModalOpen} />
      <PrivacyModal visible={privacyModalOpen} setVisible={setPrivacyModalOpen} />
    </div>
  );
};

const TermsModal: React.FC<{ visible: boolean; setVisible: (visible: boolean) => void }> = ({
  visible,
  setVisible,
}) => {
  const { t } = useTranslation();
  return (
    <Dialog
      contentClassName='p-6'
      className='w-full max-w-2xl rounded-xl p-0 backdrop:bg-black/40'
      header={t('layout.footer.termsOfService')}
      visible={visible}
      style={{ width: '50vw' }}
      onHide={() => {
        if (!visible) return;
        setVisible(false);
      }}
    >
      <p className='m-0'>
        <h1 className='text-lg font-bold mb-4'>1. Genel Hükümler</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>

        <h1 className='text-lg font-bold mt-4 mb-4'>2. Hizmet Kullanım Şartları</h1>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
          deserunt mollit anim id est laborum.
        </p>

        <h1 className='text-lg font-bold mt-4 mb-4'>3. Sorumluluklar</h1>
        <p>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
          laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
          architecto beatae vitae dicta sunt explicabo.
        </p>
      </p>
    </Dialog>
  );
};

const PrivacyModal: React.FC<{ visible: boolean; setVisible: (visible: boolean) => void }> = ({
  visible,
  setVisible,
}) => {
  const { t } = useTranslation();
  return (
    <Dialog
      contentClassName='p-6'
      className='w-full max-w-2xl rounded-xl p-0 backdrop:bg-black/40'
      header={t('layout.footer.privacyPolicy')}
      visible={visible}
      style={{ width: '50vw' }}
      onHide={() => {
        if (!visible) return;
        setVisible(false);
      }}
    >
      <p className='m-0'>
        <h1 className='text-lg font-bold mb-4'>1. Veri Toplama</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>

        <h1 className='text-lg font-bold mt-4 mb-4'>2. Veri Kullanımı</h1>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
          deserunt mollit anim id est laborum.
        </p>

        <h1 className='text-lg font-bold mt-4 mb-4'>3. Veri Güvenliği</h1>
        <p>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque
          laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi
          architecto beatae vitae dicta sunt explicabo.
        </p>
      </p>
    </Dialog>
  );
};

export default LoginPage;
