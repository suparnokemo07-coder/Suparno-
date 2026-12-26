import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink, Loader2 } from 'lucide-react';

export interface LocationTarget {
  id: 'workshop' | 'office';
  label: string;
  title: string;
  address: string;
  plusCode?: string;
  searchQuery: string;
  mapsUrl: string;
}

interface ResolvedPlace {
  location: google.maps.LatLngLiteral;
  formattedAddress: string;
  googleMapsURI?: string;
}

interface WorkshopMapProps {
  activeLocation: LocationTarget;
  onQuotaExceeded: () => void;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

function MapContent({
  activeLocation,
  onQuotaExceeded
}: {
  activeLocation: LocationTarget;
  onQuotaExceeded: () => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedPlace>>({});
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState<boolean>(true);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const onQuotaExceededRef = useRef(onQuotaExceeded);
  onQuotaExceededRef.current = onQuotaExceeded;

  const currentResolved = resolvedMap[activeLocation.id] || null;

  useEffect(() => {
    if (loadingStatus === APILoadingStatus.AUTH_FAILURE) {
      onQuotaExceededRef.current();
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib) return;
    if (resolvedMap[activeLocation.id]) {
      setSearchError(null);
      return;
    }

    const requestKey = `${activeLocation.id}:${activeLocation.searchQuery}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    setIsSearching(true);
    setSearchError(null);

    const runSearch = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: activeLocation.searchQuery,
          fields: ['location', 'formattedAddress', 'googleMapsURI'],
          maxResultCount: 1,
          language: 'id',
          region: 'ID'
        });

        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;

        const firstPlace = places?.[0];
        if (firstPlace?.location) {
          const lat = firstPlace.location.lat();
          const lng = firstPlace.location.lng();
          const resolved: ResolvedPlace = {
            location: { lat, lng },
            formattedAddress: firstPlace.formattedAddress || activeLocation.address,
            googleMapsURI: firstPlace.googleMapsURI || undefined
          };
          setResolvedMap((prev) => ({ ...prev, [activeLocation.id]: resolved }));
          setInfoOpen(true);
        } else {
          setSearchError('Koordinat lokasi tidak ditemukan dari layanan peta.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429') ||
          msg.includes('Quota')
        ) {
          onQuotaExceededRef.current();
        }
        setSearchError('Peta tidak dapat memuat koordinat saat ini.');
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    };

    if (!inFlightRef.current || inFlightRef.current.key !== requestKey) {
      inFlightRef.current = { key: requestKey, promise: runSearch() };
    } else {
      void inFlightRef.current.promise.finally(() => {
        if (!cancelled) setIsSearching(false);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib, activeLocation.id, activeLocation.searchQuery, activeLocation.address, resolvedMap]);

  useEffect(() => {
    if (map && currentResolved) {
      map.panTo(currentResolved.location);
      map.setZoom(16);
    }
  }, [map, currentResolved]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE || searchError) {
    return (
      <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <MapPin className="w-8 h-8 text-blue-700" />
        <div className="space-y-1 max-w-md">
          <p className="text-sm font-bold text-slate-900">{activeLocation.title}</p>
          <p className="text-xs text-slate-600 leading-relaxed">{activeLocation.address}</p>
          {activeLocation.plusCode && (
            <p className="text-xs font-mono text-blue-700">{activeLocation.plusCode}</p>
          )}
        </div>
        <a
          href={activeLocation.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 transition-colors"
        >
          <span>Buka di Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  if (!currentResolved || isSearching) {
    return (
      <div className="w-full h-full bg-blue-50 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <Loader2 className="w-7 h-7 text-blue-700 animate-spin" />
        <p className="text-xs font-semibold text-blue-900">Memuat peta lokasi {activeLocation.label}...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={currentResolved.location}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={currentResolved.location}
        title={activeLocation.title}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#1d4ed8" borderColor="#1e3a8a" glyphColor="#ffffff" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={270} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 space-y-1.5 text-slate-800">
            <p className="text-xs font-extrabold text-blue-950">{activeLocation.title}</p>
            <p className="text-[11px] text-slate-600 leading-snug">{currentResolved.formattedAddress}</p>
            {activeLocation.plusCode && (
              <p className="text-[11px] font-mono text-blue-700">{activeLocation.plusCode}</p>
            )}
            <a
              href={currentResolved.googleMapsURI || activeLocation.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 hover:underline pt-0.5"
            >
              <span>Petunjuk Arah Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export default function WorkshopMap({ activeLocation, onQuotaExceeded }: WorkshopMapProps) {
  if (!MAPS_API_KEY) {
    return (
      <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <MapPin className="w-8 h-8 text-blue-700" />
        <div className="space-y-1 max-w-md">
          <p className="text-sm font-bold text-slate-900">{activeLocation.title}</p>
          <p className="text-xs text-slate-600 leading-relaxed">{activeLocation.address}</p>
          {activeLocation.plusCode && (
            <p className="text-xs font-mono text-blue-700">{activeLocation.plusCode}</p>
          )}
        </div>
        <a
          href={activeLocation.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold rounded-xl inline-flex items-center gap-2 transition-colors"
        >
          <span>Buka di Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['marker', 'places']}
      language="id"
      region="ID"
    >
      <MapContent activeLocation={activeLocation} onQuotaExceeded={onQuotaExceeded} />
    </APIProvider>
  );
}
