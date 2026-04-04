'use client';

import dynamic from 'next/dynamic';

interface MapComponentProps {
  onPathUpdate: (data: any) => void;
}

const MapContent = dynamic(() => import('./MapContent'), { ssr: false });

export default function MapComponent(props: MapComponentProps) {
  return <MapContent {...props} />;
}