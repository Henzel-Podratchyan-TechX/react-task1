import React, { useState } from 'react';

const TaskForm = ({ onAddTask }) => {
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            onAddTask(title, priority);
            setTitle('');
            setPriority('medium');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <div className="form-row">
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a new task..."
                    className="task-input"
                    autoFocus
                />

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="priority-select"
                >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                </select>

                <button
                    type="submit"
                    disabled={!title.trim()}
                    className="add-button"
                >
                    <span className="icon icon-plus"></span>
                    <span className="hidden-mobile">Add Task</span>
                </button>
            </div>
        </form>
    );
};

export default TaskForm;
