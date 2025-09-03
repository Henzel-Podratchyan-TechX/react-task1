import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete, onToggleComplete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editPriority, setEditPriority] = useState(task.priority);

    const handleSaveEdit = () => {
        if (editTitle.trim()) {
            onUpdate(task.id, {
                title: editTitle.trim(),
                priority: editPriority
            });
            setIsEditing(false);
        }
    };

    const handleCancelEdit = () => {
        setEditTitle(task.title);
        setEditPriority(task.priority);
        setIsEditing(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSaveEdit();
        } else if (e.key === 'Escape') {
            handleCancelEdit();
        }
    };

    return (
        <div className={`task-item priority-${task.priority} animate-slide-up`}>
            <div className="task-content">
                <div className="task-left">
                    <button
                        onClick={() => onToggleComplete(task.id)}
                        className={`task-checkbox ${task.completed ? 'completed' : ''}`}
                        aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                    >
                        {task.completed && <span className="icon icon-check"></span>}
                    </button>

                    <div className="task-details">
                        {isEditing ? (
                            <div className="edit-form">
                                <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    onKeyDown={handleKeyPress}
                                    className="edit-input"
                                    autoFocus
                                />
                                <select
                                    value={editPriority}
                                    onChange={(e) => setEditPriority(e.target.value)}
                                    className="edit-select"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                        ) : (
                            <div>
                                <h3 className={`task-title ${task.completed ? 'completed' : ''}`}>
                                    {task.title}
                                </h3>
                                <span className={`task-priority ${task.priority}`}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
                </span>
                            </div>
                        )}
                    </div>
                </div>

                <div className={`task-actions ${isEditing ? 'editing' : ''}`}>
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleSaveEdit}
                                className="action-button save-button"
                                aria-label="Save changes"
                            >
                                <span className="icon icon-save"></span>
                            </button>
                            <button
                                onClick={handleCancelEdit}
                                className="action-button cancel-button"
                                aria-label="Cancel editing"
                            >
                                <span className="icon icon-cancel"></span>
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="action-button edit-button"
                                aria-label="Edit task"
                            >
                                <span className="icon icon-edit"></span>
                            </button>
                            <button
                                onClick={() => onDelete(task.id)}
                                className="action-button delete-button"
                                aria-label="Delete task"
                            >
                                <span className="icon icon-delete"></span>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaskItem;
