import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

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

function ProductsDropdown({ closing = false }) {
  return (
    <div
      className={`absolute left-[0px] top-0 mt-0 w-full  bg-white/95 rounded-2xl shadow-2xl border border-gray-100 p-8 flex -z-20 ${closing ? 'animate-slideUp' : 'animate-slideDown'}`}
      style={{ minHeight: 260 }}
    >
      <div className='relative flex w-full z-10'>
        {/* Left: Peril-Specific Risk Models */}
        <div className='flex-1 mr-8'>
          <div className='text-xl font-semibold text-brand mb-6'>Peril-Specific Risk Models</div>
          <div className='grid grid-cols-3 gap-4'>
            {riskModelsData.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className='flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition'
              >
                <span className='text-brand mb-2'>{item.icon}</span>
                <span className='text-md text-brand font-medium text-center'>{item.title}</span>
              </a>
            ))}
          </div>
        </div>
        {/* Right: Property Insights */}
        <div className='flex-1'>
          <div className='text-xl font-semibold text-brand mb-6'>Property Insights</div>
          <div className='grid grid-cols-3 gap-4'>
            {productData.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className='flex flex-col items-center justify-center p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition'
              >
                <span className='text-brand mb-2'>{item.icon}</span>
                <span className='text-md text-brand font-medium text-center'>{item.title}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Add industries data ---
const industriesData = [
  {
    heading: 'Insurance',
    items: [
      {
        title: 'Personal Lines',
        icon: (
          <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
            <path
              d='M24 12L12 20v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V20L24 12z'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinejoin='round'
            />
            <rect x='18' y='28' width='4' height='4' rx='1' fill='currentColor' />
            <rect x='26' y='28' width='4' height='4' rx='1' fill='currentColor' />
          </svg>
        ),
        href: '#',
      },
      {
        title: 'Commercial Lines',
        icon: (
          <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
            <rect
              x='10'
              y='20'
              width='28'
              height='14'
              rx='2'
              stroke='currentColor'
              strokeWidth='2'
            />
            <rect x='16' y='26' width='6' height='8' rx='1' fill='currentColor' />
            <rect x='26' y='26' width='6' height='8' rx='1' fill='currentColor' />
          </svg>
        ),
        href: '#',
      },
    ],
  },
  {
    heading: 'Real Estate',
    items: [
      {
        title: 'Real Estate',
        icon: (
          <svg width='48' height='48' viewBox='0 0 48 48' fill='none'>
            <rect
              x='12'
              y='20'
              width='24'
              height='14'
              rx='2'
              stroke='currentColor'
              strokeWidth='2'
            />
            <path d='M32 20v-4h-4v4' stroke='currentColor' strokeWidth='2' />
            <rect x='20' y='28' width='8' height='6' rx='1' fill='currentColor' />
            <path d='M36 34v-6h4v6' stroke='currentColor' strokeWidth='2' />
            <rect x='36' y='32' width='4' height='2' fill='currentColor' />
          </svg>
        ),
        href: '#',
      },
    ],
  },
];

// --- IndustriesDropdown component ---
function IndustriesDropdown({ closing = false }) {
  return (
    <div
      className={`absolute left-[0px] top-0 mt-0 w-full bg-white/95 rounded-2xl shadow-2xl border border-gray-100 p-8 flex -z-20 ${closing ? 'animate-slideUp' : 'animate-slideDown'}`}
      style={{ minHeight: 260 }}
    >
      <div className='relative flex w-full z-10'>
        {/* Insurance */}
        <div className='flex-1 mr-8'>
          <div className='text-2xl font-normal text-brand mb-6'>Insurance</div>
          <div className='flex gap-6'>
            {industriesData[0].items.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className='flex flex-col items-center justify-center p-8 bg-white border border-gray-200 rounded-xl hover:shadow-md transition min-w-[260px] min-h-[160px]'
              >
                <span className='text-brand mb-4'>{item.icon}</span>
                <span className='text-lg text-brand font-normal text-center'>{item.title}</span>
              </a>
            ))}
          </div>
        </div>
        {/* Real Estate */}
        <div className='flex-1'>
          <div className='text-2xl font-normal text-brand mb-6'>Real Estate</div>
          <div className='flex gap-6'>
            {industriesData[1].items.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className='flex flex-col items-center justify-center p-8 bg-white border border-gray-200 rounded-xl hover:shadow-md transition min-w-[260px] min-h-[160px]'
              >
                <span className='text-brand mb-4'>{item.icon}</span>
                <span className='text-lg text-brand font-normal text-center'>{item.title}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- ResourcesDropdown component ---
function ResourcesDropdown({ closing = false }) {
  const resources = [
    { title: 'Blog', href: '#' },
    { title: 'Press Room', href: '#' },
    { title: 'Research', href: '#' },
  ];
  return (
    <div
      className={`absolute left-[0px] top-0 mt-0 w-full bg-white/95 rounded-2xl shadow-2xl border border-gray-100 p-8 flex -z-20 ${closing ? 'animate-slideUp' : 'animate-slideDown'}`}
      style={{ minHeight: 220 }}
    >
      <div className='relative flex w-full z-10 gap-8'>
        {resources.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className='flex flex-col items-start justify-end p-8 bg-white border border-gray-200 rounded-xl hover:shadow-md transition min-w-[340px] min-h-[180px] text-xl text-brand font-normal'
          >
            {item.title}
          </a>
        ))}
      </div>
    </div>
  );
}

