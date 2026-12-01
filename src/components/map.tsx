"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { LAGOS_CENTER, calculateDistance } from "@/lib/fare";

type MapContainerAny = React.ComponentProps<typeof MapContainer>;

export interface RouteData {
  /** Driving distance along the road network, in kilometers. */
  roadDistanceKm: number;
  /** Estimated driving duration, in minutes. */
  durationMins: number;
  /** Polyline points as [lat, lng] pairs. */
  coordinates: [number, number][];
  /** True when the route is a straight-line Haversine fallback. */
  isStraightLine: boolean;
}

interface MapProps {
  destination?: { lat: number; lng: number; address: string };
  onDestinationSelect?: (
    lat: number,
    lng: number,
    address: string,
    routeData?: RouteData
  ) => void;
  className?: string;
  mapRef?: React.Ref<any>;
}

// Fallback pickup location: Victoria Island, Lagos.
const VICTORIA_ISLAND_LAGOS = { lat: 6.4281, lng: 3.4219 };

// Yellow pickup pin.
const pickupIcon = L.divIcon({
  className: "wayhome-pickup-pin",
  html: `<div style="background:#FDE047;border:4px solid #1E1B4B;border-radius:50%;width:26px;height:26px;box-shadow:0 2px 8px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;"><div style="width:9px;height:9px;background:#1E1B4B;border-radius:50%;"></div></div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

// Dark blue destination pin.
const destinationIcon = L.divIcon({
  className: "wayhome-destination-pin",
  html: `<div style="background:#1E1B4B;border:4px solid #FDE047;border-radius:50%;width:26px;height:26px;box-shadow:0 2px 8px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;"><div style="width:9px;height:9px;background:#FDE047;border-radius:50%;"></div></div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13],
});

/** Re-centers the map whenever the target center changes. */
function MapCenterUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

