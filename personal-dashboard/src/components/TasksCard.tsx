import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Card from './Card';
import { Theme } from '../theme';
import { loadJSON, saveJSON } from '../storage';

type Task = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = 'tasks';

export default function TasksCard({ theme }: { theme: Theme }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draft, setDraft] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    loadJSON<Task[]>(STORAGE_KEY, []).then((stored) => {
      setTasks(stored);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) saveJSON(STORAGE_KEY, tasks);
  }, [tasks, loaded]);

  function addTask() {
    const text = draft.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now().toString(), text, done: false }]);
    setDraft('');
  }

  function toggleTask(id: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <Card title="Taken" theme={theme}>
      {tasks.length === 0 && (
        <Text style={{ color: theme.subtext }}>Nog geen taken, voeg er hieronder een toe.</Text>
      )}

      {tasks.map((task) => (
        <View key={task.id} style={styles.taskRow}>
          <Pressable onPress={() => toggleTask(task.id)} style={styles.taskTextWrap}>
            <Text
              style={[
                styles.taskText,
                { color: task.done ? theme.subtext : theme.text },
                task.done && styles.taskDone,
              ]}
            >
              {task.done ? '☑' : '☐'} {task.text}
            </Text>
          </Pressable>
          <Pressable onPress={() => removeTask(task.id)} hitSlop={8}>
            <Text style={{ color: theme.danger, fontSize: 16 }}>✕</Text>
          </Pressable>
        </View>
      ))}

      <View style={[styles.addRow, { borderTopColor: theme.border }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Nieuwe taak..."
          placeholderTextColor={theme.subtext}
          style={[styles.input, { color: theme.text }]}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <Pressable onPress={addTask}>
          <Text style={{ color: theme.accent, fontWeight: '700', fontSize: 16 }}>+</Text>
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  taskTextWrap: {
    flex: 1,
  },
  taskText: {
    fontSize: 15,
  },
  taskDone: {
    textDecorationLine: 'line-through',
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 4,
  },
});
