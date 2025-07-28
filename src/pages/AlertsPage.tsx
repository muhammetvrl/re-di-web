import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Users,
  Search,
  MoreHorizontal,
} from 'lucide-react';
// import { useTranslation } from 'react-i18next';
import { Badge } from 'primereact/badge';

interface Alert {
  id: number;
  title: string;
  type: 'warning' | 'critical' | 'info' | 'success';
  status: 'active' | 'resolved' | 'pending';
  priority: 'high' | 'medium' | 'low';
  location: string;
  affectedUsers: number;
  timestamp: string;
  description: string;
}

const AlertsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock alerts data
  const alerts: Alert[] = [
    {
      id: 1,
      title: 'Earthquake Warning - Istanbul Region',
      type: 'critical',
      status: 'active',
      priority: 'high',
      location: 'Istanbul, Turkey',
      affectedUsers: 1250,
      timestamp: '2025-01-15 14:30:00',
      description:
        'Seismic activity detected in the Istanbul region. Immediate evacuation recommended for affected areas.',
    },
    {
      id: 2,
      title: 'Fire Safety System Maintenance Due',
      type: 'warning',
      status: 'pending',
      priority: 'medium',
      location: 'Ankara Office',
      affectedUsers: 45,
      timestamp: '2025-01-15 10:15:00',
      description:
        'Quarterly fire safety system maintenance is due. Schedule maintenance within 7 days.',
    },
    {
      id: 3,
      title: 'Cybersecurity Threat Detected',
      type: 'critical',
      status: 'active',
      priority: 'high',
      location: 'All Locations',
      affectedUsers: 3200,
      timestamp: '2025-01-15 09:45:00',
      description:
        'Suspicious network activity detected. IT team investigating potential security breach.',
    },
    {
      id: 4,
      title: 'Weather Alert - Heavy Rainfall',
      type: 'info',
      status: 'active',
      priority: 'medium',
      location: 'Izmir Facility',
      affectedUsers: 180,
      timestamp: '2025-01-15 08:20:00',
      description:
        'Heavy rainfall expected in the Izmir region. Flood prevention measures activated.',
    },
    {
      id: 5,
      title: 'ESG Compliance Report Submitted',
      type: 'success',
      status: 'resolved',
      priority: 'low',
      location: 'Headquarters',
      affectedUsers: 15,
      timestamp: '2025-01-14 16:00:00',
      description: 'Q4 ESG compliance report successfully submitted to regulatory authorities.',
    },
    {
      id: 6,
      title: 'Emergency Response Drill Completed',
      type: 'success',
      status: 'resolved',
      priority: 'low',
      location: 'All Facilities',
      affectedUsers: 850,
      timestamp: '2025-01-14 11:30:00',
      description:
        'Monthly emergency response drill completed successfully. All teams responded within target time.',
    },
  ];

  const getTypeIcon = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className='w-5 h-5 text-red-500' />;
      case 'warning':
        return <Bell className='w-5 h-5 text-yellow-500' />;
      case 'info':
        return <Clock className='w-5 h-5 text-blue-500' />;
      case 'success':
        return <CheckCircle className='w-5 h-5 text-green-500' />;
    }
  };

  const getTypeColor = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      case 'success':
        return 'bg-green-50 border-green-200';
    }
  };

  const getPriorityColor = (priority: Alert['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
    }
  };

  const filteredAlerts = alerts.filter((alert) => {
    const matchesFilter = selectedFilter === 'all' || alert.status === selectedFilter;
    const matchesSearch =
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>Alerts Dashboard</h1>
          <p className='text-gray-600'>Monitor and manage all system alerts and notifications</p>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'
          >
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-600'>Active Alerts</p>
                <p className='text-2xl font-bold text-red-600'>
                  {alerts.filter((a) => a.status === 'active').length}
                </p>
              </div>
              <AlertTriangle className='w-8 h-8 text-red-500' />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'
          >
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-600'>Pending</p>
                <p className='text-2xl font-bold text-yellow-600'>
                  {alerts.filter((a) => a.status === 'pending').length}
                </p>
              </div>
              <Clock className='w-8 h-8 text-yellow-500' />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'
          >
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-600'>Resolved</p>
                <p className='text-2xl font-bold text-green-600'>
                  {alerts.filter((a) => a.status === 'resolved').length}
                </p>
              </div>
              <CheckCircle className='w-8 h-8 text-green-500' />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'
          >
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm text-gray-600'>Total Affected</p>
                <p className='text-2xl font-bold text-blue-600'>
                  {alerts.reduce((sum, alert) => sum + alert.affectedUsers, 0)}
                </p>
              </div>
              <Users className='w-8 h-8 text-blue-500' />
            </div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200 mb-6'>
          <div className='flex flex-col md:flex-row gap-4 items-center justify-between'>
            <div className='flex gap-4'>
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedFilter === 'all'
                    ? 'bg-primary-blue text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedFilter('active')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedFilter === 'active'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setSelectedFilter('pending')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedFilter === 'pending'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setSelectedFilter('resolved')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  selectedFilter === 'resolved'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Resolved
              </button>
            </div>

            <div className='relative'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400' />
              <input
                type='text'
                placeholder='Search alerts...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent'
              />
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className='space-y-4'>
          {filteredAlerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-white rounded-lg p-6 shadow-sm border-t border-gray-200 ${getTypeColor(alert.type)}`}
            >
              <div className='flex items-start justify-between'>
                <div className='flex items-start gap-4 flex-1'>
                  <div className='mt-1'>{getTypeIcon(alert.type)}</div>

                  <div className='flex-1'>
                    <div className='flex items-center gap-3 mb-2'>
                      <h3 className='text-lg font-semibold text-gray-900'>{alert.title}</h3>
                      <Badge
                        value={alert.status}
                        severity={
                          alert.status === 'active'
                            ? 'danger'
                            : alert.status === 'pending'
                              ? 'warning'
                              : 'success'
                        }
                        className='text-xs'
                      />
                      <div
                        className={`w-3 h-3 rounded-full ${getPriorityColor(alert.priority)}`}
                      ></div>
                    </div>

                    <p className='text-gray-600 mb-3'>{alert.description}</p>

                    <div className='flex items-center gap-6 text-sm text-gray-500'>
                      <div className='flex items-center gap-1'>
                        <MapPin className='w-4 h-4' />
                        <span>{alert.location}</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <Users className='w-4 h-4' />
                        <span>{alert.affectedUsers} affected</span>
                      </div>
                      <div className='flex items-center gap-1'>
                        <Clock className='w-4 h-4' />
                        <span>{alert.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button className='p-2 hover:bg-gray-100 rounded-lg transition'>
                  <MoreHorizontal className='w-5 h-5 text-gray-400' />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredAlerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='text-center py-12'
          >
            <Bell className='w-12 h-12 text-gray-400 mx-auto mb-4' />
            <h3 className='text-lg font-medium text-gray-900 mb-2'>No alerts found</h3>
            <p className='text-gray-600'>Try adjusting your filters or search terms</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AlertsPage;
