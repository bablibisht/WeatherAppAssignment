import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchWeatherByCoords } from '../api/weather';
import {
  getCurrentPosition,
  requestLocationPermission,
} from '../services/location';
import { WeatherData } from '../types/weather';
import { getJSON, setJSON } from '../utils/storage';
import { isFresh, roundCoord } from '../utils/format';

type State = {
  loading: boolean;
  error?: string;
  data?: WeatherData;
};

export function useWeather(apiKey: string) {
  const [state, setState] = useState<State>({ loading: true });
  const coordsKeyRef = useRef<string | null>(null);

  const load = useCallback(
    async (forceRefresh = false) => {
      try {
        setState(prev => ({ ...prev, loading: true, error: undefined }));

        const granted = await requestLocationPermission();
        if (!granted) {
          setState({ loading: false, error: 'Location permission denied.' });
          return;
        }

        const { latitude, longitude } = await getCurrentPosition();
        const lat = roundCoord(latitude, 2);
        const lon = roundCoord(longitude, 2);
        const cacheKey = `weather_${lat}_${lon}`;
        coordsKeyRef.current = cacheKey;

        // try cache
        const cached = await getJSON<WeatherData>(cacheKey);
        if (cached && !forceRefresh && isFresh(cached.fetchedAt)) {
          setState({ loading: false, data: cached });
          return;
        }

        // fetch fresh
        const data = await fetchWeatherByCoords(lat, lon, apiKey);
        setState({ loading: false, data });
        await setJSON(cacheKey, data);
      } catch (e: any) {
        setState({
          loading: false,
          error: e?.message || 'Failed to load weather.',
        });
      }
    },
    [apiKey],
  );

  useEffect(() => {
    load();
  }, [load]);

  const refresh = useCallback(() => load(true), [load]);

  const result = useMemo(
    () => ({
      loading: state.loading,
      error: state.error,
      weather: state.data,
      refresh,
    }),
    [state, refresh],
  );

  return result;
}
