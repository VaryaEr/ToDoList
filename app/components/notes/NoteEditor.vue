<template>
  <div class="note-editor">
    <NotesUndoRedoBar ref="undoRedoRef" @state-change="handleStateChange" />

    <div class="note-editor__header">
      <UiInput v-model="localNote.title" placeholder="Название заметки..." class="note-editor__title"
        :error="titleError" @update:model-value="handleChange" />
      <div class="note-editor__actions">
        <UiButton @click="handleSave" variant="primary">
          Сохранить
        </UiButton>
        <UiButton @click="handleCancel" variant="secondary">
          Отмена
        </UiButton>
        <UiButton @click="handleDelete" variant="danger" :disabled="isNew">
          Удалить
        </UiButton>
      </div>
    </div>

    <div class="note-editor__content">
      <div v-if="todosError" class="note-editor__error">
        {{ todosError }}
      </div>

      <NotesTodoList :todos="localNote.todos" @toggle="handleToggleTodo" @update="handleUpdateTodo"
        @delete="handleDeleteTodo" @add="handleAddTodo" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note, Todo } from '~/types/notes'
import { ERROR_MESSAGES } from '~/constants/app'

const props = defineProps<{
  note: Note
  isNew?: boolean
}>()

const emit = defineEmits<{
  save: [note: Note]
  cancel: []
  delete: [id: string]
}>()

const undoRedoRef = ref<any>()

const localNote = ref<Note>(JSON.parse(JSON.stringify(props.note)))

const titleError = ref('')
const todosError = ref('')

const hasChanges = computed(() => {
  if (!undoRedoRef.value) return false
  return undoRedoRef.value.hasChanges
})

onMounted(() => {
  if (undoRedoRef.value) {
    undoRedoRef.value.resetHistory(localNote.value)
  }
})

// Используем watch для отслеживания изменений пропса note
watch(() => props.note, (newNote) => {
  localNote.value = JSON.parse(JSON.stringify(newNote))
  if (undoRedoRef.value) {
    undoRedoRef.value.resetHistory(localNote.value)
  }
  clearErrors()
}, { deep: true })

const handleChange = () => {
  if (undoRedoRef.value) {
    undoRedoRef.value.pushState(JSON.parse(JSON.stringify(localNote.value)))
  }
  clearErrors()
}

const handleStateChange = (newState: Note) => {
  localNote.value = JSON.parse(JSON.stringify(newState))
  clearErrors()
}

const clearErrors = () => {
  titleError.value = ''
  todosError.value = ''
}

const validateForm = (): boolean => {
  clearErrors()

  let isValid = true

  if (!localNote.value.title.trim()) {
    titleError.value = ERROR_MESSAGES.EMPTY_TITLE
    isValid = false
  }

  if (localNote.value.todos.length === 0) {
    todosError.value = ERROR_MESSAGES.EMPTY_TODOS
    isValid = false
  } else {
    const emptyTodos = localNote.value.todos.filter(todo => !todo.text.trim())
    if (emptyTodos.length > 0) {
      todosError.value = ERROR_MESSAGES.EMPTY_TODO_TEXT
      isValid = false
    }
  }

  return isValid
}

const handleSave = () => {
  if (!validateForm()) {
    return
  }

  emit('save', JSON.parse(JSON.stringify(localNote.value)))
}

const handleCancel = () => {
  emit('cancel')
}

const handleDelete = () => {
  if (!props.isNew) {
    emit('delete', props.note.id)
  }
}

const handleToggleTodo = (todoId: string) => {
  const todo = localNote.value.todos.find(t => t.id === todoId)
  if (todo) {
    todo.completed = !todo.completed
    handleChange()
  }
}

const handleUpdateTodo = (todoId: string, text: string) => {
  const todo = localNote.value.todos.find(t => t.id === todoId)
  if (todo) {
    todo.text = text
    handleChange()
  }
}

const handleDeleteTodo = (todoId: string) => {
  const index = localNote.value.todos.findIndex(t => t.id === todoId)
  if (index !== -1) {
    localNote.value.todos.splice(index, 1)
    handleChange()
  }
}

const handleAddTodo = (text: string) => {
  const newTodo: Todo = {
    id: Date.now().toString(),
    text,
    completed: false
  }
  localNote.value.todos.push(newTodo)
  handleChange()
}

defineExpose({
  hasChanges
})
</script>

<style lang="scss" scoped>
.note-editor {
  background: $bg-primary;
  border-radius: $radius-lg;
  padding: $spacing-xl;
  max-width: 800px;
  margin: 0 auto;

  &__header {
    display: flex;
    gap: $spacing-lg;
    align-items: flex-start;
    margin-bottom: $spacing-xl;
  }

  &__title {
    width: 100%;
    font-size: $text-2xl;
    font-weight: 600;
  }

  &__actions {
    display: flex;
    gap: $spacing-sm;
    flex-shrink: 0;
  }

  &__content {
    min-height: 400px;
  }

  &__error {
    color: $error-color;
    font-size: $text-sm;
    margin-bottom: $spacing-md;
    padding: $spacing-sm;
    background: rgba($error-color, 0.1);
    border-radius: $radius-md;
    border: 1px solid rgba($error-color, 0.2);
  }

  @include mobile {
    padding: $spacing-lg;

    &__header {
      flex-direction: column;
      gap: $spacing-md;
    }

    &__actions {
      width: 100%;

      .ui-button {
        flex: 1;
      }
    }
  }
}
</style>