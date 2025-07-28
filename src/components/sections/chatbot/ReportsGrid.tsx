import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
import {
  FileText,
  Calendar,
  MapPin,
  Building,
  ArrowRight,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

interface Report {
  id: number;
  title: string;
  type: 'earthquake' | 'fire' | 'flood' | 'esg' | 'cybersecurity';
  status: 'active' | 'completed' | 'pending';
  location: string;
  facility: string;
  date: string;
  description: string;
  isActive: boolean;
}

const ReportsGrid = () => {
  //   const { t } = useTranslation();
  const navigate = useNavigate();

  // Mock reports data
  const reports: Report[] = [
    {
      id: 1,
      title: 'Earthquake GAP Analysis',
      type: 'earthquake',
      status: 'completed',
      location: 'Istanbul, Turkey',
      facility: 'X Facility – Office & Production',
      date: 'Jun 10 2025',
      description:
        'Comprehensive earthquake preparedness assessment with detailed gap analysis and action plans.',
      isActive: true,
    },
    {
      id: 2,
      title: 'Fire Safety Assessment',
      type: 'fire',
      status: 'pending',
      location: 'Ankara, Turkey',
      facility: 'Y Facility – Manufacturing',
      date: 'Jun 15 2025',
      description: 'Fire safety system evaluation and emergency response planning.',
      isActive: false,
    },
    {
      id: 3,
      title: 'Flood Risk Analysis',
      type: 'flood',
      status: 'active',
      location: 'Izmir, Turkey',
      facility: 'Z Facility – Warehouse',
      date: 'Jun 20 2025',
      description: 'Flood risk assessment for coastal facility with mitigation strategies.',
      isActive: false,
    },
    {
      id: 4,
      title: 'ESG Compliance Report',
      type: 'esg',
      status: 'completed',
      location: 'All Locations',
      facility: 'Corporate Headquarters',
      date: 'Jun 5 2025',
      description: 'Environmental, Social, and Governance compliance assessment.',
      isActive: false,
    },
    {
      id: 5,
      title: 'Cybersecurity Audit',
      type: 'cybersecurity',
      status: 'pending',
      location: 'Remote',
      facility: 'IT Infrastructure',
      date: 'Jun 25 2025',
      description: 'Comprehensive cybersecurity assessment and vulnerability analysis.',
      isActive: false,
    },
    {
      id: 6,
      title: 'Structural Integrity Assessment',
      type: 'earthquake',
      status: 'active',
      location: 'Bursa, Turkey',
      facility: 'A Facility – Industrial',
      date: 'Jun 12 2025',
      description: 'Structural analysis and seismic retrofit recommendations.',
      isActive: false,
    },
  ];

  const getTypeIcon = (type: Report['type']) => {
    switch (type) {
      case 'earthquake':
        return <AlertTriangle className='w-5 h-5 text-orange-500' />;
      case 'fire':
        return <AlertTriangle className='w-5 h-5 text-red-500' />;
      case 'flood':
        return <AlertTriangle className='w-5 h-5 text-blue-500' />;
      case 'esg':
        return <CheckCircle className='w-5 h-5 text-green-500' />;
      case 'cybersecurity':
        return <AlertTriangle className='w-5 h-5 text-purple-500' />;
    }
  };

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'active':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getTypeColor = (type: Report['type']) => {
    switch (type) {
      case 'earthquake':
        return 'bg-orange-50 border-orange-200';
      case 'fire':
        return 'bg-red-50 border-red-200';
      case 'flood':
        return 'bg-blue-50 border-blue-200';
      case 'esg':
        return 'bg-green-50 border-green-200';
      case 'cybersecurity':
        return 'bg-purple-50 border-purple-200';
    }
  };

  const handleReportClick = (report: Report) => {
    if (report.isActive) {
      // Navigate to the specific report page
      navigate('/reports', { state: { reportId: report.id } });
    }
  };

  return (
    <div className='w-full max-w-7xl mx-auto px-4 py-6'>
      {/* Header */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>Reports</h1>
        <p className='text-gray-600'>View and manage your risk assessment reports</p>
      </div>

      {/* Reports Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`bg-white rounded-lg shadow-sm border-t border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer ${
              report.isActive
                ? 'ring-2 ring-primary-blue/20 hover:ring-primary-blue/40'
                : 'opacity-60'
            } ${getTypeColor(report.type)}`}
            onClick={() => handleReportClick(report)}
          >
            {/* Header */}
            <div className='p-6 border-b border-gray-100'>
              <div className='flex items-start justify-between mb-3'>
                <div className='flex items-center gap-2'>
                  {getTypeIcon(report.type)}
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}
                  >
                    {report.status}
                  </span>
                </div>
                {report.isActive && <div className='w-2 h-2 bg-primary-blue rounded-full'></div>}
              </div>

              <h3 className='text-lg font-semibold text-gray-900 mb-2'>{report.title}</h3>
              <p className='text-sm text-gray-600 mb-4'>{report.description}</p>
            </div>

            {/* Details */}
            <div className='p-6 space-y-3'>
              <div className='flex items-center gap-2 text-sm text-gray-600'>
                <MapPin className='w-4 h-4' />
                <span>{report.location}</span>
              </div>

              <div className='flex items-center gap-2 text-sm text-gray-600'>
                <Building className='w-4 h-4' />
                <span>{report.facility}</span>
              </div>

              <div className='flex items-center gap-2 text-sm text-gray-600'>
                <Calendar className='w-4 h-4' />
                <span>{report.date}</span>
              </div>
            </div>

            {/* Footer */}
            <div className='px-6 py-4 bg-gray-50 border-t border-gray-100'>
              <div className='flex items-center justify-between'>
                <span className='text-sm text-gray-500'>
                  {report.isActive ? 'Click to view' : 'Coming soon'}
                </span>
                {report.isActive && <ArrowRight className='w-4 h-4 text-primary-blue' />}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {reports.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className='text-center py-12'>
          <FileText className='w-12 h-12 text-gray-400 mx-auto mb-4' />
          <h3 className='text-lg font-medium text-gray-900 mb-2'>No reports available</h3>
          <p className='text-gray-600'>Reports will appear here once assessments are completed</p>
        </motion.div>
      )}
    </div>
  );
};

export default ReportsGrid;
