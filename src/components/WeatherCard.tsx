import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { WeatherData } from '../types/weather';

type Props = { weather: WeatherData };

export default function WeatherCard({ weather }: Props) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: iconUrl }} style={styles.icon} />
        <View style={{ flex: 1 }}>
          <Text style={styles.city}>{weather.city}</Text>
          <Text style={styles.condition}>{weather.condition}</Text>
        </View>
        <Text style={styles.temp}>{Math.round(weather.temperatureC)}°C</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.meta}>Humidity: {weather.humidity}%</Text>
        <Text style={styles.meta}>
          Updated: {new Date(weather.fetchedAt).toLocaleTimeString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#101827', // slate-900 style
  },
  header: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 72, height: 72, marginRight: 12 },
  city: { color: 'white', fontSize: 20, fontWeight: '600' },
  condition: { color: '#cbd5e1', fontSize: 14, marginTop: 2 },
  temp: { color: 'white', fontSize: 28, fontWeight: '700' },
  footer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  meta: { color: '#94a3b8' },
});
