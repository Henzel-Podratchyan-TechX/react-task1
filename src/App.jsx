import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import TaskFilter from './components/TaskFilter.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

const LOCAL_STORAGE_KEYS = {
    TASKS: 'todo-app-tasks',
    THEME: 'todo-app-theme'
};

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const savedTasks = localStorage.getItem(LOCAL_STORAGE_KEYS.TASKS);
        if (savedTasks) {
            try {
                const parsedTasks = JSON.parse(savedTasks).map(task => ({
                    ...task,
                    createdAt: new Date(task.createdAt),
                    updatedAt: new Date(task.updatedAt)
                }));
                setTasks(parsedTasks);
            } catch (error) {
                console.error('Error loading tasks from localStorage:', error);
            }
        }

        // Load theme
        const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEYS.THEME);
        if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
            setTheme(savedTheme);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setTheme(prefersDark ? 'dark' : 'light');
        }
    }, []);

    useEffect(() => {
        if (theme === 'dark') {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
        localStorage.setItem(LOCAL_STORAGE_KEYS.THEME, theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (title, priority = 'medium') => {
        const newTask = {
            id: crypto.randomUUID(),
            title: title.trim(),
            completed: false,
            priority,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        setTasks(prev => [newTask, ...prev]);
    };

    const updateTask = (id, updates) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, ...updates, updatedAt: new Date() }
                    : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    const toggleTaskCompletion = (id) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed, updatedAt: new Date() }
                    : task
            )
        );
    };

    const clearCompletedTasks = () => {
        setTasks(prev => prev.filter(task => !task.completed));
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const filteredTasks = tasks.filter(task => {
        switch (filter) {
            case 'completed':
                return task.completed;
            case 'pending':
                return !task.completed;
            default:
                return true;
        }
    });

    const taskCounts = {
        all: tasks.length,
        completed: tasks.filter(task => task.completed).length,
        pending: tasks.filter(task => !task.completed).length
    };

    return (
        <div className="container">
            <div className="header">
                <div className="logo">
                    <div className="logo-icon">✓</div>
                    <h1 className="logo-text">TaskFlow</h1>
                </div>
                <ThemeToggle theme={theme} onToggle={toggleTheme} />
            </div>

            <TaskForm onAddTask={addTask} />

            <TaskFilter
                currentFilter={filter}
                onFilterChange={setFilter}
                taskCounts={taskCounts}
            />

            <TaskList
                tasks={filteredTasks}
                onUpdate={updateTask}
                onDelete={deleteTask}
                onToggleComplete={toggleTaskCompletion}
                onClearCompleted={clearCompletedTasks}
                hasCompletedTasks={taskCounts.completed > 0}
            />

            {filteredTasks.length === 0 && (
                <div className="empty-state">
                    <div className="empty-icon">📝</div>
                    <p className="empty-text">
                        {filter === 'completed' && taskCounts.completed === 0
                            ? 'No completed tasks yet'
                            : filter === 'pending' && taskCounts.pending === 0
                                ? 'All tasks completed! 🎉'
                                : taskCounts.all === 0
                                    ? 'No tasks yet. Add one above to get started!'
                                    : 'No tasks match your filter'}
                    </p>
                </div>
            )}
        </div>
    );
}

export default App;
