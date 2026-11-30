import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation, CheckCircle2 } from 'lucide-react';

// Custom Leaflet Pin Icon with Fine Nova Brand Water Blue
const customPinIcon = L.divIcon({
  className: 'custom-leaflet-pin',
  html: `
    <div style="
      background-color: #168AAD;
      border: 3px solid #ffffff;
      width: 32px;
      height: 32px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 4px 10px rgba(16,43,70,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="
        width: 10px;
        height: 10px;
        background-color: #ffffff;
        border-radius: 50%;
        transform: rotate(45deg);
      "></div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

interface MapLocationPickerProps {
  initialLat?: number;
  initialLng?: number;
  onLocationSelected: (location: { lat: number; lng: number; addressHint?: string }) => void;
  height?: string;
}

// Subcomponent to capture map click and drag events
const LocationMarker: React.FC<{
  position: [number, number];
  setPosition: (pos: [number, number]) => void;
  onLocationChange: (lat: number, lng: number) => void;
}> = ({ position, setPosition, onLocationChange }) => {
  useMapEvents({
    click(e) {
      const newPos: [number, number] = [e.latlng.lat, e.latlng.lng];
      setPosition(newPos);
      onLocationChange(e.latlng.lat, e.latlng.lng);
    },
  });

  return (
    <Marker
      position={position}
      icon={customPinIcon}
      draggable={true}
      eventHandlers={{
        dragend: (e) => {
          const marker = e.target;
          const latLng = marker.getLatLng();
          const newPos: [number, number] = [latLng.lat, latLng.lng];
          setPosition(newPos);
          onLocationChange(latLng.lat, latLng.lng);
        },
      }}
    />
  );
};

export const MapLocationPicker: React.FC<MapLocationPickerProps> = ({
  initialLat = 12.9716, // Bengaluru Default
  initialLng = 77.5946,
  onLocationSelected,
  height = '280px',
}) => {
  const [position, setPosition] = useState<[number, number]>([initialLat, initialLng]);
  const [addressLabel, setAddressLabel] = useState<string>('Detecting pin location...');
  const [isGeocoding, setIsGeocoding] = useState<boolean>(false);

  // Reverse geocode whenever coordinates change
  const handleLocationUpdate = async (lat: number, lng: number) => {
    setIsGeocoding(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
        {
          headers: {
            'Accept-Language': 'en',
          },
        }
      );
      if (res.ok) {
        const data = await res.json();
        const formatted = data.display_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        setAddressLabel(formatted);
        onLocationSelected({ lat, lng, addressHint: formatted });
      } else {
        setAddressLabel(`${lat.toFixed(4)}, ${lng.toFixed(4)}`);
        onLocationSelected({ lat, lng });
      }
    } catch (e) {
      setAddressLabel(`Pin coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
      onLocationSelected({ lat, lng });
    } finally {
      setIsGeocoding(false);
    }
  };

  useEffect(() => {
    handleLocationUpdate(position[0], position[1]);
  }, []);

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos: [number, number] = [pos.coords.latitude, pos.coords.longitude];
          setPosition(newPos);
          handleLocationUpdate(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => {
          console.warn('Geolocation denied or unavailable', err);
        }
      );
    }
  };

  const quickCities = [
    { name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
    { name: 'Delhi NCR', lat: 28.6139, lng: 77.2090 },
    { name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
  ];

  return (
    <div className="space-y-2">
      {/* City quick jump pills & GPS trigger */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-water-500" />
          <span>Click or drag pin to your service / delivery location:</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-water-50 text-water-600 dark:bg-navy-800 dark:text-water-400 text-[11px] font-semibold hover:bg-water-100 transition"
          >
            <Navigation className="w-3 h-3" />
            <span>Use My GPS</span>
          </button>
          {quickCities.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => {
                const newPos: [number, number] = [c.lat, c.lng];
                setPosition(newPos);
                handleLocationUpdate(c.lat, c.lng);
              }}
              className="px-2 py-1 rounded bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 text-[11px] hover:bg-slate-200"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Leaflet Map Frame */}
      <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-navy-700 shadow-inner" style={{ height }}>
        <MapContainer
          center={position}
          zoom={13}
          style={{ width: '100%', height: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker
            position={position}
            setPosition={setPosition}
            onLocationChange={handleLocationUpdate}
          />
        </MapContainer>
      </div>

      {/* Selected Address Display Banner */}
      <div className="p-2.5 rounded-lg bg-ice-50 dark:bg-navy-800/80 border border-slate-200 dark:border-navy-700 flex items-start gap-2 text-xs">
        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <span className="font-semibold text-charcoal-500 dark:text-white">Pinpoint Location: </span>
          <span className="text-slate-600 dark:text-slate-300">
            {isGeocoding ? 'Detecting address details...' : addressLabel}
          </span>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">
            Coordinates: {position[0].toFixed(5)}, {position[1].toFixed(5)} (OpenStreetMap Free GIS)
          </div>
        </div>
      </div>
    </div>
  );
};
