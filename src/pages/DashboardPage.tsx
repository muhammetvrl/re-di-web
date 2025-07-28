import { useState, useEffect } from 'react';
import { Badge } from 'primereact/badge';
import { Chart } from 'primereact/chart';

interface RiskData {
  department: string;
  infrastructure: number;
  fireSafety: number;
  esg: number;
  security: number;
  operations: number;
}

const categories = ['infrastructure', 'fireSafety', 'esg', 'security', 'operations'] as const;

const DashboardPage = () => {
  // Placeholder data for key metrics
  const riskScore = 72;
  const riskScoreChange = '+3%';
  const activeAlerts = 3;
  const alertChange = '+2';
  const alerts = [
    { type: 'Flood', color: 'bg-yellow-200 text-yellow-800' },
    { type: 'Fire', color: 'bg-red-200 text-red-800' },
    { type: 'Storm', color: 'bg-blue-200 text-blue-800' },
  ];
  const readinessScore = '89%';
  const readinessChange = '+5%';

  // State for time range selection and chart data
  const [selectedTimeRange, setSelectedTimeRange] = useState('Daily');
  const [chartData, setChartData] = useState({});
  const [chartOptions, setChartOptions] = useState({});

  // State for department risk chart data and options
  const [departmentRiskData, setDepartmentRiskData] = useState({});
  const [departmentRiskOptions, setDepartmentRiskOptions] = useState({});

  useEffect(() => {
    const documentStyle = getComputedStyle(document.documentElement);
    // const textColor = documentStyle.getPropertyValue('--text-color') || '#495057';
    const textColorSecondary =
      documentStyle.getPropertyValue('--text-color-secondary') || '#6c757d';
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#dee2e6';

    // Data based on selected time range (placeholder data)
    let labels;
    let dataPoints;

    switch (selectedTimeRange) {
      case 'Daily':
        labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        dataPoints = [20, 32, 41, 34, 50, 60, 55];
        break;
      case 'Weekly':
        labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        dataPoints = [150, 180, 160, 200];
        break;
      case 'Monthly':
        labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        dataPoints = [500, 550, 530, 600, 620, 580];
        break;
      default:
        labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        dataPoints = [20, 32, 41, 34, 50, 60, 55];
    }

    setChartData({
      labels: labels,
      datasets: [
        {
          label: 'Risk Score',
          data: dataPoints,
          fill: true, // For area chart
          borderColor: '#3B82F6', // Blue color
          tension: 0.4, // For smooth line
          backgroundColor: 'rgba(59, 130, 246, 0.2)', // Light blue for area fill
        },
      ],
    });

    setChartOptions({
      maintainAspectRatio: false,
      aspectRatio: 0.6,
      plugins: {
        legend: {
          display: false, // Hide legend
        },
      },
      scales: {
        x: {
          ticks: {
            color: textColorSecondary,
          },
          grid: {
            color: surfaceBorder,
          },
        },
        y: {
          ticks: {
            color: textColorSecondary,
          },
          grid: {
            color: surfaceBorder,
          },
        },
      },
    });
  }, [selectedTimeRange]); // Re-run effect when time range changes

  useEffect(() => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColorSecondary =
      documentStyle.getPropertyValue('--text-color-secondary') || '#6c757d';
    const surfaceBorder = documentStyle.getPropertyValue('--surface-border') || '#dee2e6';

    // Dummy data for department risk levels
    const data = {
      labels: ['IT', 'Operations', 'Finance', 'HR', 'Sales'],
      datasets: [
        {
          label: 'Risk Level',
          data: [80, 60, 40, 35, 20], // Dummy data based on screenshot
          backgroundColor: ['#EF4444', '#F97316', '#F59E0B', '#F59E0B', '#22C55E'], // Colors based on screenshot
          borderColor: ['#EF4444', '#F97316', '#F59E0B', '#F59E0B', '#22C55E'],
          borderWidth: 1,
        },
      ],
    };

    const options = {
      indexAxis: 'y', // Make it a horizontal bar chart
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: {
        legend: {
          display: false, // Hide legend
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          max: 100, // Assuming risk is out of 100
          ticks: {
            color: textColorSecondary,
            callback: function (value: number) {
              return value + '%'; // Add % to x-axis labels
            },
          },
          grid: {
            color: surfaceBorder,
          },
        },
        y: {
          ticks: {
            color: textColorSecondary,
          },
          grid: {
            color: surfaceBorder,
          },
        },
      },
    };

    setDepartmentRiskData(data);
    setDepartmentRiskOptions(options);
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div className='min-h-screen bg-gray-50 '>
      {/* Header */}
      <header className='bg-brand text-white'>
        <div className='max-w-7xl mx-auto px-16 py-4 flex justify-between items-center'>
          <div>
            <h1 className='text-2xl font-bold'>Disaster Risk Dashboard</h1>
            <p className='text-blue-200 text-sm'>Last updated: April 17, 2025</p>
          </div>
          <div className='flex space-x-4 items-center'>
            {/* Refresh Button */}
            <button className='p-2 hover:bg-white/10 rounded-full cursor-pointer'>
              <i className='pi pi-sync'></i>
            </button>
            {/* Export Button (formerly Download)*/}
            <button className='p-2 hover:bg-white/10 rounded-full cursor-pointer'>
              <i className='pi pi-file-export'></i>
            </button>
            {/* Notification Button with Badge */}
            <button className='p-2 hover:bg-white/10 rounded-full cursor-pointer'>
              <i className='pi pi-bell p-overlay-badge'>
                <Badge
                  value='2'
                  severity='danger'
                  className='scale-[0.6] translate-x-2 -translate-y-2'
                ></Badge>
              </i>
            </button>
          </div>
        </div>
      </header>

      <main className='max-w-7xl mx-auto px-16 py-8'>
        {/* Key Metrics */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-6'>
          {/* Risk Score */}
          <div className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'>
            <div className='flex justify-between items-start mb-4'>
              <h2 className='text-gray-600 font-medium'>Risk Score</h2>
              <span className='text-xs text-gray-500'>Today</span>
            </div>
            <div className='flex items-baseline'>
              <span className='text-4xl font-bold text-primary-800'>{riskScore}</span>
              <span className='ml-2 text-sm text-green-500 flex items-center'>
                <i className='pi pi-arrow-up mr-1'></i>
                {riskScoreChange}
              </span>
            </div>
            <div className='mt-4 bg-gray-100 rounded-full h-2'>
              <div
                className='bg-primary-800 h-2 rounded-full'
                style={{ width: `${riskScore}%` }}
              ></div>
            </div>
          </div>

          {/* Active Alerts */}
          <div className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'>
            <div className='flex justify-between items-start mb-4'>
              <h2 className='text-gray-600 font-medium'>Active Alerts</h2>
              <span className='text-xs text-gray-500'>Last 24h</span>
            </div>
            <div className='flex items-baseline'>
              <span className='text-4xl font-bold text-yellow-500'>{activeAlerts}</span>
              <span className='ml-2 text-sm text-red-500 flex items-center'>
                <i className='pi pi-arrow-up mr-1'></i>
                {alertChange}
              </span>
            </div>
            <div className='mt-4 flex space-x-2'>
              {alerts.map((alert, index) => (
                <span key={index} className={`px-3 py-1 rounded-full text-sm ${alert.color}`}>
                  {alert.type}
                </span>
              ))}
            </div>
          </div>

          {/* Response Readiness */}
          <div className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'>
            <div className='flex justify-between items-start mb-4'>
              <h2 className='text-gray-600 font-medium'>Response Readiness</h2>
              <span className='text-xs text-gray-500'>Current</span>
            </div>
            <div className='flex items-baseline'>
              <span className='text-4xl font-bold text-green-600'>{readinessScore}</span>
              <span className='ml-2 text-sm text-green-500 flex items-center'>
                <i className='pi pi-arrow-up mr-1'></i>
                {readinessChange}
              </span>
            </div>
            <div className='mt-4 bg-gray-100 rounded-full h-2'>
              <div
                className='bg-green-600 h-2 rounded-full'
                style={{ width: readinessScore }}
              ></div>
            </div>
          </div>
        </div>

        <div className='mb-6'>
          {/* Risk Trend Analysis and Department Risk Levels */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Risk Trend Analysis */}
            <div className='bg-white rounded-lg p-6 shadow-sm border-t border-gray-200'>
              <div className='flex justify-between items-center mb-6'>
                <h2 className='text-xl font-semibold text-gray-800'>Risk Trend Analysis</h2>
                <div className='flex bg-gray-100 rounded-full p-1'>
                  {['Daily', 'Weekly', 'Monthly'].map((range) => (
                    <button
                      key={range}
                      onClick={() => setSelectedTimeRange(range)}
                      className={`px-4 py-1 rounded-full text-sm ${
                        selectedTimeRange === range
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>
              {/* Chart area */}
              <div className='h-80 w-full'>
                <Chart
                  className='h-full w-full'
                  type='line'
                  data={chartData}
                  options={chartOptions}
                />
              </div>
            </div>

            {/* Department Risk Levels */}
            <div className='bg-white rounded-lg p-6 shadow-sm'>
              <h2 className='text-gray-600 font-medium mb-4'>Department Risk Levels</h2>
              {/* Department Risk Chart */}
              <div className='h-64 w-full'>
                <Chart
                  className='h-full w-full'
                  type='bar'
                  data={departmentRiskData}
                  options={departmentRiskOptions}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Risk Heatmap */}
        <div className='bg-white  rounded-lg p-6 shadow-sm mb-6'>
          <h2 className='text-gray-600 font-medium mb-4'>Risk Heatmap</h2>

          {/* Risk Heatmap Table */}
          <div className='overflow-x-auto'>
            <table className='min-w-full bg-white border-collapse'>
              <thead>
                <tr>
                  <th className='px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200'></th>
                  <th className='px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200'>
                    Infrastructure
                  </th>
                  <th className='px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200'>
                    Fire Safety
                  </th>
                  <th className='px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200'>
                    ESG
                  </th>
                  <th className='px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200'>
                    Security
                  </th>
                  <th className='px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200'>
                    Operations
                  </th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    {
                      department: 'IT Department',
                      infrastructure: 98,
                      fireSafety: 30,
                      esg: 96,
                      security: 14,
                      operations: 35,
                    },
                    {
                      department: 'HR',
                      infrastructure: 74,
                      fireSafety: 5,
                      esg: 100,
                      security: 30,
                      operations: 61,
                    },
                    {
                      department: 'Operations',
                      infrastructure: 70,
                      fireSafety: 10,
                      esg: 20,
                      security: 73,
                      operations: 40,
                    },
                    {
                      department: 'Facilities',
                      infrastructure: 94,
                      fireSafety: 79,
                      esg: 73,
                      security: 70,
                      operations: 22,
                    },
                    {
                      department: 'Security',
                      infrastructure: 91,
                      fireSafety: 46,
                      esg: 20,
                      security: 17,
                      operations: 79,
                    },
                  ] as RiskData[]
                ).map((rowData, rowIndex) => (
                  <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td className='px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 border-b border-gray-200'>
                      {rowData.department}
                    </td>
                    {categories.map((category: (typeof categories)[number], colIndex) => {
                      const value = rowData[category];
                      let bgColorClass = '';
                      let textColorClass = 'text-gray-800';

                      if (value >= 70) {
                        bgColorClass = 'bg-red-200';
                        textColorClass = 'text-red-800';
                      } else if (value >= 40) {
                        bgColorClass = 'bg-yellow-200';
                        textColorClass = 'text-yellow-800';
                      } else {
                        bgColorClass = 'bg-green-200';
                        textColorClass = 'text-green-800';
                      }

                      return (
                        <td
                          key={colIndex}
                          className={`px-4 py-3 whitespace-nowrap text-sm text-center border-b border-gray-200 ${bgColorClass} ${textColorClass}`}
                        >
                          {value}%
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rest of the dashboard content will go here */}
      </main>
    </div>
  );
};

export default DashboardPage;
