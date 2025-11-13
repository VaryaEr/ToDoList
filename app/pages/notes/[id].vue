<template>
  <div class="note-edit-page">
    <NotesNoteEditor ref="noteEditorRef" :note="currentNote" :is-new="isNewNote" @save="handleSave"
      @cancel="handleCancel" @delete="handleDelete" />

    <UiConfirmModal :show="showCancelConfirm" :title="cancelModalTitle" :message="cancelModalMessage"
      :confirm-text="CONFIRM_TEXT.CONFIRM_CANCEL" :cancel-text="CONFIRM_TEXT.CONTINUE_EDITING" @confirm="confirmCancel"
      @cancel="showCancelConfirm = false" />

    <UiConfirmModal :show="showDeleteConfirm" :title="CONFIRM_TEXT.DELETE_TITLE" :message="deleteMessage"
      :confirm-text="CONFIRM_TEXT.DELETE_CONFIRM" :cancel-text="CONFIRM_TEXT.CANCEL" confirm-variant="danger"
      @confirm="confirmDelete" @cancel="showDeleteConfirm = false" />
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types/notes'
import { CONFIRM_TEXT } from '~/constants/app'

const route = useRoute()
const router = useRouter()
const notesStore = useNotesStore()

const noteId = route.params.id as string
const noteEditorRef = ref<any>()

const noteExists = computed(() => !!notesStore.getNoteById(noteId))
const isNewNote = ref(!noteExists.value)

const currentNote = computed<Note>(() => {
  const existingNote = notesStore.getNoteById(noteId)
  if (existingNote) {
    isNewNote.value = false
    return existingNote
  }

  isNewNote.value = true
  return {
    id: noteId,
    title: 'Новая заметка',
    todos: [],
    createdAt: new Date(),
    updatedAt: new Date()
  }
})

const showCancelConfirm = ref(false)
const showDeleteConfirm = ref(false)

const cancelModalTitle = computed(() =>
  isNewNote.value ? CONFIRM_TEXT.CANCEL_CREATE_TITLE : CONFIRM_TEXT.CANCEL_EDIT_TITLE
)

const cancelModalMessage = computed(() =>
  isNewNote.value ? CONFIRM_TEXT.CANCEL_CREATE_MESSAGE : CONFIRM_TEXT.CANCEL_EDIT_MESSAGE
)

const deleteMessage = computed(() => {
  const noteTitle = currentNote.value?.title
  return noteTitle
    ? `${CONFIRM_TEXT.DELETE_MESSAGE_PREFIX}"${noteTitle}"?`
    : CONFIRM_TEXT.DELETE_MESSAGE_DEFAULT
})

const handleSave = (updatedNote: Note) => {
  if (isNewNote.value) {
    const newNote: Note = {
      id: noteId,
      title: updatedNote.title,
      todos: updatedNote.todos.map(todo => ({
        id: todo.id,
        text: todo.text,
        completed: todo.completed
      })),
      createdAt: new Date(),
      updatedAt: new Date()
    }

    notesStore.addNoteWithId(noteId, updatedNote.title)
    const note = notesStore.getNoteById(noteId)
    if (note) {
      note.todos = [...newNote.todos]
      note.updatedAt = new Date()
    }
  } else {
    notesStore.updateNote(noteId, {
      title: updatedNote.title,
      todos: updatedNote.todos
    })
  }
  router.push('/')
}

const handleCancel = () => {
  if (isNewNote.value) {
    showCancelConfirm.value = true
  } else {
    if (noteEditorRef.value?.hasChanges) {
      showCancelConfirm.value = true
    } else {
      router.push('/')
    }
  }
}

const handleDelete = () => {
  showDeleteConfirm.value = true
}

const confirmCancel = () => {
  showCancelConfirm.value = false
  router.push('/')
}

const confirmDelete = () => {
  if (currentNote.value && !isNewNote.value) {
    notesStore.deleteNote(noteId)
  }
  router.push('/')
  showDeleteConfirm.value = false
}
</script>

<style lang="scss" scoped>
.note-edit-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 $spacing-md;

  @include mobile {
    padding: 0 $spacing-sm;
  }
}
</style>