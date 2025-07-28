import { useMemo, useState, useEffect } from 'react';
import { GoogleMap, Marker, InfoWindow, Circle, useJsApiLoader } from '@react-google-maps/api';
// Import mock data
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - json import handled by Vite
import buildingsData from '../../data/mockBuildings.json';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Building {
  id: number;
  name: string;
  coordinates: { lat: number; lng: number };
  age: number;
  buildingType: string;
  reinforcement: string;
  riskScore: number;
  riskLevel: 'Red' | 'Orange' | 'Yellow' | 'Green';
  groundType: string;
  faultDistance: number;
  floodRisk: string;
  fireRisk: string;
  meteorologicalRisk: string;
  category: 'company' | 'supplier' | 'employee';
  recommendedAction: string;
  image: string;
}

// Map risk levels to Google marker icon colours
const riskColorMap: Record<Building['riskLevel'], string> = {
  Red: '#ff3f34', // Red tone
  Orange: '#ffa801', // Orange tone
  Yellow: '#ffd32a', // Yellow tone
  Green: '#0be881', // Green tone
};

// Center map roughly around Istanbul region (can be computed dynamically)
const DEFAULT_CENTER = { lat: 41.015, lng: 28.98 };

// Category type helper
type Category = Building['category'];

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
};

// Helper to recalculate risk level under earthquake scenario
const levelOrder: Building['riskLevel'][] = ['Green', 'Yellow', 'Orange', 'Red'];
const getScenarioRiskLevel = (b: Building): Building['riskLevel'] => {
  // High-impact rule: old, un-reinforced and close to fault line → Red
  if ((b.reinforcement === 'None' || !b.reinforcement) && b.age > 30 && b.faultDistance < 10) {
    return 'Red';
  }
  // Otherwise raise one level where possible
  const idx = levelOrder.indexOf(b.riskLevel);
  return idx < levelOrder.length - 1 ? levelOrder[idx + 1] : b.riskLevel;
};

// Helper to create colored SVG pin marker; optional smooth scale animation
const createSvgMarker = (color: string, shouldAnimate = false, key = ''): google.maps.Icon => {
  const style = shouldAnimate
    ? `<style>@keyframes grow{from{transform:scale(1);}to{transform:scale(1.2);}} .grow{transform-origin:center;animation:grow 0.3s ease-out forwards;}</style>`
    : '';
  const groupClass = shouldAnimate ? 'grow' : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" data-key="${key}">${style}<g class="${groupClass}"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="${color}"/><circle cx="12" cy="9" r="3" fill="#ffffff"/></g></svg>`;
  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new google.maps.Size(32, 32),
  } as google.maps.Icon;
};

