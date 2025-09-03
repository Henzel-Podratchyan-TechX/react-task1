import React from 'react';

const ThemeToggle = ({ theme, onToggle }) => {
    return (
        <button
            onClick={onToggle}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <span className={`icon ${theme === 'light' ? 'icon-moon' : 'icon-sun'}`}></span>
        </button>
    );
};

export default ThemeToggle;
