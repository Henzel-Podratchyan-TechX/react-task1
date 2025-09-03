import React from 'react';
import TaskItem from './TaskItem.jsx';

const TaskList = ({
                      tasks,
                      onUpdate,
                      onDelete,
                      onToggleComplete,
                      onClearCompleted,
                      hasCompletedTasks
                  }) => {
    return (
        <div className="task-list">
            {hasCompletedTasks && (
                <div className="clear-completed">
                    <button
                        onClick={onClearCompleted}
                        className="clear-button"
                    >
                        <span className="icon icon-trash"></span>
                        Clear Completed
                    </button>
                </div>
            )}

            <div className="tasks-container">
                {tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                        onToggleComplete={onToggleComplete}
                    />
                ))}
            </div>
        </div>
    );
};

export default TaskList;
