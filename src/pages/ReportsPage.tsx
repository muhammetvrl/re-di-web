import { Chart } from 'primereact/chart';

import StaticEarthquakeMap from '../components/maps/StaticEarthquakeMap';
import { useTranslation } from 'react-i18next';

const ReportsPage = () => {
  const { t } = useTranslation();

  /* ------------------------------- DUMMY DATA ------------------------------ */
  const overallScore = 45; // overall preparedness score

  // Radar scores per capability (0-100)
  const radarScores = {
    earlyWarning: 70,
    drillsTraining: 65,
    disasterLogistics: 35,
    structuralPreparedness: 40,
    nonStructuralPreparedness: 30,
  } as const;

  const radarData = {
    labels: [
      t('reports.radar.earlyWarning'),
      t('reports.radar.drillsTraining'),
      t('reports.radar.disasterLogistics'),
      t('reports.radar.structuralPreparedness'),
      t('reports.radar.nonStructuralPreparedness'),
    ],
    datasets: [
      {
        label: t('reports.radar.preparednessScore'),
        data: Object.values(radarScores),
        backgroundColor: 'rgba(255,224,193,0.35)',
        borderColor: '#ff8f0e',
        pointBackgroundColor: '#ff8f0e',
      },
    ],
  };

  const radarOptions = {
    plugins: { legend: { display: false } },
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { stepSize: 20, callback: (v: number) => `${v}%` },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  // Horizontal bar summarising overall score
  const barData = {
    labels: [''],
    datasets: [
      {
        data: [overallScore],
        backgroundColor: '#ff8f0e',
        borderColor: '#ff8f0e',
      },
    ],
  };
  const barOptions = {
    indexAxis: 'y',
    plugins: { legend: { display: false } },
    scales: {
      x: {
        min: 0,
        max: 100,
        ticks: { callback: (v: number) => `${v}%` },
      },
      y: {
        ticks: { display: false },
        grid: { display: false },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  /* ------------------------ ACTION PLAN DATA & METRICS --------------------- */
  const actionPlan = [
    {
      title: t('reports.actionPlan.updateStructural'),
      owner: t('reports.actionPlan.facilityEng'),
      due: '2025-07-31',
      status: t('reports.actionPlan.pending'),
    },
    {
      title: t('reports.actionPlan.anchoringEquipment'),
      owner: t('reports.actionPlan.operations'),
      due: '2025-08-15',
      status: t('reports.actionPlan.active'),
    },
    {
      title: t('reports.actionPlan.testEarlyWarning'),
      owner: t('reports.actionPlan.itSecurity'),
      due: '2025-06-30',
      status: t('reports.actionPlan.active'),
    },
    {
      title: t('reports.actionPlan.revisePlans'),
      owner: t('reports.actionPlan.hsse'),
      due: '2025-07-15',
      status: t('reports.actionPlan.pending'),
    },
    {
      title: t('reports.actionPlan.updateInventories'),
      owner: t('reports.actionPlan.logistics'),
      due: '2025-09-01',
      status: t('reports.actionPlan.pending'),
    },
    {
      title: t('reports.actionPlan.awarenessWorkshop'),
      owner: t('reports.actionPlan.hr'),
      due: '2025-06-20',
      status: t('reports.actionPlan.pending'),
    },
  ];

  const completed = actionPlan.filter((a) => a.status === t('reports.actionPlan.completed')).length;
  const active = actionPlan.filter((a) => a.status === t('reports.actionPlan.active')).length;
  const pending = actionPlan.filter((a) => a.status === t('reports.actionPlan.pending')).length;

  /* -------------------------------- RENDER -------------------------------- */
  return (
    <div className='w-full max-w-6xl mx-auto bg-gray-50'>
      {/* HEADER */}
      <header className='bg-brand'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
          <div>
            <h1 className='text-2xl font-semibold text-gray-800'>Earthquake GAP Analysis</h1>
            <p className='text-sm text-gray-500'>{t('reports.header.location')}</p>
          </div>
          <div className='flex space-x-4 items-center'>
            {/* Refresh Button */}
            <button
              className='p-2 hover:bg-white/10 rounded-full cursor-pointer'
              aria-label={t('reports.header.refresh')}
            >
              <i className='pi pi-sync'></i>
            </button>
            {/* Export Button (formerly Download)*/}
            <button
              className='p-2 hover:bg-white/10 rounded-full cursor-pointer'
              aria-label={t('reports.header.export')}
            >
              <i className='pi pi-file-export'></i>
            </button>
          </div>
        </div>
      </header>

      <main className='max-w-7xl mx-auto px-6 py-8 pb-32 space-y-8'>
        {/* SUMMARY */}
        <section className='bg-white rounded-lg shadow-sm p-6 border-t border-gray-200'>
          <h2 className='text-xl font-semibold text-gray-800 mb-3'>{t('reports.summary.title')}</h2>
          <p className='text-gray-700'>{t('reports.summary.body')}</p>
        </section>

        {/* EARTHQUAKE MAP INSERT */}
        <section className='bg-white rounded-lg shadow-sm p-6'>
          <h3 className='text-lg font-semibold text-gray-800 mb-4'>{t('reports.map.title')}</h3>
          <StaticEarthquakeMap />
        </section>

        {/* KEY METRICS */}
        <section className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {/* Overall Score */}
          <div className='bg-white rounded-lg p-6 shadow-sm flex flex-col justify-between'>
            <h3 className='text-sm font-medium text-gray-500 mb-2'>
              {t('reports.metrics.overallScore')}
            </h3>
            <div className='flex items-baseline'>
              <span className='text-5xl font-extrabold text-orange-500'>{overallScore}</span>
              <span className='ml-1 text-lg text-gray-500'>/100</span>
            </div>
            <div className='mt-4 h-2 bg-gray-100 rounded-full'>
              <div
                className='h-2 bg-orange-500 rounded-full'
                style={{ width: `${overallScore}%` }}
              ></div>
            </div>
          </div>

          {/* Action Plan Status */}
          <div className='bg-white rounded-lg p-6 shadow-sm flex flex-col'>
            <h3 className='text-sm font-medium text-gray-500 mb-4'>
              {t('reports.metrics.actionPlanStatus')}
            </h3>
            <div className='grid grid-cols-3 text-center gap-4 flex-1'>
              <div>
                <p className='text-gray-500 mb-1'>{t('reports.metrics.completed')}</p>
                <p className='text-3xl font-bold text-green-600'>{completed}</p>
              </div>
              <div>
                <p className='text-gray-500 mb-1'>{t('reports.metrics.active')}</p>
                <p className='text-3xl font-bold text-yellow-500'>{active}</p>
              </div>
              <div>
                <p className='text-gray-500 mb-1'>{t('reports.metrics.pending')}</p>
                <p className='text-3xl font-bold text-gray-500'>{pending}</p>
              </div>
            </div>
          </div>

          {/* Bar Chart */}
          <div className='bg-white rounded-lg p-6 shadow-sm'>
            <h3 className='text-sm font-medium text-gray-500 mb-2'>
              {t('reports.metrics.overallPreparedness')}
            </h3>
            <div className='h-40'>
              <Chart type='bar' data={barData} options={barOptions} className='h-full w-full' />
            </div>
          </div>
        </section>

        {/* RADAR & PURPOSE/METHODOLOGY */}
        <section className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* Radar */}
          <div className='bg-white rounded-lg p-6 shadow-sm flex flex-col'>
            <h3 className='text-lg font-semibold text-center text-gray-800 mb-2'>
              {t('reports.radar.title')}
            </h3>
            <div className='flex-1'>
              <Chart
                type='radar'
                data={radarData}
                options={radarOptions}
                className='w-full h-full'
              />
            </div>
          </div>

          {/* Purpose & Methodology */}
          <div className='space-y-6'>
            <div className='bg-white rounded-lg p-6 shadow-sm'>
              <h4 className='text-md font-semibold text-gray-800 mb-2'>
                {t('reports.purpose.title')}
              </h4>
              <p className='text-gray-700 text-sm'>{t('reports.purpose.body')}</p>
            </div>
            <div className='bg-white rounded-lg p-6 shadow-sm'>
              <h4 className='text-md font-semibold text-gray-800 mb-2'>
                {t('reports.methodology.title')}
              </h4>
              <ul className='text-gray-700 text-sm list-disc list-inside space-y-1'>
                <li>{t('reports.methodology.standards')}</li>
                <li>{t('reports.methodology.inspection')}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ACTION PLAN TABLE */}
        <section className='bg-white rounded-lg shadow-sm p-6'>
          <h2 className='text-xl font-semibold text-gray-800 mb-4'>
            {t('reports.actionPlan.title')}
          </h2>
          <div className='overflow-x-auto'>
            <table className='min-w-full text-sm'>
              <thead>
                <tr className='border-b text-left'>
                  <th className='py-2 pr-4'>{t('reports.actionPlan.actionTitle')}</th>
                  <th className='py-2 pr-4'>{t('reports.actionPlan.responsible')}</th>
                  <th className='py-2 pr-4'>{t('reports.actionPlan.targetDate')}</th>
                  <th className='py-2 pr-4'>{t('reports.actionPlan.status')}</th>
                </tr>
              </thead>
              <tbody>
                {actionPlan.map((item, idx) => (
                  <tr key={idx} className='border-b last:border-0'>
                    <td className='py-2 pr-4'>{item.title}</td>
                    <td className='py-2 pr-4'>{item.owner}</td>
                    <td className='py-2 pr-4'>{item.due}</td>
                    <td className='py-2 pr-4'>
                      <span
                        className={
                          item.status === t('reports.actionPlan.active')
                            ? 'px-2 py-1 bg-yellow-200 text-yellow-800 rounded-full text-xs'
                            : item.status === t('reports.actionPlan.pending')
                              ? 'px-2 py-1 bg-gray-200 text-gray-800 rounded-full text-xs'
                              : 'px-2 py-1 bg-green-200 text-green-800 rounded-full text-xs'
                        }
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* MANAGER NOTE */}
        <div className=''>
          <section className='bg-white rounded-lg p-6 shadow-sm  '>
            <h3 className='text-lg font-semibold text-gray-800 mb-2'>
              {t('reports.managerNote.title')}
            </h3>
            <blockquote className='italic text-gray-700'>
              {t('reports.managerNote.body')}
              <footer className='mt-2 text-sm'>{t('reports.managerNote.footer')}</footer>
            </blockquote>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ReportsPage;
