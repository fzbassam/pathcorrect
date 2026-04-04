'use client';

interface ControlPanelProps {
  noiseLevel: number;
  setNoiseLevel: (value: number) => void;
  processNoise: number;
  setProcessNoise: (value: number) => void;
  measurementNoise: number;
  setMeasurementNoise: (value: number) => void;
  radiusMeters: number;
  setRadiusMeters: (value: number) => void;
}

export default function ControlPanel({
  noiseLevel,
  setNoiseLevel,
  processNoise,
  setProcessNoise,
  measurementNoise,
  setMeasurementNoise,
  radiusMeters,
  setRadiusMeters,
}: ControlPanelProps) {
  return (
    <div className="bg-slate-800 border border-blue-500 border-opacity-50 rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-bold text-blue-300">⚙️ Controls</h2>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-2">
          GPS Noise: {noiseLevel}m
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={noiseLevel}
          onChange={(e) => setNoiseLevel(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-2">
          Process Noise (Q): {processNoise.toFixed(4)}
        </label>
        <input
          type="range"
          min="0.001"
          max="0.1"
          step="0.001"
          value={processNoise}
          onChange={(e) => setProcessNoise(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-2">
          Measurement Noise (R): {measurementNoise.toFixed(4)}
        </label>
        <input
          type="range"
          min="0.01"
          max="0.5"
          step="0.01"
          value={measurementNoise}
          onChange={(e) => setMeasurementNoise(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-blue-200 mb-2">
          Search Radius: {radiusMeters}m
        </label>
        <input
          type="range"
          min="10"
          max="100"
          value={radiusMeters}
          onChange={(e) => setRadiusMeters(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>
    </div>
  );
}