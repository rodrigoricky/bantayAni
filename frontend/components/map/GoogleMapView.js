'use client';

import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('./MapView'), { ssr: false });

export default function GoogleMapView(props) {
  // Kept as a compatibility wrapper for existing imports. The application
  // uses Leaflet and public tile services, so Google Maps credentials are not
  // required to render the map.
  return <MapView {...props} />;
}
