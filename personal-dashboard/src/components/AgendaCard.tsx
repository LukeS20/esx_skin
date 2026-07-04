import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Card from './Card';
import { Theme } from '../theme';
import { loadJSON, saveJSON } from '../storage';

type Appointment = {
  id: string;
  title: string;
  when: string;
};

const STORAGE_KEY = 'agenda';

export default function AgendaCard({ theme }: { theme: Theme }) {
  const [items, setItems] = useState<Appointment[]>([]);
  const [title, setTitle] = useState('');
  const [when, setWhen] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadJSON<Appointment[]>(STORAGE_KEY, []).then((stored) => {
      setItems(stored);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveJSON(STORAGE_KEY, items);
  }, [items, loaded]);

  function addItem() {
    if (!title.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), title: title.trim(), when: when.trim() },
    ]);
    setTitle('');
    setWhen('');
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <Card title="Agenda" theme={theme}>
      {items.length === 0 && (
        <Text style={{ color: theme.subtext }}>Nog geen afspraken.</Text>
      )}

      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <View style={styles.textWrap}>
            <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
            {!!item.when && <Text style={{ color: theme.subtext }}>{item.when}</Text>}
          </View>
          <Pressable onPress={() => removeItem(item.id)} hitSlop={8}>
            <Text style={{ color: theme.danger, fontSize: 16 }}>✕</Text>
          </Pressable>
        </View>
      ))}

      <View style={[styles.addSection, { borderTopColor: theme.border }]}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Afspraak..."
          placeholderTextColor={theme.subtext}
          style={[styles.input, { color: theme.text }]}
          returnKeyType="next"
        />
        <View style={styles.addRow}>
          <TextInput
            value={when}
            onChangeText={setWhen}
            placeholder="Wanneer (bv. vandaag 15:00)"
            placeholderTextColor={theme.subtext}
            style={[styles.input, styles.whenInput, { color: theme.text }]}
            onSubmitEditing={addItem}
            returnKeyType="done"
          />
          <Pressable onPress={addItem}>
            <Text style={{ color: theme.accent, fontWeight: '700', fontSize: 16 }}>+</Text>
          </Pressable>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
  addSection: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  input: {
    fontSize: 15,
    paddingVertical: 4,
  },
  whenInput: {
    flex: 1,
  },
});
