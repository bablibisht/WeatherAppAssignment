import axios from 'axios';
import { OpenWeatherResponse, WeatherData } from '../types/weather';

const client = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 15000, //f the API call takes longer than 15 seconds, it will fail.
});

export async function fetchWeatherByCoords(
  lat: number,
  lon: number,
  apiKey: string,
): Promise<WeatherData> {
  //object destructuring using const { data }
  //{ data } extracts only the data property (the JSON payload)
  //otherwise const data will have whole AxiosResponse response object
  const { data } = await client.get<OpenWeatherResponse>('/weather', {
    params: { lat, lon, appid: apiKey, units: 'metric' }, // metric => °C
  });

  const first = data.weather?.[0];
  return {
    city: data.name,
    temperatureC: data.main.temp,
    humidity: data.main.humidity,
    condition: first?.main ?? 'N/A',
    icon: first?.icon ?? '01d',
    fetchedAt: Date.now(),
  };
}
