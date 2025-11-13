import { defineStore } from "pinia";
import type { Todo, Note, NoteUpdateData, TodoUpdateData } from "~/types/notes";

export const DEFAULT_NOTE_TITLE = "Новая заметка";

export const useNotesStore = defineStore("notes", {
    state: () => ({
        notes: [] as Note[],
    }),

    persist: {
        storage: localStorage,
    },

    getters: {
        allNotes: (state) => state.notes,

        getNoteById: (state) => (id: string) => {
            return state.notes.find((note) => note.id === id);
        },

        notesCount: (state) => state.notes.length,
    },

    actions: {
        generateId(): string {
            return Date.now().toString(36) + Math.random().toString(36).substring(2);
        },

        addNote(title: string = DEFAULT_NOTE_TITLE): string {
            const newNote: Note = {
                id: this.generateId(),
                title,
                todos: [],
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            this.notes.unshift(newNote);
            return newNote.id;
        },

        addNoteWithId(id: string, title: string = DEFAULT_NOTE_TITLE) {
            const newNote: Note = {
                id,
                title,
                todos: [],
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            this.notes.unshift(newNote);
        },

        updateNote(id: string, updatedNote: NoteUpdateData) {
            const note = this.notes.find((note) => note.id === id);
            if (note) {
                if (updatedNote.title !== undefined) {
                    note.title = updatedNote.title;
                }
                if (updatedNote.todos !== undefined) {
                    note.todos = updatedNote.todos;
                }
                note.updatedAt = new Date();
            }
        },

        deleteNote(id: string) {
            const index = this.notes.findIndex((note) => note.id === id);
            if (index !== -1) {
                this.notes.splice(index, 1);
            }
        },

        addTodo(noteId: string, text: string) {
            const note = this.getNoteById(noteId);
            if (note) {
                const newTodo: Todo = {
                    id: this.generateId(),
                    text,
                    completed: false,
                };
                note.todos.push(newTodo);
                note.updatedAt = new Date();
            }
        },

        removeTodo(noteId: string, todoId: string) {
            const note = this.getNoteById(noteId);
            if (note) {
                const index = note.todos.findIndex((todo) => todo.id === todoId);
                if (index !== -1) {
                    note.todos.splice(index, 1);
                    note.updatedAt = new Date();
                }
            }
        },

        updateTodo(noteId: string, todoId: string, updates: TodoUpdateData) {
            const note = this.getNoteById(noteId);
            if (note) {
                const todo = note.todos.find((t) => t.id === todoId);
                if (todo) {
                    if (updates.text !== undefined) {
                        todo.text = updates.text;
                    }
                    if (updates.completed !== undefined) {
                        todo.completed = updates.completed;
                    }
                    note.updatedAt = new Date();
                }
            }
        },

        toggleTodo(noteId: string, todoId: string) {
            const note = this.getNoteById(noteId);
            if (note) {
                const todo = note.todos.find((t) => t.id === todoId);
                if (todo) {
                    todo.completed = !todo.completed;
                    note.updatedAt = new Date();
                }
            }
        },
    },
});
