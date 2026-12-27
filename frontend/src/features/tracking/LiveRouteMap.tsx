import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation, PackageCheck, WifiOff } from 'lucide-react';
import { useApp } from '@/providers/AppProviders';
import type { LiveTrackingData } from '@/lib/types';
import { cn, formatNum } from '@/lib/utils';

type BackendLiveTracking = LiveTrackingData & {
  current_step?: string;
  step_message?: string;
  gps_live?: boolean;
  pickup_district?: string;
  delivery_district?: string;
  pickup_address?: string;
  delivery_address?: string;
  locations?: {
    pickup?: { lat: number; lng: number; district?: string; address?: string; name?: string };
    delivery?: { lat: number; lng: number; district?: string; address?: string; name?: string };
  };
};

interface LiveRouteMapProps {
  liveData?: LiveTrackingData | null;
  pickupDistrict?: string;
  dropoffDistrict?: string;
  className?: string;
}

const DEFAULT_ALEX_CENTER: [number, number] = [31.2001, 29.9187];

function createPinIcon(color: string, label: string, pulse = false): L.DivIcon {
  const pulseRing = pulse
    ? `<span style="position:absolute;inset:-6px;border-radius:9999px;background:${color};opacity:0.32;animation:ping 1.6s cubic-bezier(0,0,0.2,1) infinite;"></span>`
    : '';
  return L.divIcon({
    className: 'af-leaflet-pin',
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:30px;height:30px;">
      ${pulseRing}
      <span style="position:relative;display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:${color};color:#fff;font-size:11px;font-weight:700;border:2px solid #fff;box-shadow:0 4px 10px rgba(15,23,42,0.35);">${label}</span>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

export function LiveRouteMap({
  liveData,
  pickupDistrict,
  dropoffDistrict,
  className,
}: LiveRouteMapProps) {
  const { t, lang, isOffline } = useApp();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const [tileFailed, setTileFailed] = useState(false);

  const data = liveData as BackendLiveTracking | null | undefined;
  const pickup = data?.locations?.pickup ?? data?.pickup;
  const dropoff = data?.locations?.delivery ?? data?.dropoff;
  const driver = data?.driver;

  const hasCoords = Boolean(
    (pickup && typeof pickup.lat === 'number' && typeof pickup.lng === 'number') ||
      (driver && typeof driver.lat === 'number' && typeof driver.lng === 'number') ||
      (dropoff && typeof dropoff.lat === 'number' && typeof dropoff.lng === 'number')
  );

  const showFallback = isOffline || tileFailed || !hasCoords;

  useEffect(() => {
    if (showFallback || !containerRef.current) {
      return;
    }

    if (!mapRef.current) {
      const map = L.map(containerRef.current, {
        center: DEFAULT_ALEX_CENTER,
        zoom: 13,
        zoomControl: true,
        attributionControl: false,
      });

      const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
      });

      let errorCount = 0;
      tileLayer.on('tileerror', () => {
        errorCount += 1;
        if (errorCount >= 3) {
          setTileFailed(true);
        }
      });

      tileLayer.addTo(map);
      const group = L.layerGroup().addTo(map);
      mapRef.current = map;
      layerGroupRef.current = group;
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, [showFallback]);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group || showFallback) return;

    group.clearLayers();
    const points: L.LatLngExpression[] = [];

    if (pickup && typeof pickup.lat === 'number' && typeof pickup.lng === 'number') {
      const pPos: L.LatLngExpression = [pickup.lat, pickup.lng];
      points.push(pPos);
      L.marker(pPos, { icon: createPinIcon('#2563EB', 'P') })
        .bindPopup(
          `<strong>${lang === 'en' ? 'Pickup' : 'نقطة الاستلام'}</strong><br/>${
            pickup.district || data?.pickup_district || pickupDistrict || ''
          }`
        )
        .addTo(group);
    }

    if (driver && typeof driver.lat === 'number' && typeof driver.lng === 'number') {
      const dPos: L.LatLngExpression = [driver.lat, driver.lng];
      points.push(dPos);
      L.marker(dPos, { icon: createPinIcon('#E00000', '🚚', true) })
        .bindPopup(
          `<strong>${driver.name || (lang === 'en' ? 'Captain' : 'الكابتن')}</strong>`
        )
        .addTo(group);
    }

    if (dropoff && typeof dropoff.lat === 'number' && typeof dropoff.lng === 'number') {
      const destPos: L.LatLngExpression = [dropoff.lat, dropoff.lng];
      points.push(destPos);
      L.marker(destPos, { icon: createPinIcon('#0F766E', 'D') })
        .bindPopup(
          `<strong>${lang === 'en' ? 'Inspection Address' : 'عنوان المعاينة'}</strong><br/>${
            dropoff.district || data?.delivery_district || dropoffDistrict || ''
          }`
        )
        .addTo(group);
    }

    if (points.length >= 2) {
      L.polyline(points, {
        color: '#E00000',
        weight: 3.5,
        opacity: 0.85,
        dashArray: '8 6',
      }).addTo(group);
      map.fitBounds(L.latLngBounds(points), { padding: [40, 40], maxZoom: 15 });
    } else if (points.length === 1) {
      map.setView(points[0], 14);
    }
  }, [data, driver, dropoff, dropoffDistrict, lang, pickup, pickupDistrict, showFallback]);

  const pickupLabel =
    pickup?.district || data?.pickup_district || pickupDistrict || (lang === 'en' ? 'Pickup' : 'الاستلام');
  const dropoffLabel =
    dropoff?.district || data?.delivery_district || dropoffDistrict || (lang === 'en' ? 'Inspection' : 'المعاينة');

  if (showFallback) {
    return (
      <div
        className={cn(
          'rounded-2xl border border-border-subtle bg-subtle/60 p-5 space-y-4',
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted">
            <WifiOff className="h-4 w-4 text-amber-500" />
            <span>{t.tracking.mapFallbackText}</span>
          </div>
          {tileFailed && !isOffline && (
            <button
              type="button"
              onClick={() => setTileFailed(false)}
              className="text-xs font-semibold text-crimson hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'Retry Live Map' : 'إعادة تحميل الخريطة'}
            </button>
          )}
        </div>

        <svg
          viewBox="0 0 640 160"
          className="w-full h-36 rounded-xl bg-surface border border-border-subtle"
          role="img"
          aria-label={t.tracking.mapTitle}
        >
          <defs>
            <linearGradient id="afRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#E00000" />
              <stop offset="100%" stopColor="#0F766E" />
            </linearGradient>
          </defs>
          <path
            d="M 80 85 Q 200 35, 320 85 T 560 85"
            fill="none"
            stroke="url(#afRouteGrad)"
            strokeWidth="4"
            strokeDasharray="8 6"
          />
          <circle cx="80" cy="85" r="14" fill="#2563EB" />
          <text x="80" y="89" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
            P
          </text>
          <text x="80" y="122" textAnchor="middle" fill="currentColor" className="text-ink" fontSize="12" fontWeight="600">
            {pickupLabel}
          </text>

          <circle cx="320" cy="85" r="16" fill="#E00000" />
          <text x="320" y="90" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">
            🚚
          </text>
          <text x="320" y="55" textAnchor="middle" fill="#E00000" fontSize="12" fontWeight="700">
            {driver?.name || (lang === 'en' ? 'Captain En Route' : 'الكابتن في الطريق')}
          </text>

          <circle cx="560" cy="85" r="14" fill="#0F766E" />
          <text x="560" y="89" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
            D
          </text>
          <text x="560" y="122" textAnchor="middle" fill="currentColor" className="text-ink" fontSize="12" fontWeight="600">
            {dropoffLabel}
          </text>
        </svg>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-blue-600" />
            {pickupLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Navigation className="h-3.5 w-3.5 text-crimson" />
            {driver?.name || (lang === 'en' ? 'Assigned Captain' : 'الكابتن المكلّف')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <PackageCheck className="h-3.5 w-3.5 text-emerald-600" />
            {dropoffLabel}
          </span>
          {typeof data?.eta_minutes === 'number' && (
            <span className="ms-auto font-semibold text-ink">
              ETA: {formatNum(data.eta_minutes, lang)} {lang === 'en' ? 'min' : 'دقيقة'}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden rounded-2xl border border-border-subtle', className)}>
      <div ref={containerRef} className="h-80 w-full z-0" />
    </div>
  );
}
