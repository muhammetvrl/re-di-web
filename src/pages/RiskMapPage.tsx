import RiskMap from '../components/maps/RiskMap';
import { useTranslation } from 'react-i18next';

const RiskMapPage = () => {
  const { t } = useTranslation();
  return (
    <main className='min-h-screen flex items-center justify-center px-6 pt-4 pb-16'>
      <div className='w-full max-w-6xl'>
        <div className='bg-white rounded-lg p-6 shadow-sm'>
          <h3 className='text-lg font-semibold text-gray-800 mb-4'>{t('riskMap.pageTitle')}</h3>
          <div className='h-80 md:h-96 lg:h-[440px] 2xl:h-[500px] w-full rounded-lg overflow-hidden border border-gray-200'>
            <RiskMap />
          </div>
        </div>
      </div>
    </main>
  );
};

export default RiskMapPage;
