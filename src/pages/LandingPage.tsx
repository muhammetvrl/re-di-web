import AnimatedBlobRing from '../components/AnimatedBlobRing';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className='relative flex items-center justify-center  min-h-screen pt-32 pb-16 bg-gray-900'>
      <div className='absolute inset-0 w-full h-full z-0'>
        <video
          src='https://player.vimeo.com/progressive_redirect/playback/1025525858/rendition/720p/file.mp4?loc=external&signature=f20355708bd43a4a6ae0660601c78926d2a558c0adbac0a4b3bf33c72bdf11c5'
          autoPlay
          loop
          muted
          playsInline
          className='w-full h-full object-cover opacity-70'
        />
        <div className='absolute inset-0 bg-black/40' />
      </div>
      <div className='relative z-10 flex flex-col items-center text-center px-4'>
        <h1 className='text-4xl md:text-6xl font-bold text-white mb-6'>
          See Risk Clearly with
          <br />
          AI-Powered Accuracy
        </h1>
        <p className='text-lg md:text-2xl text-white mb-8 max-w-2xl'>
          The insights property insurers trust for better underwriting, smarter pricing, and
          stronger communities.
          <br />
          Regulator-approved.
        </p>
        <div className='flex flex-col sm:flex-row gap-4'>
          <button
            onClick={() => navigate('/coming-soon')}
            className='px-8 py-3 rounded-full bg-accent text-white font-semibold text-lg transition hover:bg-pink-400'
          >
            Coming Soon
          </button>
          <button className='px-8 py-3 rounded-full border-2 border-white text-white font-semibold text-lg transition bg-transparent hover:bg-white hover:text-gray-900'>
            Why Re-di
          </button>
        </div>
      </div>
    </section>
  );
};

const brands = [
  { name: 'NEXT', color: 'text-gray-400' },
  { name: 'SafePoint', color: 'text-gray-500' },
  { name: 'STANDARD', color: 'text-gray-400' },
  { name: 'there.', color: 'text-gray-700' },
  { name: 'WEST BEND', color: 'text-gray-400' },
  { name: 'ZURICH', color: 'text-gray-500' },
];

const TrustedBySection = () => (
  <section className='w-full bg-white py-32 flex flex-col items-center'>
    <h2 className='text-3xl md:text-5xl font-semibold text-brand text-center mb-32'>
      Trusted by Leading Insurers
      <br />
      Across North America
    </h2>
    <div className='relative w-full max-w-6xl overflow-hidden group'>
      <div className='flex w-max animate-marquee group-hover:[animation-play-state:paused]'>
        {brands.concat(brands).map((brand, idx) => (
          <div
            key={idx}
            className={`mx-12 flex items-center text-3xl font-bold opacity-70 transition duration-200 hover:opacity-100 hover:brightness-125 cursor-pointer select-none ${brand.color}`}
          >
            {/* Placeholder logo as text */}
            {brand.name}
          </div>
        ))}
      </div>
    </div>
    <style>{`
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-marquee {
        animation: marquee 18s linear infinite;
      }
    `}</style>
  </section>
);

const AiInsightSection = () => {
  return (
    <section className='relative  md:min-h-screen w-full bg-[#f3f6f9] flex items-center justify-center py-56 md:py-32 overflow-hidden'>
      {/* Animated SVG background */}
      <div className='absolute inset-0 scale-[0.7] md:scale-[0.9] flex items-center justify-center pointer-events-none select-none'>
        <AnimatedBlobRing />
      </div>
      {/* Headline */}
      <div className='relative z-10 w-full flex flex-col items-center justify-center'>
        <h2 className='text-4xl md:text-6xl text-brand text-center max-w-5xl mx-auto leading-tight'>
          We use AI to deliver risk
          <br />
          insights about each and
          <br />
          every property.
        </h2>
      </div>
    </section>
  );
};

const VideoSection = () => (
  <section className='w-screen bg-[#f3f6f9] pt-8 flex justify-center'>
    <div className='relative w-full max-w-8xl h-[340px] md:h-[420px] rounded-3xl md:rounded-t-3xl overflow-hidden'>
      <video
        src='/videos/5122751_Cloud_Mountain_3840x2160.mp4'
        autoPlay
        loop
        muted
        playsInline
        className='w-full h-full object-cover opacity-70'
      />
      {/* Overlay text here if needed */}
    </div>
  </section>
);

