'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapContentProps {
  onPathUpdate: (data: any) => void;
}

export default function MapContent({ onPathUpdate }: MapContentProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const [drawnPath, setDrawnPath] = useState<[number, number][]>([]);

  useEffect(() => {
    if (mapContainer.current && !map.current) {
      map.current = L.map(mapContainer.current).setView([40, -95], 4);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap',
      }).addTo(map.current);

      const currentMap = map.current;
      currentMap.on('click', (e: L.LeafletMouseEvent) => {
        const newPath = [...drawnPath, [e.latlng.lat, e.latlng.lng] as [number, number]];
        setDrawnPath(newPath);
        
        if (newPath.length > 1) {
          const lastIndex = newPath.length - 1;
          L.circleMarker([newPath[lastIndex][0], newPath[lastIndex][1]], {
            radius: 5,
            fillColor: 'blue',
            color: 'blue',
            weight: 1,
            opacity: 1,
            fillOpacity: 0.7,
          }).addTo(currentMap);

          if (lastIndex > 0) {
            L.polyline(
              [newPath[lastIndex - 1], newPath[lastIndex]],
              { color: 'black', weight: 2 }
            ).addTo(currentMap);
          }
        }

        onPathUpdate({
          original: newPath,
          failures: [],
        });
      });
    }

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [drawnPath, onPathUpdate]);

  return (
    <div className="space-y-4">
      <div className="bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg p-4">
        <p className="text-blue-300 text-sm">
          ✓ Click on the map to draw a path
        </p>
      </div>
      <div
        ref={mapContainer}
        className="w-full h-[600px] rounded-lg border border-blue-500 bg-slate-800"
      />
    </div>
  );
}