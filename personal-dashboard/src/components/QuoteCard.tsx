import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import Card from './Card';
import { Theme } from '../theme';
import { quoteOfTheDay } from '../quotes';

export default function QuoteCard({ theme }: { theme: Theme }) {
  const quote = useMemo(() => quoteOfTheDay(), []);

  return (
    <Card title="Quote van de dag" theme={theme}>
      <Text style={[styles.quote, { color: theme.text }]}>“{quote}”</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  quote: {
    fontSize: 17,
    fontStyle: 'italic',
    lineHeight: 24,
  },
});
