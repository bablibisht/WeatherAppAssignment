export type WeatherMain = {
  temp: number; // Kelvin by default from OWM (we’ll request metric)
  humidity: number;
};

export type WeatherCondition = {
  main: string; // e.g., "Clouds"
  description: string;
  icon: string; // e.g., "04d"
};

export type OpenWeatherResponse = {
  weather: WeatherCondition[];
  main: WeatherMain;
  name: string; // city
  dt: number; // timestamp
};

export type WeatherData = {
  city: string;
  temperatureC: number;
  humidity: number;
  condition: string;
  icon: string;
  fetchedAt: number; // ms
};
