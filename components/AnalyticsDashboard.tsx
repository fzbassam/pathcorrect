'use client';

interface AnalyticsDashboardProps {
  original: [number, number][];
  noiseLevel: number;
  failures: Array<{ index: number; reason: string }>;
}

export default function AnalyticsDashboard({
  original,
  noiseLevel,
  failures,
}: AnalyticsDashboardProps) {
  const failureRate = original.length > 0 
    ? ((failures.length / original.length) * 100).toFixed(1) 
    : '0';

  return (
    <div className="bg-slate-800 border border-blue-500 border-opacity-50 rounded-lg p-6 space-y-4">
      <h2 className="text-lg font-bold text-blue-300">📊 Analytics</h2>

      <div className="space-y-2 text-sm">
        <p className="text-gray-300">
          <span className="text-blue-300 font-semibold">Path Points:</span> {original.length}
        </p>
        <p className="text-gray-300">
          <span className="text-blue-300 font-semibold">GPS Noise:</span> ±{noiseLevel}m
        </p>
        <p className="text-gray-300">
          <span className="text-red-300 font-semibold">Failures:</span> {failures.length} ({failureRate}%)
        </p>
      </div>
    </div>
  );
}