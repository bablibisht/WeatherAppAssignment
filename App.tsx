import React from 'react';
import { StatusBar, View, RefreshControl, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import SkeletonCard from './src/components/SkeletonCard';
import WeatherCard from './src/components/WeatherCard';
import ErrorView from './src/components/ErrorView';
import { useWeather } from './src/hooks/useWeather';
import { OPENWEATHER_API_KEY } from './src/config';

export default function App() {
  const { loading, error, weather, refresh } = useWeather(OPENWEATHER_API_KEY);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: '#0b1220' }}
      edges={['top', 'left', 'right']}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} />
        }
        style={{ flex: 1 }}
      >
        <View style={{ paddingTop: 12 }}>
          {loading && <SkeletonCard />}
          {!loading && error && <ErrorView message={error} onRetry={refresh} />}
          {!loading && weather && <WeatherCard weather={weather} />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