const SolutionsSection = () => (
  <section className='w-full bg-brand py-24 flex flex-col items-center'>
    <h2 className='text-4xl md:text-5xl font-normal text-white text-left w-full max-w-7xl px-4 md:px-12 mb-6'>
      Award-Winning AI Solutions
    </h2>
    <div className='max-w-7xl w-full rounded-3xl  flex flex-col md:flex-row items-center md:items-stretch px-4 md:px-12 py-12 gap-8 md:gap-0'>
      {/* Left: Badges grid */}
      <div className=' py-4'>
        <img
          src='https://zesty.ai/uploads/awards/Copy_of_Awards_Visual_zesty-ai_%286%29-1440x800.png'
          alt='Awards Badges'
          className='  rounded-2xl shadow-lg object-contain'
        />
      </div>
      {/* Right: Text and button */}
      <div className='flex-grow flex flex-col justify-center items-start md:self-start  pl-4 mt-8 md:mt-0'>
        <h3 className='text-3xl md:text-4xl text-white font-normal mb-6'>
          Recognized for Innovation and Impact
        </h3>
        <p className='text-sm  text-white/80 mb-8 max-w-md'>
          Our award-winning solutions are transforming risk management for the insurance industry.
          Delivering results in the most challenging markets.
        </p>
        <button className='px-8 py-2 rounded-full bg-white text-brand font-medium text-sm shadow hover:bg-gray-100 transition'>
          Read the latest
        </button>
      </div>
    </div>
  </section>
);

const newsItems = [
  {
    date: 'May 15, 2025',
    title: 'Connecticut Insurance Department Green Lights AI-Powered Roof Quality Solution',
    href: '#',
  },
  {
    date: 'May 07, 2025',
    title:
      'Farmers and Mechanics Mutual Insurance Company of West Virginia Adopts ZestyAI to Strengthen Underwriting and Risk-Based Pricing',
    href: '#',
  },
];