// --- AboutDropdown component ---
function AboutDropdown({ closing = false }) {
  const about = [
    { title: 'Company', href: '#' },
    { title: 'Careers', href: '#' },
  ];
  return (
    <div
      className={`absolute left-[0px] top-0 mt-0 w-full bg-white/95 rounded-2xl shadow-2xl border border-gray-100 p-8 flex -z-20 ${closing ? 'animate-slideUp' : 'animate-slideDown'}`}
      style={{ minHeight: 220 }}
    >
      <div className='relative flex w-full z-10 gap-8'>
        {about.map((item) => (
          <a
            key={item.title}
            href={item.href}
            className='flex flex-col items-start justify-end p-8 bg-white border border-gray-200 rounded-xl hover:shadow-md transition min-w-[340px] min-h-[180px] text-xl text-brand font-normal'
          >
            {item.title}
          </a>
        ))}
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { label: 'Products', dropdown: <ProductsDropdown /> },
  { label: 'Industries', dropdown: <IndustriesDropdown /> },
  { label: 'Resources', dropdown: <ResourcesDropdown /> },
  { label: 'Case Studies' },
  { label: 'About', dropdown: <AboutDropdown /> },
];

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [closingDropdown, setClosingDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();

  const handleDropdownOpen = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setClosingDropdown(null);
    setOpenDropdown(label);
  };

  const handleDropdownClose = (label: string) => {
    setClosingDropdown(label);
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
      setClosingDropdown(null);
      closeTimeoutRef.current = null;
    }, 300);
  };

  return (
    <nav className='w-[97%] rounded-[3.3rem] flex items-center justify-between px-4 py-[0.438rem] bg-white/80 backdrop-blur-md fixed top-5 left-1/2 z-50 border-b border-gray-100 shadow-md transform -translate-x-1/2'>
      {/* Logo and brand */}
      <div className='flex items-center space-x-2 mr-8'>
        <div className='w-8 h-8 rounded-full border-2 border-brand flex items-center justify-center'>
          <span className='text-brand font-bold text-xl'>R</span>
        </div>
        <span className='text-2xl font-semibold text-brand tracking-tight'>Re-di</span>
      </div>
      {/* Desktop menu */}
      {!mobileMenuOpen && (
        <>
          <div className='hidden md:flex items-center space-x-8 text-brand'>
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className=''
                onMouseEnter={() => item.dropdown && handleDropdownOpen(item.label)}
                onMouseLeave={() => item.dropdown && handleDropdownClose(item.label)}
              >
                <button className='flex items-center text-base font-sm text-gray-800 hover:text-brand transition focus:outline-none'>
                  {item.label}
                  <svg
                    className='ml-1 w-3 h-3'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
                  </svg>
                </button>
                {item.dropdown &&
                  (openDropdown === item.label || closingDropdown === item.label) &&
                  React.cloneElement(item.dropdown, {
                    closing: closingDropdown === item.label,
                  })}
              </div>
            ))}
          </div>
          {/* Desktop right buttons */}
          <div className='hidden md:flex items-center space-x-2'>
            {/* TODO: Temporary disabled add back when we have a sign in page */}
            {/* <button className="px-4 py-2 rounded-full border-[1px] text-[0.875rem] border-brand text-brand font-medium transition bg-transparent hover:bg-brand hover:text-white flex items-center">
              Sign in
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </button> */}
            <button
              onClick={() => navigate('/coming-soon')}
              className='disabled px-4 py-2 rounded-full bg-brand text-white text-[0.875rem] font-medium transition hover:bg-accent'
            >
              Coming Soon
            </button>
          </div>
        </>
      )}
      {/* Mobile hamburger menu */}
      <div className='md:hidden relative flex items-center'>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className='p-2 rounded-full focus:outline-none'
        >
          {mobileMenuOpen ? (
            <svg
              width='32'
              height='32'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              viewBox='0 0 24 24'
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
            </svg>
          ) : (
            <svg
              width='32'
              height='32'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              viewBox='0 0 24 24'
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M4 8h16M4 16h16' />
            </svg>
          )}
        </button>
      </div>
      {/* Mobile menu overlay, positioned below navbar */}
      {mobileMenuOpen && (
        <>
          {/* Main mobile menu */}
          {!openDropdown && (
            <div
              className='fixed inset-0 left-1/2 top-0 w-[97%] -translate-x-1/2 flex flex-col rounded-b-3xl pt-2 animate-slideRight z-50'
              style={{ marginTop: '3.5rem' }}
            >
              <div className='flex flex-col gap-6 px-8 pt-8 pb-4 flex-1 rounded-2xl bg-white/95 backdrop-blur-md'>
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    className='text-left text-2xl font-normal text-brand flex items-center justify-between w-full py-2 border-b border-gray-200'
                    // onClick={() => {
                    //   if (item.label === 'Products') setOpenDropdown('Products');
                    //   else setMobileMenuOpen(false);
                    // }}
                  >
                    {item.label}
                    {item.dropdown && <span className='ml-2 text-xl'>+</span>}
                  </button>
                ))}
                <div className='flex flex-col gap-2 mt-8'>
                  <a href='#' className='text-brand text-lg'>
                    News
                  </a>
                  <a href='#' className='text-brand text-lg'>
                    Company
                  </a>
                  <a href='#' className='text-brand text-lg'>
                    Careers
                  </a>
                </div>
              </div>
              <div className='flex gap-4 items-center mt-1 px-6 py-2  bg-white/80 rounded-2xl '>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/coming-soon');
                  }}
                  className='flex-1 px-4 py-3 rounded-full bg-accent text-white font-semibold text-lg shadow hover:bg-pink-400 transition'
                >
                  Watch a demo
                </button>
                <button className='flex-1 px-4 py-3 rounded-full border border-brand text-brand font-semibold text-lg bg-white hover:bg-brand hover:text-white transition'>
                  Sign in ↗
                </button>
              </div>
            </div>
          )}
          {/* Products dropdown overlay */}
          {/* {openDropdown === 'Products' && (
            <div className="fixed top-0 inset-x-0 mx-auto w-[97%] max-w-md flex flex-col items-center rounded-3xl pt-4 animate-slideRight z-50" style={{marginTop: '3.5rem'}}>
              <div className="flex items-center px-6 pt-8 mb-8 ">
                <button onClick={() => setOpenDropdown(null)} className="mr-4 text-accent text-2xl font-bold focus:outline-none">&larr;</button>
                <span className="text-2xl font-semibold text-accent">Products</span>
              </div>
              <div className="flex-1 px-6">
                <div className="mb-8">
                  <div className="text-xs font-mono tracking-widest text-gray-400 mb-4">PERIL-SPECIFIC RISK MODELS</div>
                  <div className="flex flex-col gap-2 mb-8">
                    <span className="text-lg text-brand font-normal">Wildfire</span>
                    <span className="text-lg text-brand font-normal">Non-Weather Water</span>
                    <span className="text-lg text-brand font-normal">Severe Storm</span>
                    <span className="text-lg text-brand font-normal">Hail</span>
                    <span className="text-lg text-brand font-normal">Wind</span>
                  </div>
                  <div className="text-xs font-mono tracking-widest text-gray-400 mb-4">PROPERTY INSIGHTS</div>
                  <div className="flex flex-col gap-2">
                    <span className="text-lg text-brand font-normal">Digital Roof</span>
                    <span className="text-lg text-brand font-normal">Roof Age</span>
                    <span className="text-lg text-brand font-normal">Location Insights</span>
                  </div>
                </div>
              </div>
            </div>
          )} */}
        </>
      )}
    </nav>
  );
}
