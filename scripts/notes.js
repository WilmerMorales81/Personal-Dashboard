/**
 * Quick Notes Module
 * Handles notes with autosave and character counting
 * 
 * TODO: Add markdown support for rich text formatting
 * TODO: Add multiple notes with titles
 * TODO: Add note export functionality
 * TODO: Add note search and filtering
 */

class NotesWidget {
    constructor() {
        this.textarea = document.getElementById('notesTextarea');
        this.counter = document.getElementById('notesCounter');
        this.saveTimeout = null;
        this.lastSavedContent = '';
        this.notes = [];
        this.currentNoteId = null;
        
        if (!this.textarea || !this.counter) {
            console.error('Notes elements not found');
            return;
        }
        
        this.init();
    }
    
    init() {
        // Load notes from localStorage
        this.loadNotes();
        
        // Set up event listeners
        this.textarea.addEventListener('input', () => {
            this.updateCounter();
            this.scheduleSave();
        });
        
        // Set up dropdown and button listeners
        const dropdown = document.getElementById('notesDropdown');
        const newNoteBtn = document.getElementById('newNoteBtn');
        const deleteNoteBtn = document.getElementById('deleteNoteBtn');
        
        if (dropdown) {
            dropdown.addEventListener('change', (e) => this.selectNote(e.target.value));
        }
        
        if (newNoteBtn) {
            newNoteBtn.addEventListener('click', () => this.createNewNote());
        }
        
        if (deleteNoteBtn) {
            deleteNoteBtn.addEventListener('click', () => this.deleteCurrentNote());
        }
        
        // Handle window unload to ensure last changes are saved
        window.addEventListener('beforeunload', () => {
            this.saveCurrentNote();
        });
        
        // Initial counter update
        this.updateCounter();
    }
    
    loadNotes() {
        try {
            const stored = localStorage.getItem('dashboard.notes');
            if (stored) {
                this.notes = JSON.parse(stored);
                if (!Array.isArray(this.notes)) {
                    this.notes = [];
                }
            }
            this.updateDropdown();
        } catch (error) {
            console.error('Error loading notes:', error);
            this.notes = [];
        }
    }
    
    saveNotes() {
        try {
            localStorage.setItem('dashboard.notes', JSON.stringify(this.notes));
            this.showSaveIndicator();
        } catch (error) {
            console.error('Error saving notes:', error);
            this.showSaveError();
        }
    }
    
    saveCurrentNote() {
        if (this.currentNoteId) {
            const content = this.textarea.value;
            const noteIndex = this.notes.findIndex(note => note.id === this.currentNoteId);
            
            if (noteIndex !== -1) {
                this.notes[noteIndex].content = content;
                this.notes[noteIndex].updatedAt = Date.now();
                this.saveNotes();
            }
        }
    }
    
    scheduleSave() {
        // Clear existing timeout
        if (this.saveTimeout) {
            clearTimeout(this.saveTimeout);
        }
        
        // Schedule new save after 300ms of inactivity
        this.saveTimeout = setTimeout(() => {
            this.saveCurrentNote();
        }, 300);
    }
    
    updateDropdown() {
        const dropdown = document.getElementById('notesDropdown');
        if (!dropdown) return;
        
        // Clear existing options except the first one
        dropdown.innerHTML = '<option value="">Select a note...</option>';
        
        // Add note options
        this.notes.forEach(note => {
            const option = document.createElement('option');
            option.value = note.id;
            option.textContent = note.title || `Note ${note.id.slice(-4)}`;
            dropdown.appendChild(option);
        });
    }
    
    createNewNote() {
        const newNote = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2),
            title: `Note ${this.notes.length + 1}`,
            content: '',
            createdAt: Date.now(),
            updatedAt: Date.now()
        };
        
        this.notes.unshift(newNote);
        this.saveNotes();
        this.updateDropdown();
        
        // Select the new note
        this.selectNote(newNote.id);
    }
    
    selectNote(noteId) {
        if (!noteId) {
            this.textarea.value = '';
            this.currentNoteId = null;
            this.updateCounter();
            document.getElementById('deleteNoteBtn').disabled = true;
            return;
        }
        
        const note = this.notes.find(n => n.id === noteId);
        if (note) {
            this.textarea.value = note.content;
            this.currentNoteId = noteId;
            this.updateCounter();
            document.getElementById('deleteNoteBtn').disabled = false;
        }
    }
    
    deleteCurrentNote() {
        if (!this.currentNoteId) return;
        
        if (confirm('Are you sure you want to delete this note?')) {
            this.notes = this.notes.filter(note => note.id !== this.currentNoteId);
            this.saveNotes();
            this.updateDropdown();
            this.selectNote('');
        }
    }
    
    updateCounter() {
        const length = this.textarea.value.length;
        const maxLength = 10000; // 10k character limit
        
        this.counter.textContent = `${length} character${length !== 1 ? 's' : ''}`;
        
        // Visual feedback for approaching limit
        if (length > maxLength * 0.9) {
            this.counter.style.color = 'var(--error-color)';
        } else if (length > maxLength * 0.75) {
            this.counter.style.color = 'var(--accent-color)';
        } else {
            this.counter.style.color = 'var(--text-secondary)';
        }
        
        // Disable textarea if over limit
        if (length >= maxLength) {
            this.textarea.disabled = true;
            this.counter.textContent = `Maximum ${maxLength} characters reached`;
        } else {
            this.textarea.disabled = false;
        }
    }
    
    showSaveIndicator() {
        // Add a subtle visual indicator that save occurred
        const originalColor = this.counter.style.color;
        this.counter.style.color = 'var(--accent-color)';
        
        setTimeout(() => {
            this.counter.style.color = originalColor;
        }, 500);
    }
    
    showSaveError() {
        // Show error indicator
        const originalText = this.counter.textContent;
        const originalColor = this.counter.style.color;
        
        this.counter.textContent = 'Save failed';
        this.counter.style.color = 'var(--error-color)';
        
        setTimeout(() => {
            this.counter.textContent = originalText;
            this.counter.style.color = originalColor;
        }, 2000);
    }
    
    // Public method to get current notes content
    getContent() {
        return this.textarea.value;
    }
    
    // Public method to set notes content
    setContent(content) {
        this.textarea.value = content || '';
        this.updateCounter();
        this.saveNotes();
    }
    
    // Public method to clear notes
    clearNotes() {
        this.setContent('');
    }
}

// Initialize notes widget when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new NotesWidget();
    });
} else {
    new NotesWidget();
}
