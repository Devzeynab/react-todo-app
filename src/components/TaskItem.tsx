/**
 * Task Item Component
 * Individual task display with edit, delete, and toggle functionality
 */

import React, { useState } from 'react';
import { Edit2, Trash2, GripVertical, Check, Circle } from 'lucide-react';
import { Task, TaskCategory } from '../types';
import { useTasks } from '../context/TaskContext';
import { TaskForm } from './TaskForm';

interface TaskItemProps {
  task: Task;
  isDragging?: boolean;
  dragHandleProps?: any;
}

/**
 * Individual task item component
 */
export const TaskItem: React.FC<TaskItemProps> = ({ task, isDragging, dragHandleProps }) => {
  const { toggleTaskStatus, deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  // Category badge colors
  const categoryColors: Record<TaskCategory, string> = {
    work: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    personal: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    important: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  // Priority badge colors
  const priorityColors = {
    low: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  };

  if (isEditing) {
    return <TaskForm editingTask={task} onClose={() => setIsEditing(false)} />;
  }

  return (
    <div
      className={`
        bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700
        transition-all duration-200 hover:shadow-md
        ${isDragging ? 'opacity-50 shadow-lg' : ''}
        ${task.status === 'completed' ? 'opacity-75' : ''}
      `}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <div {...dragHandleProps} className="drag-handle mt-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
          <GripVertical className="h-5 w-5" />
        </div>

        {/* Checkbox */}
        <button
          onClick={() => toggleTaskStatus(task.id)}
          className={`
            mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center
            transition-colors
            ${task.status === 'completed'
              ? 'bg-primary-600 border-primary-600 text-white'
              : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'
            }
          `}
        >
          {task.status === 'completed' && <Check className="h-3 w-3" />}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`
              font-medium text-gray-900 dark:text-white mb-1
              ${task.status === 'completed' ? 'line-through text-gray-500 dark:text-gray-400' : ''}
            `}
          >
            {task.title}
          </h3>
          
          {task.description && (
            <p
              className={`
                text-sm text-gray-600 dark:text-gray-400 mb-2
                ${task.status === 'completed' ? 'line-through' : ''}
              `}
            >
              {task.description}
            </p>
          )}

          {/* Badges */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className={`px-2 py-1 text-xs font-medium rounded ${categoryColors[task.category]}`}>
              {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
            </span>
            <span className={`px-2 py-1 text-xs font-medium rounded ${priorityColors[task.priority]}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
            title="Edit task"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                deleteTask(task.id);
              }
            }}
            className="p-2 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 transition-colors"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

