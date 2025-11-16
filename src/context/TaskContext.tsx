/**
 * Task Context Provider
 * Manages global task state and operations using React Context API
 */

import React, { createContext, useState, useEffect, useCallback } from 'react';
import { Task, TaskContextType } from '../types';
import { saveTasksToStorage, loadTasksFromStorage } from '../utils/storage';

// Create the context
export const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: React.ReactNode;
}

/**
 * Task Provider component
 * Provides task management functionality to all child components
 */
export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  // Load tasks from localStorage on mount
  const [tasks, setTasks] = useState<Task[]>(() => loadTasksFromStorage());

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  /**
   * Add a new task
   */
  const addTask = useCallback((taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = Date.now();
    const newTask: Task = {
      ...taskData,
      id: `task-${now}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }, []);

  /**
   * Update an existing task
   */
  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt: Date.now() }
          : task
      )
    );
  }, []);

  /**
   * Delete a task
   */
  const deleteTask = useCallback((id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }, []);

  /**
   * Toggle task status between pending and completed
   */
  const toggleTaskStatus = useCallback((id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'completed' ? 'pending' : 'completed',
              updatedAt: Date.now(),
            }
          : task
      )
    );
  }, []);

  /**
   * Reorder tasks (for drag and drop)
   * Takes task IDs instead of indices to work with filtered lists
   */
  const reorderTasks = useCallback((draggableId: string, destinationIndex: number, sourceIndex: number, filteredTaskIds: string[]) => {
    setTasks((prevTasks) => {
      // If using filtered list, reorder based on task IDs
      if (filteredTaskIds.length > 0) {
        const result = Array.from(prevTasks);
        const sourceTask = result.find((t) => t.id === draggableId);
        if (!sourceTask) return prevTasks;

        // Remove from old position
        const oldIndex = result.findIndex((t) => t.id === draggableId);
        if (oldIndex === -1) return prevTasks;
        result.splice(oldIndex, 1);

        // Insert at new position in filtered list
        const newTaskId = filteredTaskIds[destinationIndex];
        const newIndex = result.findIndex((t) => t.id === newTaskId);
        if (newIndex === -1) {
          result.push(sourceTask);
        } else {
          result.splice(newIndex, 0, sourceTask);
        }

        return result;
      }

      // Fallback to index-based reordering for unfiltered lists
      const result = Array.from(prevTasks);
      const [removed] = result.splice(sourceIndex, 1);
      result.splice(destinationIndex, 0, removed);
      return result;
    });
  }, []);

  const value: TaskContextType = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    reorderTasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

/**
 * Custom hook to use TaskContext
 */
export const useTasks = (): TaskContextType => {
  const context = React.useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

