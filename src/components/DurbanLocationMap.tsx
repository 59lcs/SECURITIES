import React, {useState, useCallback} from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {MapPin, ExternalLink, AlertCircle} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim();

const DurbanMarkerAndWindow: React.FC = () => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);

  const handleClose = useCallback(() => {
    setInfoWindowOpen(false);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.coordinates}
        onClick={() => setInfoWindowOpen((prev) => !prev)}
        title={`${COMPANY_INFO.name} — ${COMPANY_INFO.location}`}
      >
        <Pin
          background="#071B33"
          borderColor="#D6A84F"
          glyphColor="#D6A84F"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoWindowOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={handleClose}
        >
          <div className="p-1 text-[#151B25]">
            <p className="font-display text-xs font-bold text-[#071B33]">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {COMPANY_INFO.location}
            </p>
            <p className="mt-1 text-[11px] font-medium text-[#C4953C]">
              Security &amp; Logistics Operations Hub
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MapViewportInner: React.FC = () => {
  const status = useApiLoadingStatus();

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#071B33] p-6 text-center text-white">
        <AlertCircle className="h-8 w-8 text-[#D6A84F]" aria-hidden="true" />
        <p className="mt-3 font-display text-sm font-bold">
          Interactive Map Unavailable
        </p>
        <p className="mt-1 max-w-xs text-xs text-slate-300">
          Unable to load the interactive map right now. View our Durban service
          region directly on Google Maps.
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#D6A84F] px-3.5 py-2 text-xs font-bold text-[#071B33] hover:bg-[#E0B764] transition-colors"
        >
          <span>Open Durban in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <Map
      mapId="DEMO_MAP_ID"
      defaultCenter={COMPANY_INFO.coordinates}
      defaultZoom={12}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%'}}
    >
      <DurbanMarkerAndWindow />
    </Map>
  );
};

export const DurbanLocationMap: React.FC = () => {
  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-[320px] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#071B33] p-6 text-center text-white">
        <MapPin className="h-8 w-8 text-[#D6A84F]" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-bold">
          {COMPANY_INFO.location}
        </p>
        <p className="mt-1 font-mono text-xs text-slate-300 tabular-nums">
          {COMPANY_INFO.coordinates.lat}° S, {COMPANY_INFO.coordinates.lng}° E
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#D6A84F] px-4 py-2 text-xs font-bold text-[#071B33] hover:bg-[#E0B764] transition-colors"
        >
          <span>Open Location in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="h-[320px] w-full">
        <APIProvider
          apiKey={MAPS_API_KEY}
          libraries={['marker']}
          language="en"
          region="ZA"
        >
          <MapViewportInner />
        </APIProvider>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-600">
        <span className="font-medium text-[#071B33]">
          Service Hub: {COMPANY_INFO.location}
        </span>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#071B33] hover:text-[#C4953C] transition-colors"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
