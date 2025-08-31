/**
 * Todo List Module
 * Handles todo CRUD operations with localStorage persistence
 * 
 * TODO: Add drag and drop reordering functionality
 * TODO: Add todo categories/tags
 * TODO: Add due dates and reminders
 * TODO: Add todo search and filtering
 */

class TodoWidget {
    constructor() {
        this.todos = [];
        this.todoInput = document.getElementById('todoInput');
        this.addTodoBtn = document.getElementById('addTodoBtn');
        this.todoList = document.getElementById('todoList');
        this.todoStats = document.getElementById('todoStats');
        
        if (!this.todoInput || !this.addTodoBtn || !this.todoList || !this.todoStats) {
            console.error('Todo elements not found');
            return;
        }
        
        this.init();
    }
    
    init() {
        // Load todos from localStorage
        this.loadTodos();
        
        // Set up event listeners
        this.addTodoBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
        
        // Initial render
        this.renderTodos();
        this.updateStats();
    }
    
    loadTodos() {
        try {
            const stored = localStorage.getItem('dashboard.todos');
            this.todos = stored ? JSON.parse(stored) : [];
            
            // Validate stored data
            if (!Array.isArray(this.todos)) {
                this.todos = [];
            }
            
            // Ensure each todo has required properties
            this.todos = this.todos.map(todo => ({
                id: todo.id || this.generateId(),
                text: todo.text || '',
                completed: Boolean(todo.completed),
                createdAt: todo.createdAt || Date.now()
            }));
        } catch (error) {
            console.error('Error loading todos:', error);
            this.todos = [];
        }
    }
    
    saveTodos() {
        try {
            localStorage.setItem('dashboard.todos', JSON.stringify(this.todos));
        } catch (error) {
            console.error('Error saving todos:', error);
        }
    }
    
    addTodo() {
        const text = this.todoInput.value.trim();
        
        if (!text) {
            this.todoInput.focus();
            return;
        }
        
        const todo = {
            id: this.generateId(),
            text: text,
            completed: false,
            createdAt: Date.now()
        };
        
        this.todos.unshift(todo); // Add to beginning of array
        this.saveTodos();
        this.renderTodos();
        this.updateStats();
        
        // Clear input and focus
        this.todoInput.value = '';
        this.todoInput.focus();
    }
    
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.renderTodos();
            this.updateStats();
        }
    }
    
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.renderTodos();
        this.updateStats();
    }
    
    renderTodos() {
        if (this.todos.length === 0) {
            this.todoList.innerHTML = '<li class="todo-empty">No tasks yet. Add one above!</li>';
            return;
        }
        
        this.todoList.innerHTML = this.todos.map(todo => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    aria-label="Mark task as ${todo.completed ? 'incomplete' : 'complete'}"
                >
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button 
                    class="todo-delete" 
                    aria-label="Delete task"
                    title="Delete task"
                >×</button>
            </li>
        `).join('');
        
        // Add event listeners to todo items
        this.todoList.querySelectorAll('.todo-item').forEach(item => {
            const id = item.dataset.id;
            const checkbox = item.querySelector('.todo-checkbox');
            const deleteBtn = item.querySelector('.todo-delete');
            
            checkbox.addEventListener('change', () => this.toggleTodo(id));
            deleteBtn.addEventListener('click', () => this.deleteTodo(id));
        });
    }
    
    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        
        this.todoStats.textContent = `${total} total, ${completed} completed`;
        
        // Update add button state
        this.addTodoBtn.disabled = false;
    }
    
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize todo widget when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new TodoWidget();
    });
} else {
    new TodoWidget();
}
