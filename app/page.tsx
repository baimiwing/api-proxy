'use client';

import { useState } from 'react';

interface WeatherData {
  city: string;
  temp: number;
  condition: string;
}

export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to fetch weather');
      }
      const data = await res.json();
      setWeather(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Weather Proxy</h1>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchWeather()}
            className="flex-1 px-4 py-2 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={fetchWeather}
            disabled={loading}
            className="px-4 py-2 text-base bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300"
          >
            {loading ? '...' : 'Search'}
          </button>
        </div>

        {error && (
          <p className="mt-4 text-red-600 text-center">{error}</p>
        )}

        {weather && (
          <div className="mt-6 p-6 bg-white rounded-xl shadow-md text-center">
            <h2 className="text-xl font-semibold text-gray-800">{weather.city}</h2>
            <p className="text-5xl font-bold text-gray-900 my-2">{weather.temp}°C</p>
            <p className="text-gray-600 capitalize">{weather.condition}</p>
          </div>
        )}
      </div>
    </main>
  );
}
