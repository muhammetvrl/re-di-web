import { useRef, useState, useEffect, useMemo } from 'react';
import { Badge } from 'primereact/badge';
import { Menu } from 'primereact/menu';
import type { Menu as MenuPrimeReact } from 'primereact/menu';
import type { MenuItem, MenuItemOptions } from 'primereact/menuitem';
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from 'primereact/calendar';
import * as echarts from 'echarts';
import ReactEcharts from 'echarts-for-react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCommentDots, faPhone, faEnvelope, faMobileAlt } from '@fortawesome/free-solid-svg-icons';

interface Alert {
  id: number;
  title: string;
  scenario: string;
  timestamp: string;
  status: string;
  channels: string[];
  readRate: number;
  region?: string; // Region is optional as not all alerts might have it initially
}

const CrisisAlertPage = () => {
  const menuRef = useRef<MenuPrimeReact>(null); // Create a ref for the Menu component with type

  // State to track if the Echarts map is registered
  const [isMapRegistered, setIsMapRegistered] = useState(false);

  const profileMenuItems = [
    // TODO: Later add url to items for navigate
    { label: 'My Profile', icon: 'pi pi-user' },
    { label: 'Account Settings', icon: 'pi pi-cog' },
    { label: 'Notification Preferences', icon: 'pi pi-bell' },
    { label: 'Change Password', icon: 'pi pi-key' },
    { separator: true },
    {
      label: 'Logout',
      icon: 'pi pi-sign-out',
      template: (item: MenuItem, options: MenuItemOptions) => (
        <a
          className='flex items-center px-6 py-3 text-red-500 hover:bg-red-50 cursor-pointer'
          onClick={options.onClick}
        >
          <i className={`${item.icon} mr-2`}></i>
          <span>{item.label}</span>
        </a>
      ),
    },
  ];

  // State for filter values
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [selectedDateRange, setSelectedDateRange] = useState<Date[] | null>(null);

  const getIconByChannel = (channel: string) => {
    switch (channel) {
      case 'sms':
        return { icon: faCommentDots, className: 'text-blue-500' };
      case 'email':
        return { icon: faEnvelope, className: 'text-green-500' };
      case 'push':
        return { icon: faMobileAlt, className: 'text-purple-500' };
      default:
        return { icon: faPhone, className: 'text-red-500' };
    }
  };

  // Dummy data for filter options
  const regions = [
    { label: 'All Regions', value: null },
    { label: 'North', value: 'north' },
    { label: 'South', value: 'south' },
    { label: 'East', value: 'east' },
    { label: 'West', value: 'west' },
  ];

  const statuses = [
    { label: 'All Statuses', value: null },
    { label: 'Sent', value: 'sent' },
    { label: 'Delivered', value: 'delivered' },
    { label: 'Read', value: 'read' },
    { label: 'Failed', value: 'failed' },
  ];

  const scenarios = [
    { label: 'All Scenarios', value: null },
    { label: 'Earthquake', value: 'earthquake' },
    { label: 'Fire', value: 'fire' },
    { label: 'Storm', value: 'storm' },
    { label: 'Cybersecurity', value: 'cybersecurity' },
    { label: 'Medical Emergency', value: 'medicalemergency' },
  ];

  // Placeholder function for Create New Alert button
  const createNewAlert = () => {
    console.log('Create New Alert clicked');
    // Add navigation or modal logic here later
  };

  // Dummy data for alerts
  const alerts = [
    {
      id: 1,
      title: 'Earthquake Warning',
      scenario: 'Earthquake',
      timestamp: '2025-04-22 08:32:15',
      status: 'Delivered',
      channels: ['sms', 'email', 'voice'],
      readRate: 87,
      region: 'West Region',
    },
    {
      id: 2,
      title: 'System Security Breach',
      scenario: 'Cybersecurity',
      timestamp: '2025-04-21 14:15:22',
      status: 'Sent',
      channels: ['email', 'push'],
      readRate: 63,
      region: 'Central Region',
    },
    {
      id: 3,
      title: 'Hurricane Evacuation',
      scenario: 'Severe Weather',
      timestamp: '2025-04-20 17:45:03',
      status: 'Read',
      channels: ['sms', 'voice'],
      readRate: 92,
      region: 'East Region',
    },
    {
      id: 4,
      title: 'Office Fire Alert',
      scenario: 'Fire',
      timestamp: '2025-04-19 11:22:37',
      status: 'Failed',
      channels: ['sms', 'push'],
      readRate: 45,
      region: 'South Region',
    },
    {
      id: 5,
      title: 'Medical Emergency Response',
      scenario: 'Medical Emergency',
      timestamp: '2025-04-18 09:05:41',
      status: 'Delivered',
      channels: ['email', 'voice'],
      readRate: 78,
      region: 'North Region',
    },
    {
      id: 6,
      title: 'Aftershock Warning',
      scenario: 'Earthquake',
      timestamp: '2025-04-17 16:30:12',
      status: 'Read',
      channels: ['email', 'push'],
      readRate: 89,
      region: 'West Region',
    },
  ];

  // Calculate average read rate per region
  const calculateRegionReadRates = (alerts: Alert[]) => {
    const regionData: { [key: string]: { totalReadRate: number; count: number } } = {};

    alerts.forEach((alert) => {
      if (alert.region) {
        if (!regionData[alert.region]) {
          regionData[alert.region] = { totalReadRate: 0, count: 0 };
        }
        regionData[alert.region].totalReadRate += alert.readRate;
        regionData[alert.region].count++;
      }
    });

    const mapData = Object.keys(regionData).map((region) => ({
      name: region,
      value:
        regionData[region].count > 0
          ? Math.round(regionData[region].totalReadRate / regionData[region].count)
          : 0,
    }));

    return mapData;
  };

  const mapSeriesData = calculateRegionReadRates(alerts);

  // Echarts option for the map
  const mapOption = {
    animation: false,
    title: {
      text: 'Alert Distribution Map',
      left: 'center',
      textStyle: {
        fontSize: 16,
      },
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}<br/>{c}%',
    },
    geo: {
      map: 'USA',
      roam: true,
      label: {
        show: false,
      },
    },
    visualMap: {
      min: 0,
      max: 100,
      left: 'left',
      top: 'bottom',
      text: ['High', 'Low'],
      calculable: true,
      inRange: {
        color: ['#a5d6a7', '#ffab91', '#ef5350'], // Example color range (green to red)
      },
    },
    series: [
      {
        name: 'Alert Read Rate',
        type: 'map',
        map: 'USA', // Will register map data below
        roam: true,
        emphasis: {
          label: {
            show: true,
          },
          itemStyle: {
            areaColor: '#ffeb3b', // Highlight color on hover
          },
        },
        data: mapSeriesData,
      },
    ],
  };

  // Simplified map data for Echarts (using placeholder polygons)
  const usaMapGeoJSON = useMemo(
    () => ({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          id: 'West Region', // Use the region name as ID
          properties: { name: 'West Region' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [0, 0],
                [0, 10],
                [10, 10],
                [10, 0],
                [0, 0],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          id: 'East Region', // Use the region name as ID
          properties: { name: 'East Region' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [20, 0],
                [20, 10],
                [30, 10],
                [30, 0],
                [20, 0],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          id: 'Central Region', // Use the region name as ID
          properties: { name: 'Central Region' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [10, 0],
                [10, 10],
                [20, 10],
                [20, 0],
                [10, 0],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          id: 'North Region', // Use the region name as ID
          properties: { name: 'North Region' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [10, 10],
                [10, 20],
                [20, 20],
                [20, 10],
                [10, 10],
              ],
            ],
          },
        },
        {
          type: 'Feature',
          id: 'South Region', // Use the region name as ID
          properties: { name: 'South Region' },
          geometry: {
            type: 'Polygon',
            coordinates: [
              [
                [10, -10],
                [10, 0],
                [20, 0],
                [20, -10],
                [10, -10],
              ],
            ],
          },
        },
      ],
    }),
    [],
  );

  // Register the map data
  useEffect(() => {
    // @ts-expect-error: Echarts type definition might not be perfectly aligned with the GeoJSON object structure
    echarts.registerMap('USA', usaMapGeoJSON);
    setIsMapRegistered(true);
  }, [usaMapGeoJSON]); // Register map once on mount

  return (
    <div className='min-h-screen bg-gray-100'>
      {/* Header */}
      <header className='bg-white shadow'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center'>
          <div className='flex items-center'>
            <i className='pi pi-bell text-red-500 text-2xl mr-3'></i>
            <h1 className='text-xl font-bold text-gray-900'>Real-Time Alerts & Messaging</h1>
          </div>
          <div className='flex items-center space-x-4'>
            <button
              className='bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg shadow-md flex items-center !rounded-button whitespace-nowrap cursor-pointer'
              onClick={createNewAlert}
            >
              <i className='pi pi-plus-circle mr-2'></i>
              Create New Alert
            </button>

            {/* Notification Badge and Profile Dropdown */}
            <div className='relative flex items-center'>
              {/* Notification Icon with Badge */}
              <div className='relative mr-4'>
                <i className='pi pi-bell text-gray-600 text-xl'></i>
                <Badge
                  value='3'
                  severity='danger'
                  className='absolute top-[-0.5rem] right-[-0.5rem]'
                ></Badge>
              </div>

              {/* Profile Dropdown Button */}
              <button
                id='profile-button'
                onClick={(event) => menuRef.current?.toggle(event)} // Call toggle on the menu ref
                className='bg-gray-100 p-2 rounded-md hover:bg-gray-200  whitespace-nowrap cursor-pointer'
              >
                <i className='pi pi-user text-gray-600'></i>
              </button>

              {/* Profile Dropdown Content (using PrimeReact Menu)*/}
              <Menu
                ref={menuRef} // Assign the ref to the Menu component
                model={profileMenuItems}
                popup // Keep the popup prop
              />
            </div>
          </div>
        </div>
      </header>

      {/* Page Content goes here */}
      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {/* Dashboard Stats */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          <div className='bg-white rounded-lg shadow p-6 border-t border-gray-200'>
            <div className='flex items-center'>
              <div className='p-3 rounded-full bg-blue-100 mr-4'>
                <i className='pi pi-send text-blue-500 text-xl'></i>
              </div>
              <div>
                <p className='text-sm text-gray-500 font-medium'>Total Sent</p>
                <h3 className='text-2xl font-bold text-gray-900'>156</h3>
              </div>
            </div>
            <div className='mt-4'>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>Last 7 days</span>
                <span className='text-sm text-green-500 flex items-center'>
                  <i className='pi pi-arrow-up mr-1'></i> 12%
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2 mt-2'>
                <div className='bg-blue-500 h-2 rounded-full' style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
          <div className='bg-white rounded-lg shadow p-6 border-t border-gray-200'>
            <div className='flex items-center'>
              <div className='p-3 rounded-full bg-green-100 mr-4'>
                <i className='pi pi-check-circle text-green-500 text-xl'></i>
              </div>
              <div>
                <p className='text-sm text-gray-500 font-medium'>Delivered</p>
                <h3 className='text-2xl font-bold text-gray-900'>142</h3>
              </div>
            </div>
            <div className='mt-4'>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>Delivery Rate</span>
                <span className='text-sm text-green-500 flex items-center'>
                  <i className='pi pi-arrow-up mr-1'></i> 91%
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2 mt-2'>
                <div className='bg-green-500 h-2 rounded-full' style={{ width: '91%' }}></div>
              </div>
            </div>
          </div>
          <div className='bg-white rounded-lg shadow p-6 border-t border-gray-200'>
            <div className='flex items-center'>
              <div className='p-3 rounded-full bg-purple-100 mr-4'>
                <i className='pi pi-eye text-purple-500 text-xl'></i>
              </div>
              <div>
                <p className='text-sm text-gray-500 font-medium'>Read</p>
                <h3 className='text-2xl font-bold text-gray-900'>127</h3>
              </div>
            </div>
            <div className='mt-4'>
              <div className='flex justify-between items-center'>
                <span className='text-sm text-gray-500'>Read Rate</span>
                <span className='text-sm text-green-500 flex items-center'>
                  <i className='pi pi-arrow-up mr-1'></i> 89%
                </span>
              </div>
              <div className='w-full bg-gray-200 rounded-full h-2 mt-2'>
                <div className='bg-purple-500 h-2 rounded-full' style={{ width: '89%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Recent Alerts */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {/* Filters */}
          <div className='md:col-span-1 md:row-span-2 bg-white rounded-lg shadow p-6 border-t border-gray-200'>
            <h2 className='text-xl font-semibold text-gray-800 mb-4'>Filters</h2>
            <div className='space-y-4'>
              {/* Region Filter */}
              <div>
                <label
                  htmlFor='region-filter'
                  className='block text-sm font-medium text-gray-700 mb-1'
                >
                  Region
                </label>
                <Dropdown
                  inputId='region-filter'
                  value={selectedRegion}
                  options={regions}
                  onChange={(e) => setSelectedRegion(e.value)}
                  placeholder='Select a Region'
                  className='w-full border border-gray-200'
                />
              </div>

              {/* Status Filter */}
              <div>
                <label
                  htmlFor='status-filter'
                  className='block text-sm font-medium text-gray-700 mb-1'
                >
                  Status
                </label>
                <Dropdown
                  inputId='status-filter'
                  value={selectedStatus}
                  options={statuses}
                  onChange={(e) => setSelectedStatus(e.value)}
                  placeholder='Select a Status'
                  className='w-full border border-gray-200'
                />
              </div>

              {/* Scenario Filter */}
              <div>
                <label
                  htmlFor='scenario-filter'
                  className='block text-sm font-medium text-gray-700 mb-1'
                >
                  Scenario
                </label>
                <Dropdown
                  inputId='scenario-filter'
                  value={selectedScenario}
                  options={scenarios}
                  onChange={(e) => setSelectedScenario(e.value)}
                  placeholder='Select a Scenario'
                  className='w-full border border-gray-200'
                />
              </div>

              {/* Date Range Filter */}
              <div>
                <label
                  htmlFor='date-range-filter'
                  className='block text-sm font-medium text-gray-700 mb-1'
                >
                  Date Range
                </label>
                {/* TODO: Need to add outline for input focus */}
                <Calendar
                  inputId='date-range-filter'
                  value={selectedDateRange}
                  onChange={(e) => setSelectedDateRange(e.value as Date[])}
                  selectionMode='range'
                  readOnlyInput
                  placeholder='Select a Date Range'
                  className='w-full  pl-2 py-2 rounded-md border border-gray-200'
                />
              </div>

              {/* Filter Buttons */}
              <div className='flex space-x-4 pt-4'>
                <button className='flex-1 px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 transition'>
                  Apply Filters
                </button>
                <button className='flex-1 px-4 py-2 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition'>
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Recent Alerts (Placeholder) */}
          <div className='md:col-span-2 bg-gray-50 rounded-lg shadow'>
            <h2 className='text-xl font-semibold text-gray-800  pl-3 py-3 border-b border-gray-200'>
              Recent Alerts
            </h2>
            {/* Recent Alerts Table */}
            <div className='overflow-x-auto'>
              <table className='min-w-full divide-y divide-gray-200'>
                <thead className=''>
                  <tr>
                    <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                      Alert Title
                    </th>
                    <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                      Scenario
                    </th>
                    <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                      Timestamp
                    </th>
                    <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                      Status
                    </th>
                    <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                      Channels
                    </th>
                    <th
                      scope='col'
                      className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                    >
                      Read Rate
                    </th>
                    <th
                      scope='col'
                      className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className='bg-white divide-y divide-gray-200 '>
                  {/* Dummy Data Rows */}
                  {[
                    {
                      id: 1,
                      title: 'Earthquake Warning',
                      scenario: 'Earthquake',
                      timestamp: '2025-04-22 08:32:15',
                      status: 'Delivered',
                      channels: ['sms', 'email', 'voice'],
                      readRate: 87,
                      region: 'West Region',
                    },
                    {
                      id: 2,
                      title: 'System Security Breach',
                      scenario: 'Cybersecurity',
                      timestamp: '2025-04-21 14:15:22',
                      status: 'Sent',
                      channels: ['email', 'push'],
                      readRate: 63,
                      region: 'Central Region',
                    },
                    {
                      id: 3,
                      title: 'Hurricane Evacuation',
                      scenario: 'Severe Weather',
                      timestamp: '2025-04-20 17:45:03',
                      status: 'Read',
                      channels: ['sms', 'voice'],
                      readRate: 92,
                      region: 'East Region',
                    },
                    {
                      id: 4,
                      title: 'Office Fire Alert',
                      scenario: 'Fire',
                      timestamp: '2025-04-19 11:22:37',
                      status: 'Failed',
                      channels: ['sms', 'push'],
                      readRate: 45,
                      region: 'South Region',
                    },
                    {
                      id: 5,
                      title: 'Medical Emergency Response',
                      scenario: 'Medical Emergency',
                      timestamp: '2025-04-18 09:05:41',
                      status: 'Delivered',
                      channels: ['email', 'voice'],
                      readRate: 78,
                      region: 'North Region',
                    },
                    {
                      id: 6,
                      title: 'Aftershock Warning',
                      scenario: 'Earthquake',
                      timestamp: '2025-04-17 16:30:12',
                      status: 'Read',
                      channels: ['email', 'push'],
                      readRate: 89,
                      region: 'West Region',
                    },
                  ].map((alert) => (
                    <tr key={alert.id} className='hover:bg-gray-50'>
                      <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-900'>
                        {alert.title}
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-500'>
                        {alert.scenario}
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-500'>
                        {alert.timestamp}
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-sm'>
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${alert.status === 'Sent' ? 'bg-blue-100 text-blue-800' : alert.status === 'Delivered' ? 'bg-green-100 text-green-800' : alert.status === 'Read' ? 'bg-purple-100 text-purple-800' : alert.status === 'Failed' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}
                        >
                          {alert.status}
                        </span>
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-500'>
                        {alert.channels.map((channel, idx) => {
                          const { icon, className } = getIconByChannel(channel);
                          return (
                            <FontAwesomeIcon
                              key={idx}
                              icon={icon}
                              className={`${className} mr-2`}
                            />
                          );
                        })}
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-sm'>
                        <div className='flex items-center'>
                          <div className='w-16 bg-gray-200 rounded-full h-2 mr-2'>
                            <div
                              className='bg-blue-500 h-2 rounded-full'
                              style={{ width: `${alert.readRate}%` }}
                            ></div>
                          </div>
                          <span className='text-sm text-gray-500'>{alert.readRate}%</span>
                        </div>
                      </td>
                      <td className='px-4 py-3 whitespace-nowrap text-sm text-gray-500'>
                        <button className='text-blue-500 hover:text-blue-700 mr-3 cursor-pointer'>
                          <i className='pi pi-eye'></i>
                        </button>
                        <button className='text-gray-500 hover:text-gray-700 cursor-pointer'>
                          <i className='pi pi-ellipsis-v'></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className='px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between text-sm text-gray-600'>
              <span>Showing 6 of 8 alerts</span>
              <div className='flex space-x-2'>
                <button className='px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-100 transition'>
                  Previous
                </button>
                <button className='px-3 py-1 rounded-md border border-gray-300 hover:bg-gray-100 transition'>
                  Next
                </button>
              </div>
            </div>
          </div>
          {/* Geographic Distribution */}
          <div className='md:col-span-2 md:col-start-2 mt-6 bg-white rounded-lg shadow p-6 border-t border-gray-200'>
            <h2 className='text-xl font-semibold text-gray-800 mb-4'>Geographic Distribution</h2>
            {/* Echarts Map Component */}
            {isMapRegistered ? (
              <ReactEcharts
                echarts={echarts}
                option={mapOption}
                style={{ height: '400px', width: '100%' }}
              />
            ) : (
              <div className='h-80 w-full flex items-center justify-center text-gray-500'>
                Loading Map...
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CrisisAlertPage;
