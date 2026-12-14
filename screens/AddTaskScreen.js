import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

import { useTasks } from '../src/store';

export default function AddTaskScreen({ navigation }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [due, setDue] = useState('');

  const canSave = title.trim().length > 0;

  const save = () => {
    if (!canSave) return;
    addTask({ title, notes, due });
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="What needs doing?"
        value={title}
        onChangeText={setTitle}
        autoFocus
      />

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Optional details"
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <Text style={styles.label}>Due date</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        value={due}
        onChangeText={setDue}
      />

      <TouchableOpacity
        style={[styles.button, !canSave && styles.buttonDisabled]}
        disabled={!canSave}
        onPress={save}>
        <Text style={styles.buttonText}>Save task</Text>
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
  buttonDisabled: { opacity: 0.4 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
