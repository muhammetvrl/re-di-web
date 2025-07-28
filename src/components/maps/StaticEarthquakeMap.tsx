import { useState } from 'react';
import { MapPin, Plus, Minus, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Sample company data for the Levent pin (matching Building interface from RiskMap)
const leventCompany = {
  id: 21,
  name: 'Skyline Offices',
  coordinates: { lat: 41.0192, lng: 29.0578 },
  age: 3,
  buildingType: 'Prefabricated',
  reinforcement: 'Reinforced',
  riskScore: 20,
  riskLevel: 'Green' as const,
  groundType: 'Rock',
  faultDistance: 20.5,
  floodRisk: 'Low',
  fireRisk: 'Low',
  meteorologicalRisk: 'Low',
  category: 'company' as const,
  recommendedAction: 'Standard monitoring',
  image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
};

/**
 * StaticEarthquakeMap
 *
 * Displays a static raster image of Istanbul social vulnerability map with:
 *  - a pin marking the Levent district
 *  - zoom-in / zoom-out controls (scale transformation)
 *  - a white overlay to hide the İBB logo in the bottom-right corner
 *  - clickable pin that shows company info popup
 *
 * The image file should be placed in `public/depremriskharitasi.jpg`.
 */
const StaticEarthquakeMap: React.FC = () => {
  const { t } = useTranslation();
  const [scale, setScale] = useState(1);
  const [showInfo, setShowInfo] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const MIN = 1;
  const MAX = 3;

  const zoomIn = () => setScale((s) => Math.min(MAX, Number((s + 0.25).toFixed(2))));
  const zoomOut = () => {
    const newScale = Math.max(MIN, Number((scale - 0.25).toFixed(2)));
    setScale(newScale);
    // Reset pan when fully zoomed out
    if (newScale === MIN) {
      setPan({ x: 0, y: 0 });
    }
  };

  // Mouse handlers for panning
  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Risk level color mapping (same as RiskMap)
  const riskColorMap = {
    Red: '#ff3f34',
    Orange: '#ffa801',
    Yellow: '#ffd32a',
    Green: '#0be881',
  };

  const getRiskLevelText = (level: string) => {
    const map = {
      Red: t('earthquakeMap.riskLevel.high'),
      Orange: t('earthquakeMap.riskLevel.moderate'),
      Yellow: t('earthquakeMap.riskLevel.low'),
      Green: t('earthquakeMap.riskLevel.veryLow'),
    };
    return map[level as keyof typeof map] || level;
  };

  const getCategoryText = (category: string) => {
    const catMap = {
      company: t('earthquakeMap.category.company'),
      supplier: t('earthquakeMap.category.supplier'),
      employee: t('earthquakeMap.category.employee'),
    };
    return catMap[category as keyof typeof catMap] || category;
  };

  return (
    <div
      className='relative w-full overflow-hidden rounded-md select-none'
      style={{
        cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {/* Map container that scales */}
      <div
        className='relative w-full transition-transform duration-200 ease-out origin-center'
        style={{
          transform: `scale(${scale}) translate(${pan.x / scale}px, ${pan.y / scale}px)`,
          transition: isDragging ? 'none' : 'transform 0.2s ease-out',
        }}
      >
        <img
          src='/depremriskharitasi.jpg'
          alt={t('earthquakeMap.alt')}
          className='w-full h-[70vh] 2xl:h-[500px] block'
          draggable={false}
        />

        {/* Clickable Pin for Levent */}
        <button
          type='button'
          onClick={() => setShowInfo(true)}
          className='absolute -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform'
          style={{ top: '56%', left: '52%' }}
          aria-label={t('earthquakeMap.viewCompanyInfo')}
        >
          <MapPin className='w-6 h-6 text-primary-red' />
        </button>

        {/* Info Popup (same design as RiskMap InfoWindow) */}
        {showInfo && (
          <div
            className='absolute bg-white rounded-lg shadow-lg border p-4 z-10'
            style={{ top: '45%', left: '58%', width: '280px' }}
          >
            <button
              type='button'
              onClick={() => setShowInfo(false)}
              className='absolute top-2 right-2 text-gray-400 hover:text-gray-600'
              aria-label={t('earthquakeMap.close')}
            >
              <X size={16} />
            </button>

            <div className='text-sm space-y-1'>
              {/* Name */}
              <h4 className='font-semibold mb-1 text-lg'>{leventCompany.name}</h4>

              {/* Type & Age */}
              <p>
                <span className='font-medium'>{t('earthquakeMap.type')}:&nbsp;</span>
                {leventCompany.buildingType}
              </p>

              <p>
                <span className='font-medium'>{t('earthquakeMap.age')}:&nbsp;</span>
                {leventCompany.age} {t('earthquakeMap.years')}
              </p>

              {/* Risk Level */}
              <p>
                <span className='font-medium'>{t('earthquakeMap.riskLevel.label')}:&nbsp;</span>
                <span
                  className='font-semibold'
                  style={{ color: riskColorMap[leventCompany.riskLevel] }}
                >
                  {getRiskLevelText(leventCompany.riskLevel)}
                </span>
              </p>

              <p className='text-xs text-gray-600 leading-snug'>
                {leventCompany.groundType} {t('earthquakeMap.ground')},{' '}
                {leventCompany.faultDistance} {t('earthquakeMap.kmToFault')} &bull;{' '}
                {t('earthquakeMap.flood')}: {leventCompany.floodRisk} &bull;{' '}
                {t('earthquakeMap.fire')}: {leventCompany.fireRisk} &bull;{' '}
                {t('earthquakeMap.meteorological')}: {leventCompany.meteorologicalRisk}
              </p>

              {/* Category */}
              <p>
                <span className='font-medium'>{t('earthquakeMap.category.label')}:&nbsp;</span>
                {getCategoryText(leventCompany.category)}
              </p>

              {/* Recommendation */}
              <p>
                <span className='font-medium'>{t('earthquakeMap.recommendation')}:&nbsp;</span>
                {leventCompany.recommendedAction}
              </p>

              {/* External Link */}
              <p>
                <div className='flex items-center gap-1'>
                  <MapPin className='w-4 h-4 text-primary-blue' />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${leventCompany.coordinates.lat},${leventCompany.coordinates.lng}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-primary-blue underline'
                  >
                    {t('earthquakeMap.openInGoogleMaps')}
                  </a>
                </div>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Zoom controls */}
      <div className='absolute top-2 right-2 flex flex-col shadow bg-white/80 backdrop-blur-sm rounded-md overflow-hidden'>
        <button
          type='button'
          onClick={zoomIn}
          disabled={scale >= MAX}
          className='p-1.5 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed'
          aria-label={t('earthquakeMap.zoomIn')}
        >
          <Plus size={16} />
        </button>
        <button
          type='button'
          onClick={zoomOut}
          disabled={scale <= MIN}
          className='p-1.5 hover:bg-gray-100 border-t disabled:opacity-40 disabled:cursor-not-allowed'
          aria-label={t('earthquakeMap.zoomOut')}
        >
          <Minus size={16} />
        </button>
      </div>
    </div>
  );
};

export default StaticEarthquakeMap;
