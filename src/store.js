import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

/**
 * In-memory task store. Keeping it in context means every screen sees the same
 * list without adding a state manager or a backend for this demo app.
 */
const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  const addTask = useCallback(({ title, notes, due }) => {
    const task = {
      id: String(Date.now()),
      title: title.trim(),
      notes: (notes || '').trim(),
      due: due || '',
      done: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((current) => [task, ...current]);
    return task.id;
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }, []);

  const updateTask = useCallback((id, patch) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...patch } : task)));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  const value = useMemo(
    () => ({ tasks, addTask, toggleTask, updateTask, deleteTask }),
    [tasks, addTask, toggleTask, updateTask, deleteTask]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used inside a TaskProvider');
  }
  return context;
}
