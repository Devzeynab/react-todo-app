/**
 * Type definitions for the Todo Planner application
 */

// Task categories
export type TaskCategory = 'work' | 'personal' | 'important';

// Task status
export type TaskStatus = 'pending' | 'completed';

// Task priority levels
export type TaskPriority = 'low' | 'medium' | 'high';

// Main Task interface
export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: number;
  updatedAt: number;
  dueDate?: number;
}

// Filter options
export interface FilterOptions {
  category: TaskCategory | 'all';
  status: TaskStatus | 'all';
  sortBy: 'date' | 'priority' | 'title';
  sortOrder: 'asc' | 'desc';
}

// Task context type
export interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
  reorderTasks: (draggableId: string, destinationIndex: number, sourceIndex: number, filteredTaskIds: string[]) => void;
}