const LatestNewsSection = () => (
  <section className='w-full bg-[#eceff1] border-t border-[#23205a] py-20 px-4 md:px-0'>
    <div className='max-w-7xl px-8 mx-auto'>
      <h2 className='text-4xl md:text-4xl font-normal text-brand mb-12'>Latest News</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-16'>
        {newsItems.map((item, i) => (
          <div key={i} className='flex flex-col'>
            <span className='text-accent font-medium mb-4 text-md'>News - {item.date}</span>
            <a
              href={item.href}
              className='multiline-underline-link text-3xl md:text-3xl font-medium text-brand leading-tight transition'
            >
              {item.title}
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const productData = [
  {
    title: 'Digital Roof',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <path
          d='M12 32L24 16L36 32'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    href: '#',
  },
  {
    title: 'Roof Age',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <path
          d='M16 32V24H32V32'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
        <path
          d='M12 32L24 16L36 32'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    ),
    href: '#',
  },
  {
    title: 'Location Insights',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <rect x='14' y='20' width='20' height='12' rx='2' stroke='currentColor' strokeWidth='2' />
        <rect x='20' y='28' width='8' height='4' rx='1' stroke='currentColor' strokeWidth='2' />
      </svg>
    ),
    href: '#',
  },
];

const ProductsSection = () => (
  <section className='w-full bg-[#f3f6f9]  pt-24 pb-16 px-2 md:px-0'>
    <div className='max-w-7xl mx-auto rounded-t-3xl bg-[#f3f6f9] pb-12 px-4 md:px-12 z-50'>
      <h2 className='text-5xl md:text-7xl font-normal text-brand mb-16'>Products</h2>
      <div className='grid grid-cols-12 gap-8 mb-20 items-start'>
        <div className='col-span-12 md:col-span-5'>
          <h4 className='text-3xl md:text-4xl text-brand font-normal'>
            <span>Property Insights</span>
          </h4>
        </div>
        <div className='col-span-12 md:col-span-5 md:col-start-7 '>
          <p className='text-2xl md:text-3xl text-brand font-normal max-w-lg text-left'>
            <span>
              Gain comprehensive
              <br />
              insights on every property.
            </span>{' '}
          </p>
        </div>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4'>
        {productData.map((product) => (
          <a
            key={product.title}
            href={product.href}
            className='group relative block rounded-xl bg-white transition-all duration-300 shadow-sm hover:shadow-lg hover:[background-image:linear-gradient(135deg,#ff3062_0%,#ff3062_100%)] focus:outline-none focus:ring-2 focus:ring-accent overflow-hidden'
            style={{ minHeight: 340 }}
          >
            {/* PROPERTY INSIGHTS top-left */}
            <div className='absolute top-4 left-4 z-10'>
              <div className='text-[0.6rem] tracking-widest text-gray-400'>PROPERTY INSIGHTS</div>
            </div>
            {/* Blurred blob in top right, animated on hover */}
            <span
              className='absolute right-0 top-0 w-64 h-64 md:w-[32rem] md:h-[32rem] bg-[#692d71]/60 blur-sm rounded-full pointer-events-none select-none transition-all duration-700 opacity-0 group-hover:opacity-90 group-hover:w-96 group-hover:h-96 group-hover:blur-sm z-0'
              style={{
                background:
                  'radial-gradient(circle, #582d74 10%, #5f2d72 15%, #632d72 20%,#752e70 25%, #982f6e 30%,  rgba(152,47,110,0) 100%)',
                filter: 'blur(15px)',
                transform: 'translate(50%,-50%)',
              }}
            />
            {/* Centered icon */}
            <div className='relative z-10 flex flex-col items-center justify-center h-full pt-16 pb-16'>
              <div className='w-40 h-40 rounded-full border border-gray-300 flex items-center justify-center mb-8 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white'>
                <span className='text-brand group-hover:text-white transition-all duration-300'>
                  {product.icon}
                </span>
              </div>
            </div>
            {/* Product title and arrow bottom row */}
            <div className='absolute left-4 right-4 bottom-4 z-10 flex items-center justify-between'>
              <span className='text-2xl  text-brand group-hover:text-white transition-all duration-300'>
                {product.title}
              </span>
              <span className='ml-2 text-brand group-hover:text-white transition-all duration-300'>
                <svg
                  width='28'
                  height='28'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

const riskModelsData = [
  {
    title: 'Wildfire',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <path
          d='M18 32c0-4 4-8 4-12 0 4 4 8 4 12'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
        <path
          d='M24 32c0-2 2-4 2-6 0 2 2 4 2 6'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
        <path
          d='M20 36c0-2 2-4 2-6 0 2 2 4 2 6'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
        <path
          d='M28 36c0-2 2-4 2-6 0 2 2 4 2 6'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
        />
      </svg>
    ),
    href: '#',
  },
  {
    title: 'Non-Weather Water',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <path
          d='M24 16l-8 8h16l-8-8z'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinejoin='round'
        />
        <circle cx='24' cy='28' r='4' stroke='currentColor' strokeWidth='2' />
      </svg>
    ),
    href: '#',
  },
  {
    title: 'Severe Storm',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <circle cx='24' cy='24' r='10' stroke='currentColor' strokeWidth='2' />
        <path d='M20 28l4-8 4 8' stroke='currentColor' strokeWidth='2' strokeLinejoin='round' />
      </svg>
    ),
    href: '#',
  },
  {
    title: 'Hail',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <circle cx='24' cy='24' r='10' stroke='currentColor' strokeWidth='2' />
        <circle cx='24' cy='32' r='2' fill='currentColor' />
        <circle cx='18' cy='30' r='2' fill='currentColor' />
        <circle cx='30' cy='30' r='2' fill='currentColor' />
      </svg>
    ),
    href: '#',
  },
  {
    title: 'Wind',
    icon: (
      <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
        <path
          d='M12 18h16a4 4 0 1 0-4-4'
          stroke='currentColor'
          strokeWidth='3'
          strokeLinecap='round'
        />
        <path
          d='M12 24h24a4 4 0 1 1-4 4'
          stroke='currentColor'
          strokeWidth='3'
          strokeLinecap='round'
        />
        <path
          d='M20 30h8a4 4 0 1 1-4 4'
          stroke='currentColor'
          strokeWidth='3'
          strokeLinecap='round'
        />
      </svg>
    ),
    href: '#',
  },
];

const RiskModelsSection = () => (
  <section className='w-full bg-[#f3f6f9]  px-2 md:px-0  '>
    <div className='max-w-7xl w-[92%] mx-auto border-t border-[#e3e7ed] md:pb-20'></div>
    <div className='max-w-7xl mx-auto pb-12 px-4 md:px-12'>
      <div className='grid grid-cols-12 gap-4 mb-12 items-end'>
        <div className='col-span-12 md:col-span-5'>
          <h2 className='text-xl md:text-4xl font-normal text-brand mb-8'>Risk Models</h2>
        </div>
        <div className='col-span-12 md:col-span-7 md:col-start-7'>
          <h4 className='text-2xl md:text-3xl text-brand font-medium max-w-lg text-left'>
            Accurately assess risk for
            <br />
            smarter decision-making.
          </h4>
        </div>
      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8'>
        {riskModelsData.map((model) => (
          <a
            key={model.title}
            href={model.href}
            className='group relative block rounded-xl bg-white transition-all duration-300 shadow-sm hover:shadow-lg hover:[background-image:linear-gradient(135deg,#ff3062_0%,#ff3062_100%)] focus:outline-none focus:ring-2 focus:ring-accent overflow-hidden'
            style={{ minHeight: 340 }}
          >
            {/* PERIL-SPECIFIC RISK MODELS top-left */}
            <div className='absolute top-4 left-4 z-10'>
              <div className='text-[0.6rem] tracking-widest text-gray-400'>
                PERIL-SPECIFIC RISK MODELS
              </div>
            </div>
            {/* Blurred blob in top right, animated on hover */}
            <span
              className='absolute right-0 top-0 w-64 h-64 md:w-[32rem] md:h-[32rem] bg-[#692d71]/60 blur-sm rounded-full pointer-events-none select-none transition-all duration-700 opacity-0 group-hover:opacity-90 group-hover:w-96 group-hover:h-96 group-hover:blur-sm z-0'
              style={{
                background:
                  'radial-gradient(circle, #582d74 10%, #5f2d72 15%, #632d72 20%,#752e70 25%, #982f6e 30%,  rgba(152,47,110,0) 100%)',
                filter: 'blur(15px)',
                transform: 'translate(50%,-50%)',
              }}
            />
            {/* Centered icon */}
            <div className='relative z-10 flex flex-col items-center justify-center h-full pt-16 pb-16'>
              <div className='w-40 h-40 rounded-full border border-gray-300 flex items-center justify-center mb-8 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white'>
                <span className='text-brand group-hover:text-white transition-all duration-300'>
                  {model.icon}
                </span>
              </div>
            </div>
            {/* Model title and arrow bottom row */}
            <div className='absolute left-4 right-4 bottom-4 z-10 flex items-center justify-between'>
              <span className='text-2xl text-brand group-hover:text-white transition-all duration-300'>
                {model.title}
              </span>
              <span className='ml-2 text-brand group-hover:text-white transition-all duration-300'>
                <svg
                  width='28'
                  height='28'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                >
                  <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => (
  <section className='w-full pb-12 px-2 md:px-0'>
    <div className='max-w-7xl mx-auto relative rounded-t-3xl overflow-hidden'>
      {/* Gradient blobs */}
      <span
        className='absolute'
        style={{
          top: '-18px',
          left: 0,
          width: '100vw',
          height: '100vw',
          background: 'radial-gradient(closest-side, #FF3062)',
          opacity: 1,
          zIndex: 0,
        }}
      />
      <span
        className='absolute'
        style={{
          top: 'calc(-0.7 * 100vw)',
          right: 'calc(-0.4 * 100vw)',
          width: '100vw',
          height: '100vw',
          background: 'radial-gradient(closest-side, #05012B, rgba(5,1,43,0))',
          opacity: 1,
          zIndex: 0,
        }}
      />
      <span
        className='absolute'
        style={{
          top: '-250px',
          left: '-200px',
          width: '50vw',
          height: '50vw',
          background: 'radial-gradient(closest-side , #E88685, rgba(232,134,133,0))',
          opacity: 1,
          zIndex: 0,
        }}
      />
      {/* Content */}
      <div className='relative z-10 flex flex-col md:flex-row items-center md:items-stretch gap-8  px-4 md:px-12 md:py-16'>
        {/* Left: Video placeholder and title */}
        <div className='flex-1 flex flex-col justify-between'>
          <h2 className='text-2xl md:text-3xl font-semibold text-white mb-12'>
            Proven Results. Trusted by <br />
            Industry Leaders.
          </h2>
          <div className='relative rounded-2xl overflow-hidden bg-black/30 w-full max-w-xl min-h-[320px] md:min-h-[340px] flex flex-col justify-end'>
            {/* Placeholder for video grid */}
            <video
              src='/videos/6037133_Man_Business_3840x2160.mp4'
              autoPlay
              loop
              muted
              playsInline
              className='absolute inset-0 w-full h-full object-cover'
            />
            <div className='relative z-10 p-6'>
              <div className='flex items-center'>
                <button className='w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-lg mr-4'>
                  <svg
                    width='32'
                    height='32'
                    fill='none'
                    stroke='#FF3062'
                    strokeWidth='3'
                    viewBox='0 0 24 24'
                  >
                    <path strokeLinecap='round' strokeLinejoin='round' d='M8 5v14l11-7z' />
                  </svg>
                </button>
                <span className='text-white text-lg font-semibold'>
                  Beyond Technology: Re-di as a Thought Partner
                </span>
              </div>
            </div>
          </div>
        </div>
        {/* Right: Testimonial */}
        <div className='flex-1 flex flex-col justify-center items-start self-end pb-4 md:pl-12'>
          <blockquote className='text-brand md:text-white text-2xl md:text-3xl italic font-medium md:mb-8'>
            “Our partnership has significantly improved our ability to assess and manage property
            risks.”
          </blockquote>
          <div className='text-white md:mb-8'>
            <div className='font-semibold'>Jonathan Schulz</div>
            <div className='text-sm'>
              AVP, Personal Lines
              <br />
              West Bend Insurance
            </div>
          </div>
          <button className='px-8 py-4 rounded-full bg-brand md:bg-white text-white md:text-brand font-semibold text-lg shadow hover:bg-gray-100 transition'>
            View testimonials and case studies
          </button>
        </div>
      </div>
    </div>
  </section>
);

const CTABannerSection = () => {
  const navigate = useNavigate();
  return (
    <section className='w-full bg-white pb-12 '>
      <div className='  w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-24 px-4 md:px-0'>
        <div className='text-2xl  md:text-4xl font-bold text-brand text-center md:text-left'>
          Unlock AI-driven risk <br /> insights.
        </div>
        <div className='text-2xl md:text-4xl text-brand text-center'>See Re-di in action.</div>
        <div>
          <button
            onClick={() => navigate('/coming-soon')}
            className='px-8 py-2 rounded-full bg-brand text-white text-md font-semibold shadow hover:bg-accent transition'
          >
            Coming Soon
          </button>
        </div>
      </div>
    </section>
  );
};

const footerLinks = [
  {
    heading: 'PROPERTY INSIGHTS',
    links: ['Digital Roof', 'Roof Age', 'Location Insights'],
  },
  {
    heading: 'PERIL-SPECIFIC RISK MODELS',
    links: ['Wildfire', 'Non-Weather Water', 'Severe Storm', 'Hail', 'Wind'],
  },
  {
    heading: 'MORE ABOUT US',
    links: ['Company', 'Careers'],
  },
  {
    heading: '',
    links: ['Case Studies', 'News'],
  },
];

const FooterSection = () => (
  <footer className='relative w-full bg-brand text-white pt-24 pb-12 px-4 md:px-0 overflow-hidden'>
    {/* Decorative SVG ring */}
    <svg
      className='absolute pb-12 md:pt-0 left-1/2 bottom-0 -translate-x-1/2 translate-y-1/3 w-[480px] h-[320px] opacity-70 pointer-events-none select-none'
      viewBox='0 0 600 400'
      fill='none'
    >
      <ellipse cx='300' cy='200' rx='220' ry='120' stroke='#FF3062' strokeWidth='32' fill='none' />
    </svg>
    <div className='max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12  mb-24 relative z-10'>
      {footerLinks.map((col, i) => (
        <div key={i}>
          {col.heading && (
            <div className='text-xs tracking-widest mb-6 text-white/70 font-mono'>
              {col.heading}
            </div>
          )}
          <ul>
            {col.links.map((link, j) => (
              <li
                key={j}
                className='mb-2 text-2xl md:text-3xl font-normal text-white hover:text-accent transition cursor-pointer'
              >
                {link}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className='max-w-7xl  w-full mx-auto flex flex-col md:flex-row px-4 md:px-4 md:pt-8 justify-between items-center gap-2 md:gap-4 text-sm text-white/80 relative z-10'>
      <span>Copyright 2025 Re-di</span>
      <a href='#' className='hover:text-accent transition'>
        Privacy Policy
      </a>
      <span>Website by Re-di</span>
    </div>
  </footer>
);

const LandingPage = () => {
  return (
    <div className='min-h-screen font-sans bg-white'>
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <AiInsightSection />
      <VideoSection />
      <ProductsSection />
      <RiskModelsSection />
      <TestimonialsSection />
      <CTABannerSection />
      <SolutionsSection />
      <LatestNewsSection />
      <FooterSection />
    </div>
  );
};

export default LandingPage;
