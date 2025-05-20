import { useNavigate } from 'react-router-dom';

const ComingSoon = () => {
  const navigate = useNavigate();
  return (
    <div className='relative min-h-screen w-full flex items-center justify-center bg-gray-900 overflow-hidden'>
      {/* Background video */}
      <video
        src='/videos/5122751_Cloud_Mountain_3840x2160.mp4'
        autoPlay
        loop
        muted
        playsInline
        className='absolute inset-0 w-full h-full object-cover opacity-70 z-0'
      />
      {/* Overlay */}
      <div className='absolute inset-0 bg-black/40 z-10' />
      {/* Centered content */}
      <div className='relative z-20 flex flex-col items-center justify-center w-full px-4'>
        <h1 className='text-5xl md:text-7xl font-bold text-white text-center mb-8 drop-shadow-lg'>
          Coming Soon
        </h1>
        <p className='text-lg md:text-2xl text-white/90 text-center max-w-2xl mb-8 drop-shadow'>
          We're working hard to bring you something amazing. Stay tuned!
        </p>
        <button
          onClick={() => navigate('/')}
          className='px-8 py-3 rounded-full bg-accent text-white font-semibold text-lg shadow hover:bg-brand transition'
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ComingSoon;