const RiskMap: React.FC = () => {
  const { t } = useTranslation();
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '') as string,
  });

  const [panelOpen, setPanelOpen] = useState(true);

  const buildings = buildingsData as unknown as Building[];

  // Selected marker state
  const [selected, setSelected] = useState<Building | null>(null);

  // Category filter state
  const [filters, setFilters] = useState<Record<Category, boolean>>({
    company: true,
    supplier: true,
    employee: true,
  });

  // Scenario toggle
  const [scenarioActive, setScenarioActive] = useState(false);

  const toggleFilter = (cat: Category) => setFilters((prev) => ({ ...prev, [cat]: !prev[cat] }));

  const allActive = Object.values(filters).every(Boolean);
  const setAll = (val: boolean) => setFilters({ company: val, supplier: val, employee: val });

  // Compute center as mean of coordinates (fallback to default)
  const center = useMemo(() => {
    if (!buildings.length) return DEFAULT_CENTER;
    const avgLat = buildings.reduce((sum, b) => sum + b.coordinates.lat, 0) / buildings.length;
    const avgLng = buildings.reduce((sum, b) => sum + b.coordinates.lng, 0) / buildings.length;
    return { lat: avgLat, lng: avgLng };
  }, [buildings]);

  // Filtered dataset according to active categories
  const filteredBuildings = buildings.filter((b) => filters[b.category]);

  const [mapRef, setMapRef] = useState<google.maps.Map | null>(null);
  const [zoom, setZoom] = useState(10);

  // Map load handler
  const handleMapLoad = (m: google.maps.Map) => {
    setMapRef(m);
    setZoom(m.getZoom() || 10);
  };

  // Sync zoom state when map zoom changes
  useEffect(() => {
    if (!mapRef) return;
    const listener = mapRef.addListener('zoom_changed', () => {
      setZoom(mapRef.getZoom() || 10);
    });
    return () => listener.remove();
  }, [mapRef]);

  if (loadError) {
    return <div className='text-red-500'>{t('riskMap.map.failed')}</div>;
  }
  if (!isLoaded) {
    return <div>{t('riskMap.map.loading')}</div>;
  }

  return (
    <div className='relative w-full h-full'>
      {/* Filter Panel (collapsible) */}
      <div
        className={`absolute top-2 right-2 z-10 bg-white/90 backdrop-blur-sm rounded-md shadow px-3 py-2 text-xs flex flex-col gap-1 overflow-hidden transition-all duration-300 ${
          panelOpen ? 'max-h-[600px]' : 'max-h-8'
        }`}
      >
        {/* Header */}
        <div className='flex items-center justify-between'>
          <h3 className='font-semibold text-gray-700'>{t('riskMap.filters.title')}</h3>
          <button
            type='button'
            onClick={() => setPanelOpen((c) => !c)}
            aria-label={t('riskMap.filters.title')}
            className='p-0.5 rounded hover:bg-gray-100 transition'
          >
            {panelOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Body */}
        {panelOpen && (
          <div className='mt-1 flex flex-col gap-1'>
            <label className='inline-flex items-center gap-1'>
              <input
                type='checkbox'
                checked={allActive}
                onChange={(e) => setAll(e.target.checked)}
              />
              <span>{t('riskMap.filters.all')}</span>
            </label>
            <label className='inline-flex items-center gap-1'>
              <input
                type='checkbox'
                checked={filters.company}
                onChange={() => toggleFilter('company')}
              />
              <span>{t('riskMap.filters.company')}</span>
            </label>
            <label className='inline-flex items-center gap-1'>
              <input
                type='checkbox'
                checked={filters.supplier}
                onChange={() => toggleFilter('supplier')}
              />
              <span>{t('riskMap.filters.supplier')}</span>
            </label>
            <label className='inline-flex items-center gap-1'>
              <input
                type='checkbox'
                checked={filters.employee}
                onChange={() => toggleFilter('employee')}
              />
              <span>{t('riskMap.filters.employee')}</span>
            </label>
            <hr className='my-1' />
            <h3 className='font-semibold text-gray-700 mb-1'>{t('riskMap.filters.scenario')}</h3>
            <label className='inline-flex items-center gap-1'>
              <input
                type='checkbox'
                checked={scenarioActive}
                onChange={(e) => setScenarioActive(e.target.checked)}
              />
              <span>{t('riskMap.filters.earthquakeScenario')}</span>
            </label>
            <hr className='my-1' />
            <h3 className='font-semibold text-gray-700 mb-1'>{t('riskMap.filters.riskLevels')}</h3>
            <div className='flex flex-col gap-1 mb-1'>
              {(['Red', 'Orange', 'Yellow', 'Green'] as Building['riskLevel'][]).map((level) => {
                const labelMap: Record<Building['riskLevel'], string> = {
                  Red: t('riskMap.filters.high'),
                  Orange: t('riskMap.filters.moderate'),
                  Yellow: t('riskMap.filters.low'),
                  Green: t('riskMap.filters.veryLow'),
                };
                return (
                  <div key={level} className='flex items-center gap-2'>
                    <span
                      className='inline-block w-3 h-3 rounded-full'
                      style={{ backgroundColor: riskColorMap[level] }}
                    />
                    <span className='text-gray-700'>{labelMap[level]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={10}
        onLoad={handleMapLoad}
        options={{ fullscreenControl: false, streetViewControl: false }}
      >
        {filteredBuildings.map((b) => {
          const effectiveLevel = scenarioActive ? getScenarioRiskLevel(b) : b.riskLevel;
          const color = riskColorMap[effectiveLevel];
          const animateRed = scenarioActive && effectiveLevel === 'Red';
          const unique = animateRed ? Date.now().toString() : '';
          const icon = createSvgMarker(color, animateRed, unique);
          return (
            <Marker
              key={b.id}
              position={b.coordinates}
              icon={icon}
              onClick={() => setSelected(b)}
            />
          );
        })}

        {/* Highlight borders at close zoom */}
        {zoom >= 16 &&
          filteredBuildings.map((b) => (
            <Circle
              key={`border-${b.id}`}
              center={b.coordinates}
              radius={30}
              options={{
                strokeColor: riskColorMap[b.riskLevel],
                strokeOpacity: 1,
                strokeWeight: 2,
                fillOpacity: 0,
              }}
            />
          ))}

        {selected &&
          (() => {
            const effectiveLevel = scenarioActive
              ? getScenarioRiskLevel(selected)
              : selected.riskLevel;
            const color = riskColorMap[effectiveLevel];

            return (
              <InfoWindow position={selected.coordinates} onCloseClick={() => setSelected(null)}>
                <div className='relative text-sm space-y-1 '>
                  {/* Building Image as background header */}
                  {/* <div className="absolute inset-x-0 top-[-55px] h-24 overflow-hidden rounded-t-md">
                    <img
                      src={selected.image}
                      alt={selected.name}
                      className="w-full h-full object-cover brightness-50 opacity-50"
                    />
                  </div> */}

                  {/* Name */}
                  <h4 className='font-semibold mb-1 text-lg'>{selected.name}</h4>

                  {/* Type & Age */}
                  <p>
                    <span className='font-medium'>{t('riskMap.info.type')} :&nbsp;</span>
                    {selected.buildingType}
                  </p>

                  <p>
                    <span className='font-medium'>{t('riskMap.info.age')} :&nbsp;</span>
                    {selected.age} {t('riskMap.info.years')}
                  </p>

                  {/* Risk Level & Drivers */}
                  <p>
                    <span className='font-medium'>{t('riskMap.info.riskLevel')}:&nbsp;</span>
                    <span className='font-semibold' style={{ color }}>
                      {(() => {
                        const map: Record<Building['riskLevel'], string> = {
                          Red: t('riskMap.info.high'),
                          Orange: t('riskMap.info.moderate'),
                          Yellow: t('riskMap.info.low'),
                          Green: t('riskMap.info.veryLow'),
                        };
                        return map[effectiveLevel];
                      })()}
                    </span>
                    {scenarioActive && (
                      <span className='italic text-xs text-gray-500'>
                        {' '}
                        {t('riskMap.info.scenario')}
                      </span>
                    )}
                  </p>
                  <p className='text-xs text-gray-600 leading-snug'>
                    {selected.groundType} ground, {selected.faultDistance} km to fault line &bull;
                    Flood: {selected.floodRisk} &bull; Fire: {selected.fireRisk} &bull;
                    Meteorological: {selected.meteorologicalRisk}
                  </p>

                  {/* Category */}
                  <p>
                    <span className='font-medium'>{t('riskMap.info.category')}:&nbsp;</span>
                    {(() => {
                      const catMap: Record<Building['category'], string> = {
                        company: t('riskMap.info.companyAsset'),
                        supplier: t('riskMap.info.supplierFacility'),
                        employee: t('riskMap.info.employeeResidence'),
                      };
                      return catMap[selected.category];
                    })()}
                  </p>

                  {/* Recommendation */}
                  <p>
                    <span className='font-medium'>{t('riskMap.info.recommendation')}:&nbsp;</span>
                    {selected.recommendedAction}
                  </p>

                  {/* External Link */}
                  <p>
                    <div className='flex items-center gap-1'>
                      <MapPin className='w-4 h-4 text-primary-blue' />
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${selected.coordinates.lat},${selected.coordinates.lng}`}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-primary-blue underline'
                      >
                        {t('riskMap.info.openInGoogleMaps')}
                      </a>
                    </div>
                  </p>
                </div>
              </InfoWindow>
            );
          })()}
      </GoogleMap>
    </div>
  );
};

export default RiskMap;
