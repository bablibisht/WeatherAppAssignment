import { Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';

export type Coordinates = { latitude: number; longitude: number };

export async function requestLocationPermission(): Promise<boolean> {
  const perm = Platform.select({
    ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
    android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
  })!;

  const status = await check(perm);
  if (status === RESULTS.GRANTED) return true;

  const req = await request(perm);
  if (req === RESULTS.GRANTED) return true;

  if (req === RESULTS.BLOCKED) {
    // optional: prompt to open settings
    openSettings().catch(() => {});
  }
  return false;
}

export function getCurrentPosition(): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      pos =>
        resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        }),
      error => reject(error),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  });
}
