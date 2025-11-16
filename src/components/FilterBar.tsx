/**
 * Filter Bar Component
 * Provides filtering and sorting options for tasks
 */

import React from 'react';
import { Filter, SortAsc, SortDesc } from 'lucide-react';
import { FilterOptions, TaskCategory, TaskStatus } from '../types';

interface FilterBarProps {
  filterOptions: FilterOptions;
  onFilterChange: (options: FilterOptions) => void;
}

/**
 * Filter bar component for filtering and sorting tasks
 */
export const FilterBar: React.FC<FilterBarProps> = ({ filterOptions, onFilterChange }) => {
  const handleCategoryChange = (category: TaskCategory | 'all') => {
    onFilterChange({ ...filterOptions, category });
  };

  const handleStatusChange = (status: TaskStatus | 'all') => {
    onFilterChange({ ...filterOptions, status });
  };

  const handleSortByChange = (sortBy: 'date' | 'priority' | 'title') => {
    onFilterChange({ ...filterOptions, sortBy });
  };

  const toggleSortOrder = () => {
    onFilterChange({
      ...filterOptions,
      sortOrder: filterOptions.sortOrder === 'asc' ? 'desc' : 'asc',
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        {/* Filter Label */}
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <Filter className="h-5 w-5" />
          <span className="font-medium">Filters:</span>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 dark:text-gray-400">Category:</label>
          <select
            value={filterOptions.category}
            onChange={(e) => handleCategoryChange(e.target.value as TaskCategory | 'all')}
            className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="all">All</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="important">Important</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 dark:text-gray-400">Status:</label>
          <select
            value={filterOptions.status}
            onChange={(e) => handleStatusChange(e.target.value as TaskStatus | 'all')}
            className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Sort By */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 dark:text-gray-400">Sort by:</label>
          <select
            value={filterOptions.sortBy}
            onChange={(e) => handleSortByChange(e.target.value as 'date' | 'priority' | 'title')}
            className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="date">Date</option>
            <option value="priority">Priority</option>
            <option value="title">Title</option>
          </select>
        </div>

        {/* Sort Order Toggle */}
        <button
          onClick={toggleSortOrder}
          className="flex items-center gap-1 px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors text-sm"
          title={`Sort ${filterOptions.sortOrder === 'asc' ? 'Ascending' : 'Descending'}`}
        >
          {filterOptions.sortOrder === 'asc' ? (
            <SortAsc className="h-4 w-4" />
          ) : (
            <SortDesc className="h-4 w-4" />
          )}
          <span className="hidden sm:inline">
            {filterOptions.sortOrder === 'asc' ? 'Ascending' : 'Descending'}
          </span>
        </button>
      </div>
    </div>
  );
};

