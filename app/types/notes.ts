export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

export interface Note {
    id: string;
    title: string;
    todos: Todo[];
    createdAt: Date;
    updatedAt: Date;
}

export interface NoteUpdateData {
    title?: string;
    todos?: Todo[];
}

export interface TodoUpdateData {
    text?: string;
    completed?: boolean;
}
