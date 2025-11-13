export const ERROR_MESSAGES = {
    EMPTY_TITLE: "Введите название заметки",
    EMPTY_TODOS: "Добавьте хотя бы одну задачу",
    EMPTY_TODO_TEXT: "Все задачи должны иметь текст",
} as const;

export const CONFIRM_TEXT = {
    CONFIRM_CANCEL: "Да, отменить",
    CONTINUE_EDITING: "Продолжить редактирование",
    DELETE_CONFIRM: "Удалить",
    CANCEL: "Отмена",

    DELETE_TITLE: "Удалить заметку",
    CANCEL_CREATE_TITLE: "Отменить создание заметки?",
    CANCEL_EDIT_TITLE: "Отменить изменения?",

    CANCEL_CREATE_MESSAGE: "Вы уверены, что хотите отменить создание заметки? Все введенные данные будут потеряны.",
    CANCEL_EDIT_MESSAGE: "У вас есть несохраненные изменения. Вы уверены, что хотите отменить?",
    DELETE_MESSAGE_PREFIX: "Вы уверены, что хотите удалить заметку ",
    DELETE_MESSAGE_DEFAULT: "Вы уверены, что хотите удалить заметку?",
} as const;
