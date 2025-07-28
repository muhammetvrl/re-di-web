import { useState } from 'react';
import {
  Menu as MenuIcon,
  Pencil as PencilIcon,
  ChevronRight,
  ChevronDown,
  PieChart,
  Layers,
  Bell,
  FileText,
  MapPin,
  MoreHorizontal,
  type LucideIcon,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ChatView from '../components/sections/chatbot/Chatview';
import ReportsGrid from '../components/sections/chatbot/ReportsGrid';
import { Badge } from 'primereact/badge';

const ChatBotPage: React.FC = () => {
  const { t } = useTranslation();
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [currentView, setCurrentView] = useState<'chat' | 'reports'>('chat');
  //   const [showChat, setShowChat] = useState(true);
  //   const [recentChats, setRecentChats] = useState<string[]>([
  //     'Esg Gaps For Supplier',
  //     'Flood Risk In İzmir Facility',
  //     'Pending Fire Drill Task',
  //   ]);

  const recentChats = [
    t('chatbotPage.recentChats.0'),
    t('chatbotPage.recentChats.1'),
    t('chatbotPage.recentChats.2'),
  ];

  const navigate = useNavigate();

  /* ------------ Settings Dropdown ------------- */
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleLogout = () => {
    // Remove user information (role) from localStorage
    localStorage.removeItem('role');
    // Close dropdown
    setSettingsOpen(false);
    // Navigate back to the login page
    navigate('/login');
  };

  /* ------------ Sidebar Data ------------- */
  const role = localStorage.getItem('role');

  interface NavItem {
    title: string;
    desc: string;
    icon: LucideIcon;
    path?: string; // optional if parent with children
    gradient?: boolean;
    children?: NavItem[];
  }

  // ----------------------- Navigation configuration -----------------------
  const riskMapChild: NavItem = {
    title: t('chatbotPage.nav.riskMap.title'),
    desc: t('chatbotPage.nav.riskMap.desc'),
    icon: MapPin,
    path: '/risk-map',
  };

  // Items visible only to admin users
  const adminNav: NavItem[] = [
    {
      title: t('chatbotPage.nav.dashboard.title'),
      desc: t('chatbotPage.nav.dashboard.desc'),
      icon: PieChart,
      path: '#',
    },
    { title: t('chatbotPage.nav.alerts.title'), desc: '', icon: Bell, path: '/alerts' },
    {
      title: t('chatbotPage.nav.templates.title'),
      desc: t('chatbotPage.nav.templates.desc'),
      icon: Layers,
      path: '/builder',
      gradient: true,
    },
  ];

  // Items visible only to customer users
  const customerNav: NavItem[] = [
    {
      title: t('chatbotPage.nav.dashboard.title'),
      desc: t('chatbotPage.nav.dashboard.desc'),
      icon: PieChart,
      path: '#',
      children: [riskMapChild],
    },
    {
      title: t('chatbotPage.nav.reports.title'),
      desc: t('chatbotPage.nav.reports.desc'),
      icon: FileText,
      path: '#',
    },
    { title: t('chatbotPage.nav.alerts.title'), desc: '', icon: Bell, path: '/alerts' },
    {
      title: t('chatbotPage.nav.gapTest.title'),
      desc: t('chatbotPage.nav.gapTest.desc'),
      icon: FileText,
      path: '/assessment',
    },
  ];

  // Combine role-specific items
  const mainNav: NavItem[] = role === 'admin' ? adminNav : customerNav;

  // State to track which parent items are expanded
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (title: string) =>
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }));

  // Handle navigation item clicks
  const handleNavClick = (item: NavItem) => {
    if (item.title === t('chatbotPage.nav.reports.title')) {
      setCurrentView('reports');
    } else if (item.path && item.path !== '#') {
      navigate(item.path);
    }
  };

  // Recursive render function
  const renderNavItem = (item: NavItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = expanded[item.title];
    const padding = level === 0 ? '' : `pl-${level * 4}`; // Tailwind padding class

    // Add badge to alerts
    const isAlert = item.icon === Bell;
    const alertCount = 2; // Hardcoded for demo

    return (
      <li key={`${item.title}-${level}`} className={padding}>
        <button
          type='button'
          className={`w-full flex items-center justify-between group cursor-pointer px-2 py-1.5 rounded-lg transition text-left ${
            item.gradient
              ? 'bg-gradient-to-br from-primary-blue/10 via-accent-blue/20 to-transparent hover:bg-primary-blue/10'
              : 'hover:bg-gray-100'
          }`}
          onClick={() => {
            if (hasChildren) toggleExpand(item.title);
            else handleNavClick(item);
          }}
        >
          <span className='flex items-center gap-3 relative'>
            {/* Icon with badge for alerts */}
            <span className='relative'>
              <item.icon
                className={`w-4 h-4 ${item.gradient ? 'text-primary-blue' : 'text-gray-700'}`}
              />
              {isAlert && (
                <Badge
                  value={alertCount}
                  severity='danger'
                  className='absolute -top-2 -right-2 z-10'
                  style={{
                    minWidth: 15,
                    height: 15,
                    fontSize: 10,
                    background: '#ef4444',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                  }}
                />
              )}
            </span>
            <span>
              <span
                className={`font-semibold text-sm ${item.gradient ? 'text-primary-blue' : 'text-gray-900'}`}
              >
                {item.title}
              </span>
              {item.desc && <span className='block text-[10px] text-gray-400'>{item.desc}</span>}
            </span>
          </span>
          {hasChildren ? (
            isOpen ? (
              <ChevronDown className='w-3.5 h-3.5 text-gray-300' />
            ) : (
              <ChevronRight className='w-3.5 h-3.5 text-gray-300' />
            )
          ) : (
            <ChevronRight className='w-3.5 h-3.5 text-gray-300 group-hover:text-gray-400' />
          )}
        </button>
        {hasChildren && isOpen && (
          <ul className='flex flex-col gap-0.5 mt-1 ml-4 border-l border-gray-200 pl-2'>
            {item.children!.map((child) => renderNavItem(child, level + 1))}
          </ul>
        )}
      </li>
    );
  };

  //   const riskCategories = [
  //     { title: 'Earthquake Risk', desc: 'Seismic analysis', icon: Globe, path: '#' },
  //     { title: 'Fire Safety', desc: 'Prevention & response', icon: Flame, path: '#' },
  //     { title: 'Cybersecurity', desc: 'Digital threats', icon: Shield, path: '#' },
  //     { title: 'ESG Compliance', desc: 'Sustainability', icon: Leaf, path: '#' },
  //     { title: 'Health Risks', desc: 'Medical emergencies', icon: HeartPulse, path: '#' },
  //   ];

  //   const startNewChat = () => {
  //     const newTitle = `Untitled Chat ${recentChats.length + 1}`;
  //     setRecentChats((prev) => [newTitle, ...prev.slice(0, 4)]);
  //     setShowChat(true);
  //   };

  return (
    <>
      {/* Top-left bar when sidebar is closed */}
      {!sidebarVisible && (
        <div className='fixed top-4 left-4 z-50 flex items-center gap-3'>
          {/* Sidebar Toggle Button */}
          <button
            className='rounded-xl p-2 hover:bg-gray-100 transition flex items-center justify-center'
            onClick={() => setSidebarVisible(true)}
            aria-label={t('chatbotPage.openSidebarAria')}
          >
            <MenuIcon className='w-6 h-6 text-gray-700' />
          </button>
          {/* New Chat Button */}
          <button
            className='rounded-xl p-2 hover:bg-gray-100 transition flex items-center justify-center'
            aria-label={t('chatbotPage.newChatAria')}
            // onClick={startNewChat}
          >
            <PencilIcon className='w-6 h-6 text-gray-700' />
          </button>
          {/* App Name / Logo */}
          <span className='font-normal text-xl text-gray-900 tracking-tight ml-1 select-none'>
            re-di
          </span>
        </div>
      )}

      {/* Backdrop for mobile when sidebar is open */}
      {sidebarVisible && (
        <div
          className='fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden'
          onClick={() => setSidebarVisible(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-full bg-gray-50 border-r border-gray-100 flex flex-col p-6 pt-2 min-h-screen overflow-y-auto transition-transform duration-300 ease-in-out ${sidebarVisible ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className='flex items-center justify-between'>
          <button
            className='bg-gray-50 border border-gray-200 rounded-lg shadow-sm p-1 hover:bg-gray-100 transition flex items-center justify-center w-8 h-8'
            onClick={() => setSidebarVisible(false)}
            aria-label={t('chatbotPage.closeSidebarAria')}
          >
            <MenuIcon className='w-5 h-5 text-gray-700' />
          </button>
        </div>

        {/* User Profile */}
        <div className='mb-4 mt-6'>
          <div className='flex items-center justify-between'>
            <div>
              <h2 className='text-lg font-semibold text-gray-900'>john appleseed</h2>
              <button
                className='text-sm text-gray-400 hover:underline mt-1 block'
                onClick={() => {}}
              >
                {t('chatbotPage.viewProfile')}
              </button>
            </div>
            <div className='relative'>
              <button
                type='button'
                aria-label={t('chatbotPage.settingsAria')}
                onClick={() => setSettingsOpen((prev) => !prev)}
                className='p-1 rounded hover:bg-gray-100 transition'
              >
                <MoreHorizontal className='w-5 h-5 text-gray-600' />
              </button>

              {/* Dropdown */}
              {settingsOpen && (
                <div className='absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-md shadow-lg z-50'>
                  <div className='flex flex-col gap-2'>
                    <ul className='block w-full text-left px-4 py-1 text-sm text-gray-700 hover:bg-gray-100'>
                      {t('chatbotPage.settings')}
                    </ul>
                    <button
                      type='button'
                      onClick={handleLogout}
                      className='block w-full text-left px-4 py-1 font-semibold text-sm text-gray-700 hover:bg-gray-100'
                    >
                      {t('chatbotPage.logout')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav aria-label='Sidebar main navigation' className='mb-6'>
          <ul className='flex flex-col gap-0.5'>{mainNav.map((item) => renderNavItem(item))}</ul>
        </nav>

        {/* Risk Categories (hidden for customers) */}
        {/* {role !== 'customer' && (
          <div className="mb-6">
            <div className="text-xs font-bold text-gray-700 mb-2">RISK CATEGORIES</div>
            <ul className="flex flex-col gap-0.5">
              {riskCategories.map((item) => (
                <li key={item.title}>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between group cursor-pointer px-2 py-1.5 rounded-lg hover:bg-gray-100 transition text-left"
                    onClick={() => navigate(item.path)}
                  >
                    <span className="flex items-center gap-3">
                      <item.icon className="w-4 h-4 text-gray-700" />
                      <span>
                        <span className="font-semibold text-sm text-gray-900">{item.title}</span>
                        {item.desc && (
                          <span className="block text-[10px] text-gray-400">{item.desc}</span>
                        )}
                      </span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-400" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )} */}

        {/* Recent Chats */}
        <div className='mt-6'>
          <div className='text-xs font-bold text-gray-700 mb-2'>
            {t('chatbotPage.recentChatsTitle')}
          </div>
          <ul className='text-xs'>
            {recentChats.map((title) => (
              <li
                key={title}
                className='text-gray-600 hover:text-primary-blue cursor-pointer px-2 py-1 transition whitespace-nowrap overflow-hidden text-ellipsis'
              >
                {title}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        className={`min-h-screen mx-auto flex flex-col items-center justify-center px-4 py-6 transition-all duration-300 ease-in-out ${sidebarVisible ? 'ms:ml-64 ml-64' : 'ml-0'}`}
      >
        {/* Chat view placeholder */}
        {/* {showChat && <ChatView />} */}
        {currentView === 'chat' ? <ChatView /> : <ReportsGrid />}
      </main>
    </>
  );
};

export default ChatBotPage;
