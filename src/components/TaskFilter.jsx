import React from 'react';

const TaskFilter = ({ currentFilter, onFilterChange, taskCounts }) => {
    const filters = [
        { key: 'all', label: 'All Tasks', count: taskCounts.all },
        { key: 'pending', label: 'Pending', count: taskCounts.pending },
        { key: 'completed', label: 'Completed', count: taskCounts.completed }
    ];

    return (
        <div className="task-filters">
            {filters.map(({ key, label, count }) => (
                <button
                    key={key}
                    onClick={() => onFilterChange(key)}
                    className={`filter-button ${currentFilter === key ? 'active' : ''}`}
                >
                    {label}
                    <span className="filter-count">{count}</span>
                </button>
            ))}
        </div>
    );
};

export default TaskFilter;