/** Reports map clicks to the parent. */
function MapClickHandler({
  onClick,
}: {
  onClick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click: (e) => {
      onClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export function MapView({
  destination,
  onDestinationSelect,
  className = "w-full h-full",
  mapRef,
}: MapProps) {
  const [pickup, setPickup] = useState<[number, number] | null>(null);
  const [dest, setDest] = useState<[number, number] | null>(null);
  const [routeData, setRouteData] = useState<RouteData | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([
    LAGOS_CENTER.lat,
    LAGOS_CENTER.lng,
  ]);
  const mapInstanceRef = useRef<any>(null);

  // Keep the latest callback in a ref so route fetches always call the current one.
  const onSelectRef = useRef(onDestinationSelect);
  useEffect(() => {
    onSelectRef.current = onDestinationSelect;
  }, [onDestinationSelect]);

  // Invalidate map size after mount to ensure proper rendering
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.invalidateSize();
    }
  }, []);

  // Abort controller for the in-flight OSRM request.
  const routeAbortRef = useRef<AbortController | null>(null);

  // Tracks the last pickup+destination pair we fetched, to avoid duplicate requests.
  const lastFetchedRef = useRef<string | null>(null);

  // Detect the user's location via IP geolocation on mount.
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const useFallback = () => {
      if (cancelled) return;
      setPickup([VICTORIA_ISLAND_LAGOS.lat, VICTORIA_ISLAND_LAGOS.lng]);
      setMapCenter([VICTORIA_ISLAND_LAGOS.lat, VICTORIA_ISLAND_LAGOS.lng]);
    };

    const getCoords = async (url: string): Promise<[number, number] | null> => {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) return null;
      const data = await response.json();
      const lat = parseFloat(data.latitude);
      const lng = parseFloat(data.longitude);
      if (cancelled) return null;
      if (isNaN(lat) || isNaN(lng)) return null;
      return [lat, lng];
    };

    (async () => {
      let coords: [number, number] | null = null;
      try {
        coords = await getCoords("https://ipwho.is/");
      } catch {
        try {
          coords = await getCoords("https://ipapi.co/json/");
        } catch {
          coords = null;
        }
      }
      if (cancelled) return;
      if (coords) {
        setPickup([coords[0], coords[1]]);
        setMapCenter([coords[0], coords[1]]);
      } else {
        useFallback();
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  // Fetch the driving route from OSRM, falling back to a Haversine estimate.
  const fetchRoute = useCallback(
    async (
      pickupLat: number,
      pickupLng: number,
      destLat: number,
      destLng: number
    ) => {
      // Cancel any previous in-flight request.
      routeAbortRef.current?.abort();
      const controller = new AbortController();
      routeAbortRef.current = controller;
      const timeout = setTimeout(() => controller.abort(), 4000);

      const emit = (result: RouteData) => {
        setRouteData(result);
        onSelectRef.current?.(destLat, destLng, "Selected location", result);
      };

      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${pickupLng},${pickupLat};${destLng},${destLat}?overview=full&geometries=geojson`;
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("OSRM request failed");
        const data = await response.json();

        const route = data?.routes?.[0];
        if (!route?.geometry?.coordinates?.length) {
          throw new Error("No route found");
        }

        // OSRM returns [lng, lat]; swap to [lat, lng] for Leaflet.
        const coordinates: [number, number][] = route.geometry.coordinates.map(
          (c: [number, number]) => [c[1], c[0]]
        );

        emit({
          roadDistanceKm: route.distance / 1000,
          durationMins: route.duration / 60,
          coordinates,
          isStraightLine: false,
        });
      } catch {
        // Haversine straight-line fallback × 1.25 road factor.
        const straightKm = calculateDistance(
          pickupLat,
          pickupLng,
          destLat,
          destLng
        );
        const roadDistanceKm = straightKm * 1.25;
        emit({
          roadDistanceKm,
          durationMins: (roadDistanceKm / 30) * 60,
          coordinates: [
            [pickupLat, pickupLng],
            [destLat, destLng],
          ],
          isStraightLine: true,
        });
      } finally {
        clearTimeout(timeout);
      }
    },
    []
  );

  // React to an externally supplied destination (e.g. from search).
  useEffect(() => {
    if (!destination || !pickup) return;
    const key = `${pickup[0]},${pickup[1]},${destination.lat},${destination.lng}`;
    if (lastFetchedRef.current === key) return;
    lastFetchedRef.current = key;
    setDest([destination.lat, destination.lng]);
    fetchRoute(pickup[0], pickup[1], destination.lat, destination.lng);
  }, [destination?.lat, destination?.lng, pickup, fetchRoute]);

  const handleMapClick = useCallback(
    (lat: number, lng: number) => {
      setDest([lat, lng]);
      lastFetchedRef.current = `${pickup?.[0]},${pickup?.[1]},${lat},${lng}`;
      if (pickup) {
        fetchRoute(pickup[0], pickup[1], lat, lng);
      }
    },
    [pickup, fetchRoute]
  );

  return (
    <div className={className}>
      <MapContainer
        {...({
          center: mapCenter,
          zoom: 13,
          dragging: true,
          scrollWheelZoom: true,
          style: { height: "100%", width: "100%" },
        } as MapContainerAny)}
        ref={mapInstanceRef}
      >
        <MapCenterUpdater center={mapCenter} />
        <MapClickHandler onClick={handleMapClick} />

        <TileLayer
          {...({
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          } as any)}
        />

        {pickup && (
          <Marker {...({ position: pickup, icon: pickupIcon } as any)}>
            <Popup>Your Car Location (Pickup)</Popup>
          </Marker>
        )}

        {dest && (
          <Marker {...({ position: dest, icon: destinationIcon } as any)}>
            <Popup>Destination</Popup>
          </Marker>
        )}

        {routeData && (
          <Polyline
            positions={routeData.coordinates}
            pathOptions={{
              color: routeData.isStraightLine ? "#EF4444" : "#1E1B4B",
              weight: 4,
              opacity: 0.85,
              dashArray: routeData.isStraightLine ? "6 10" : undefined,
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}

/**
 * Simple map component that centers on Lagos with a pickup marker.
 * Used as a lightweight map preview.
 */
export function LagosMap({ className }: { className?: string }) {
  return (
    <div className={className}>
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
        <Marker {...({ position: [LAGOS_CENTER.lat, LAGOS_CENTER.lng], icon: pickupIcon } as any)}>
          <Popup>Your Car Location (Pickup)</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
