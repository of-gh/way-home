"use client";

import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { LAGOS_CENTER } from "@/lib/fare";

type MapContainerAny = React.ComponentProps<typeof MapContainer>;

interface MapProps {
  destination?: { lat: number; lng: number; address: string };
  onDestinationSelect?: (lat: number, lng: number, address: string) => void;
  className?: string;
  mapRef?: React.Ref<any>;
}

export function MapView({
  destination,
  onDestinationSelect,
  className = "w-full h-full",
  mapRef,
}: MapProps) {
  const [mapCenter, setMapCenter] = useState<[number, number]>([
    LAGOS_CENTER.lat,
    LAGOS_CENTER.lng,
  ]);
  const [zoom, setZoom] = useState(13);

  return (
    <div className={className}>
      <MapContainer
        {...({
          center: mapCenter,
          zoom,
          style: { height: "100%", width: "100%" },
          onClick: (e: any) => {
            if (onDestinationSelect) {
              const { lat, lng } = e.latlng;
              onDestinationSelect(lat, lng, "Selected location");
            }
          },
        } as MapContainerAny)}
        ref={mapRef}
      >
        <TileLayer
          {...({
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          } as any)}
        />
        <Marker position={[LAGOS_CENTER.lat, LAGOS_CENTER.lng]}>
          <Popup>Your Car Location (Pickup)</Popup>
        </Marker>
        {destination && (
          <Marker position={[destination.lat, destination.lng]}>
            <Popup>{destination.address}</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

/**
 * Simple map component that centers on Lagos with a pickup marker
 * Used as a lightweight map preview
 */
export function LagosMap({ className }: { className?: string }) {
  return (
    <MapContainer
      {...({
        center: [LAGOS_CENTER.lat, LAGOS_CENTER.lng],
        zoom: 13,
        style: { height: "100%", width: "100%" },
      } as MapContainerAny)}
    >
      <TileLayer
        {...({
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        } as any)}
      />
      <Marker position={[LAGOS_CENTER.lat, LAGOS_CENTER.lng]}>
        <Popup>Your Car Location (Pickup)</Popup>
      </Marker>
    </MapContainer>
  );
}
