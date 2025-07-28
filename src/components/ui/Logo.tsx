// import { ShieldCheck } from 'lucide-react';

interface LogoProps {
  light?: boolean;
}

const Logo: React.FC<LogoProps> = () => {
  return (
    <div className='flex items-center'>
      <img src='/images/logo.png' alt='Logo' className='w-10 h-10' />
      {/* <ShieldCheck
          size={32}
          className={light ? 'text-white' : 'text-primary-blue'}
        />
        <span
          className={`ml-2 text-xl font-bold tracking-tight font-raleway ${
            light ? 'text-white' : 'text-gray-900'
          }`}
        >
          <span className={light ? 'text-white' : 'text-primary-blue'}>RE</span>
          <span className={light ? 'text-accent-blue' : 'text-primary-red'}>-DI</span>
        </span> */}
    </div>
  );
};

export default Logo;
