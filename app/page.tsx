'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import ControlPanel from '@/components/ControlPanel';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';

const MapComponent = dynamic(
  () => import('@/components/MapComponent'),
  { ssr: false }
);

export default function Home() {
  const [noiseLevel, setNoiseLevel] = useState(25);
  const [processNoise, setProcessNoise] = useState(0.01);
  const [measurementNoise, setMeasurementNoise] = useState(0.1);
  const [radiusMeters, setRadiusMeters] = useState(40);

  const [pathData, setPathData] = useState({
    original: [] as [number, number][],
    failures: [] as Array<{ index: number; reason: string }>,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-black bg-opacity-50 backdrop-blur-md border-b border-blue-500 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            🧭 PathCorrect
          </h1>
          <p className="text-blue-300 text-sm mt-1">GPS Noise & Kalman Filter Visualization</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1 space-y-4">
            <ControlPanel
              noiseLevel={noiseLevel}
              setNoiseLevel={setNoiseLevel}
              processNoise={processNoise}
              setProcessNoise={setProcessNoise}
              measurementNoise={measurementNoise}
              setMeasurementNoise={setMeasurementNoise}
              radiusMeters={radiusMeters}
              setRadiusMeters={setRadiusMeters}
            />
            <AnalyticsDashboard 
              original={pathData.original}
              noiseLevel={noiseLevel}
              failures={pathData.failures}
            />
          </aside>

          <section className="lg:col-span-3">
            <MapComponent onPathUpdate={setPathData} />
          </section>
        </div>

        <section className="mt-12 bg-white bg-opacity-5 backdrop-blur-sm border border-blue-500 border-opacity-30 rounded-lg p-8 text-gray-100">
          <h2 className="text-2xl font-bold mb-4 text-blue-300">📚 How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-blue-950 bg-opacity-40 border border-blue-500 rounded-lg p-4">
              <div className="text-3xl mb-2">1️⃣</div>
              <h3 className="font-bold text-blue-300">Ground Truth</h3>
              <p className="text-sm text-gray-300 mt-2">Draw a path on the map</p>
            </div>
            <div className="bg-red-950 bg-opacity-40 border border-red-500 rounded-lg p-4">
              <div className="text-3xl mb-2">2️⃣</div>
              <h3 className="font-bold text-red-300">GPS Noise</h3>
              <p className="text-sm text-gray-300 mt-2">Simulate interference</p>
            </div>
            <div className="bg-green-950 bg-opacity-40 border border-green-500 rounded-lg p-4">
              <div className="text-3xl mb-2">3️⃣</div>
              <h3 className="font-bold text-green-300">Kalman Filter</h3>
              <p className="text-sm text-gray-300 mt-2">Smooth the signal</p>
            </div>
            <div className="bg-purple-950 bg-opacity-40 border border-purple-500 rounded-lg p-4">
              <div className="text-3xl mb-2">4️⃣</div>
              <h3 className="font-bold text-purple-300">Map-Matching</h3>
              <p className="text-sm text-gray-300 mt-2">Snap to roads</p>
            </div>
          </div>
        </section>

        <footer className="mt-12 text-center text-gray-400 text-sm border-t border-gray-700 pt-8">
          <p>PathCorrect • Open-source GPS simulator</p>
        </footer>
      </main>
    </div>
  );
}