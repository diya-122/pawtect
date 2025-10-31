'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';

// Fix Leaflet marker icon issues
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'leaflet/marker-icon-2x.png',
  iconUrl: 'leaflet/marker-icon.png',
  shadowUrl: 'leaflet/marker-shadow.png',
});

interface MapProps {
  center?: [number, number];
  markers?: Array<{
    id: string;
    position: [number, number];
    title: string;
    status?: string;
  }>;
  onMapClick?: (latlng: { lat: number; lng: number }) => void;
  height?: string;
}

const statusColors = {
  'Healthy': 'green',
  'Under Treatment': 'yellow',
  'Critical': 'red',
  'Adopted': 'blue',
};

function MapEvents({ onClick }: { onClick?: (latlng: { lat: number; lng: number }) => void }) {
  useMapEvents({
    click(e) {
      onClick?.({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });

  return null;
}

export default function Map({ center = [20.5937, 78.9629], markers = [], onMapClick, height = '400px' }: MapProps) {
  const mapRef = useRef<L.Map>(null);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.invalidateSize();
    }
  }, []);

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height, width: '100%' }}
      ref={mapRef}
    >
      <MapEvents onClick={onMapClick} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          position={marker.position}
          icon={marker.status && statusColors[marker.status as keyof typeof statusColors] ? 
            new L.Icon({
              iconUrl: `/markers/${statusColors[marker.status as keyof typeof statusColors]}-marker.png`,
              iconSize: [25, 41],
              iconAnchor: [12, 41],
              popupAnchor: [1, -34],
            }) : 
            new L.Icon.Default()
          }
        >
          <Popup>
            <div className="text-sm">
              <h3 className="font-semibold">{marker.title}</h3>
              {marker.status && (
                <p className="mt-1">Status: {marker.status}</p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}