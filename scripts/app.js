/**
 * Main Application Module
 * Bootstraps all dashboard components and handles core functionality
 * 
 * TODO: Add keyboard shortcuts for common actions
 * TODO: Add offline support with service worker
 * TODO: Add data export/import functionality
 * TODO: Add customizable widget layouts
 */

class DashboardApp {
    constructor() {
        this.timeElement = document.getElementById('time');
        this.dateElement = document.getElementById('date');
        this.themeToggle = document.getElementById('themeToggle');
        this.body = document.body;
        
        this.clockInterval = null;
        this.currentTheme = 'light';
        
        this.init();
    }
    
    init() {
        // Initialize theme system first to prevent flash
        this.initTheme();
        
        // Initialize clock
        this.initClock();
        
        // Set up theme toggle
        this.setupThemeToggle();
        
        // Mark app as loaded
        this.body.classList.add('theme-loaded');
        
        console.log('Dashboard initialized successfully');
    }
    
    initTheme() {
        // Get saved theme or detect system preference
        const savedTheme = localStorage.getItem('dashboard.theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme) {
            this.currentTheme = savedTheme;
        } else if (systemPrefersDark) {
            this.currentTheme = 'dark';
        }
        
        this.applyTheme(this.currentTheme);
    }
    
    applyTheme(theme) {
        this.currentTheme = theme;
        
        // Update body data attribute
        this.body.setAttribute('data-theme', theme);
        
        // Update theme toggle button
        if (this.themeToggle) {
            this.themeToggle.setAttribute('data-theme', theme);
            const icon = this.themeToggle.querySelector('.theme-icon');
            if (icon) {
                icon.textContent = theme === 'dark' ? '☀️' : '🌙';
            }
        }
        
        // Save preference
        localStorage.setItem('dashboard.theme', theme);
    }
    
    setupThemeToggle() {
        if (!this.themeToggle) return;
        
        this.themeToggle.addEventListener('click', () => {
            const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
            this.applyTheme(newTheme);
        });
        
        // Add keyboard shortcut (Ctrl/Cmd + T)
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 't') {
                e.preventDefault();
                const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
                this.applyTheme(newTheme);
            }
        });
    }
    
    initClock() {
        // Update immediately
        this.updateClock();
        
        // Update every second
        this.clockInterval = setInterval(() => {
            this.updateClock();
        }, 1000);
    }
    
    updateClock() {
        const now = new Date();
        
        // Format time (12-hour with AM/PM)
        const timeString = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        
        // Format date (Month Day, Year)
        const dateString = now.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
        
        // Update DOM elements
        if (this.timeElement) {
            this.timeElement.textContent = timeString;
        }
        
        if (this.dateElement) {
            this.dateElement.textContent = dateString;
        }
    }
    
    // Cleanup method for potential future use
    destroy() {
        if (this.clockInterval) {
            clearInterval(this.clockInterval);
        }
    }
}

// Utility functions
const DashboardUtils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function for performance optimization
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Safe localStorage operations
    safeStorage: {
        get(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (error) {
                console.error(`Error reading from localStorage (${key}):`, error);
                return defaultValue;
            }
        },
        
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.error(`Error writing to localStorage (${key}):`, error);
                return false;
            }
        },
        
        remove(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                console.error(`Error removing from localStorage (${key}):`, error);
                return false;
            }
        }
    },
    
    // Error handling wrapper
    async safeAsync(operation, fallback = null) {
        try {
            return await operation();
        } catch (error) {
            console.error('Operation failed:', error);
            return fallback;
        }
    }
};

// Initialize dashboard when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.dashboardApp = new DashboardApp();
    });
} else {
    window.dashboardApp = new DashboardApp();
}

// Handle page visibility changes to pause/resume updates
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, could pause some updates here
        console.log('Dashboard hidden');
    } else {
        // Page is visible again, resume updates
        console.log('Dashboard visible');
    }
});

// Handle window resize for responsive behavior
window.addEventListener('resize', DashboardUtils.throttle(() => {
    // Handle any responsive layout adjustments here
    console.log('Window resized');
}, 250));

// Export for potential external use
window.DashboardUtils = DashboardUtils;
