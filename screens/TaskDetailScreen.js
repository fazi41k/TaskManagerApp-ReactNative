import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

import { useTasks } from '../src/store';

export default function TaskDetailScreen({ route, navigation }) {
  const { tasks, updateTask, toggleTask, deleteTask } = useTasks();
  const task = tasks.find((item) => item.id === route.params?.id);

  const [title, setTitle] = useState(task?.title ?? '');
  const [notes, setNotes] = useState(task?.notes ?? '');
  const [due, setDue] = useState(task?.due ?? '');

  if (!task) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.missing}>This task no longer exists.</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Back to list</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  const save = () => {
    updateTask(task.id, { title: title.trim() || task.title, notes: notes.trim(), due: due.trim() });
    navigation.goBack();
  };

  const remove = () => {
    deleteTask(task.id);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <Text style={styles.label}>Due date</Text>
      <TextInput style={styles.input} value={due} onChangeText={setDue} placeholder="YYYY-MM-DD" />

      <TouchableOpacity style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save changes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={() => toggleTask(task.id)}>
        <Text style={styles.secondaryButtonText}>
          {task.done ? 'Mark as not done' : 'Mark as done'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dangerButton} onPress={remove}>
        <Text style={styles.dangerButtonText}>Delete task</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#fff', flexGrow: 1 },
  label: { fontSize: 13, fontWeight: '700', color: '#687076', marginBottom: 6, marginTop: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#d0d7de',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#11181C',
  },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
  button: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#0a7ea4',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: { color: '#0a7ea4', fontWeight: '700', fontSize: 16 },
  dangerButton: { padding: 16, alignItems: 'center', marginTop: 12 },
  dangerButtonText: { color: '#c0392b', fontWeight: '700', fontSize: 16 },
  missing: { fontSize: 16, color: '#687076', marginBottom: 16, marginTop: 24 },
});
