import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useTasks } from '../src/store';

export default function TaskListScreen({ navigation }) {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const remaining = tasks.filter((task) => !task.done).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Tasks</Text>
          <Text style={styles.summary}>
            {tasks.length === 0
              ? 'Nothing here yet'
              : `${remaining} of ${tasks.length} remaining`}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddTask')}>
          <Text style={styles.addButtonText}>+ New</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={tasks.length === 0 && styles.emptyContainer}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptyText}>Tap “+ New” to add your first task.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => toggleTask(item.id)}
              accessibilityLabel={item.done ? 'Mark task not done' : 'Mark task done'}>
              <Text style={styles.checkboxText}>{item.done ? '✓' : ''}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.rowBody}
              onPress={() => navigation.navigate('TaskDetail', { id: item.id })}>
              <Text style={[styles.rowTitle, item.done && styles.done]}>{item.title}</Text>
              {item.due ? <Text style={styles.rowMeta}>Due {item.due}</Text> : null}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteTask(item.id)} accessibilityLabel="Delete task">
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 20, paddingTop: 64 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: { fontSize: 32, fontWeight: '700', color: '#11181C' },
  summary: { fontSize: 14, color: '#687076', marginTop: 2 },
  addButton: {
    backgroundColor: '#0a7ea4',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  addButtonText: { color: '#fff', fontWeight: '700' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#d0d7de',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#0a7ea4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxText: { color: '#0a7ea4', fontWeight: '700' },
  rowBody: { flex: 1 },
  rowTitle: { fontSize: 16, color: '#11181C' },
  done: { textDecorationLine: 'line-through', color: '#8a9199' },
  rowMeta: { fontSize: 12, color: '#687076', marginTop: 2 },
  delete: { color: '#c0392b', fontWeight: '600' },
  empty: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#11181C', marginBottom: 6 },
  emptyText: { color: '#687076', textAlign: 'center' },
  emptyContainer: { flexGrow: 1 },
});
