import React, { useEffect, useState, useCallback } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import Card from './Card';
import { Theme } from '../theme';
import { describeWeatherCode } from '../weatherCodes';

type WeatherData = {
  temperature: number;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  place: string;
};

type Status = 'loading' | 'denied' | 'error' | 'ready';

export default function WeatherCard({ theme }: { theme: Theme }) {
  const [status, setStatus] = useState<Status>('loading');
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const { status: permStatus } = await Location.requestForegroundPermissionsAsync();
      if (permStatus !== 'granted') {
        setStatus('denied');
        return;
      }

      const position = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = position.coords;

      const places = await Location.reverseGeocodeAsync({ latitude, longitude });
      const place = places[0]?.city ?? places[0]?.subregion ?? 'Jouw locatie';

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
      const response = await fetch(url);
      const json = await response.json();

      setWeather({
        temperature: Math.round(json.current.temperature_2m),
        weatherCode: json.current.weather_code,
        tempMax: Math.round(json.daily.temperature_2m_max[0]),
        tempMin: Math.round(json.daily.temperature_2m_min[0]),
        place,
      });
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Card title="Weer" theme={theme}>
      {status === 'loading' && <ActivityIndicator color={theme.accent} />}

      {status === 'denied' && (
        <View>
          <Text style={{ color: theme.subtext }}>
            Locatietoegang nodig om het weer te tonen.
          </Text>
          <Pressable onPress={load} style={styles.retryButton}>
            <Text style={{ color: theme.accent, fontWeight: '600' }}>Opnieuw proberen</Text>
          </Pressable>
        </View>
      )}

      {status === 'error' && (
        <View>
          <Text style={{ color: theme.subtext }}>Kon het weer niet ophalen.</Text>
          <Pressable onPress={load} style={styles.retryButton}>
            <Text style={{ color: theme.accent, fontWeight: '600' }}>Opnieuw proberen</Text>
          </Pressable>
        </View>
      )}

      {status === 'ready' && weather && (
        <View style={styles.row}>
          <Text style={styles.emoji}>{describeWeatherCode(weather.weatherCode).emoji}</Text>
          <View style={styles.info}>
            <Text style={[styles.temp, { color: theme.text }]}>{weather.temperature}°</Text>
            <Text style={{ color: theme.subtext }}>
              {describeWeatherCode(weather.weatherCode).label} · {weather.place}
            </Text>
            <Text style={{ color: theme.subtext }}>
              H: {weather.tempMax}° L: {weather.tempMin}°
            </Text>
          </View>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 40,
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  temp: {
    fontSize: 28,
    fontWeight: '700',
  },
  retryButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
});
