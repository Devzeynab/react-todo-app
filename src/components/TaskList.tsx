/**
 * Task List Component
 * Displays all tasks with drag and drop functionality
 */

import React from 'react';
import { Droppable, Draggable } from 'react-beautiful-dnd';
import { Task } from '../types';
import { TaskItem } from './TaskItem';
import { FilterOptions } from '../types';

interface TaskListProps {
  tasks: Task[];
  filterOptions: FilterOptions;
}

/**
 * Task list component with drag and drop support
 * Note: Drag and drop works on the filtered/sorted list
 */
export const TaskList: React.FC<TaskListProps> = ({ tasks, filterOptions }) => {
  // Filter and sort tasks
  const filteredTasks = React.useMemo(() => {
    let filtered = [...tasks];

    // Filter by category
    if (filterOptions.category !== 'all') {
      filtered = filtered.filter((task) => task.category === filterOptions.category);
    }

    // Filter by status
    if (filterOptions.status !== 'all') {
      filtered = filtered.filter((task) => task.status === filterOptions.status);
    }

    // Sort tasks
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

    return filtered;
  }, [tasks, filterOptions]);

  // Check if drag and drop should be disabled (when filters are active)
  const isFiltered = filterOptions.category !== 'all' || filterOptions.status !== 'all';

  if (filteredTasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400 text-lg">No tasks found</p>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
          {tasks.length === 0
            ? 'Create your first task to get started!'
            : 'Try adjusting your filters'}
        </p>
      </div>
    );
  }

  return (
    <Droppable droppableId="task-list">
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`
            space-y-3 min-h-[200px]
            ${snapshot.isDraggingOver ? 'bg-primary-50 dark:bg-primary-900/20 rounded-lg p-2' : ''}
          `}
        >
          {filteredTasks.map((task, index) => (
            <Draggable key={task.id} draggableId={task.id} index={index}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.draggableProps}
                  style={{
                    ...provided.draggableProps.style,
                  }}
                >
                  <TaskItem
                    task={task}
                    isDragging={snapshot.isDragging}
                    dragHandleProps={provided.dragHandleProps}
                  />
                </div>
              )}
            </Draggable>
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};

