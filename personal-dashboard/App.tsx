import React from 'react';
import { ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { darkTheme, lightTheme } from './src/theme';
import QuoteCard from './src/components/QuoteCard';
import WeatherCard from './src/components/WeatherCard';
import TasksCard from './src/components/TasksCard';
import AgendaCard from './src/components/AgendaCard';

function greeting(hour: number): string {
  if (hour < 6) return 'Goedenacht';
  if (hour < 12) return 'Goedemorgen';
  if (hour < 18) return 'Goedemiddag';
  return 'Goedenavond';
}

export default function App() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? darkTheme : lightTheme;
  const now = new Date();
  const dateLabel = now.toLocaleDateString('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.greeting, { color: theme.text }]}>{greeting(now.getHours())}</Text>
        <Text style={[styles.date, { color: theme.subtext }]}>{dateLabel}</Text>

        <QuoteCard theme={theme} />
        <WeatherCard theme={theme} />
        <AgendaCard theme={theme} />
        <TasksCard theme={theme} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingTop: 64,
    paddingHorizontal: 18,
    paddingBottom: 40,
  },
  greeting: {
    fontSize: 30,
    fontWeight: '700',
  },
  date: {
    fontSize: 15,
    marginBottom: 20,
    textTransform: 'capitalize',
  },
});
