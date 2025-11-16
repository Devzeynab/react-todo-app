/**
 * Main App Component
 * Root component with TaskProvider and main layout
 */

import React, { useState } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { TaskProvider, useTasks } from './context/TaskContext';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { FilterBar } from './components/FilterBar';
import { ThemeToggle } from './components/ThemeToggle';
import { FilterOptions } from './types';
import { CheckSquare } from 'lucide-react';

/**
 * Main dashboard component
 */
const Dashboard: React.FC = () => {
  const { tasks, reorderTasks } = useTasks();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    category: 'all',
    status: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
  });

  // Count statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    pending: tasks.filter((t) => t.status === 'pending').length,
  };

  // Handle drag end
  const onDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    if (result.destination.index === result.source.index) {
      return;
    }

    // Get filtered task IDs for proper reordering
    let filtered = [...tasks];

    if (filterOptions.category !== 'all') {
      filtered = filtered.filter((task) => task.category === filterOptions.category);
    }

    if (filterOptions.status !== 'all') {
      filtered = filtered.filter((task) => task.status === filterOptions.status);
    }

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (filterOptions.sortBy) {
        case 'date':
          comparison = a.createdAt - b.createdAt;
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
      }
      return filterOptions.sortOrder === 'asc' ? comparison : -comparison;
    });

    const filteredTaskIds = filtered.map((t) => t.id);

    reorderTasks(
      result.draggableId,
      result.destination.index,
      result.source.index,
      filteredTaskIds
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckSquare className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Advanced Todo Planner
              </h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pending}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.completed}</p>
          </div>
        </div>

        {/* Task Form Toggle */}
        {showTaskForm ? (
          <TaskForm onClose={() => setShowTaskForm(false)} />
        ) : (
          <button
            onClick={() => setShowTaskForm(true)}
            className="w-full mb-6 bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            Add New Task
          </button>
        )}

        {/* Filter Bar */}
        <FilterBar filterOptions={filterOptions} onFilterChange={setFilterOptions} />

        {/* Task List */}
        <DragDropContext onDragEnd={onDragEnd}>
          <TaskList tasks={tasks} filterOptions={filterOptions} />
        </DragDropContext>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>Built with React, TypeScript, and Tailwind CSS</p>
        <p className="mt-1">Tasks are saved locally in your browser</p>
      </footer>
    </div>
  );
};

/**
 * Root App component with providers
 */
function App() {
  return (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );
}

export default App;

