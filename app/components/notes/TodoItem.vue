<template>
  <div class="todo-item">
    <UiCheckbox :model-value="todo.completed" @update:model-value="$emit('toggle', todo.id)"
      class="todo-item__checkbox">
      <div ref="inputWrapperRef" class="todo-item__input-wrapper">
        <UiInput v-if="isEditing" ref="inputRef" :model-value="todo.text"
          @update:model-value="$emit('update', todo.id, $event)" @blur="handleBlur" @keyup.enter="handleSave"
          @keyup.esc="handleCancel" class="todo-item__input" />
        <span v-else class="todo-item__text" :class="{ 'todo-item__text--completed': todo.completed }"
          @click="handleTextClick">
          {{ todo.text }}
        </span>
      </div>
    </UiCheckbox>

    <div class="todo-item__actions">
      <button @click="startEditing" class="todo-item__edit" title="Редактировать задачу">
        ✏️
      </button>
      <button @click="$emit('delete', todo.id)" class="todo-item__delete" title="Удалить задачу">
        ×
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types/notes'

const props = defineProps<{
  todo: Todo
}>()

defineEmits<{
  toggle: [id: string]
  update: [id: string, text: string]
  delete: [id: string]
}>()

const isEditing = ref(false)
const inputRef = ref<any>()
const inputWrapperRef = ref<HTMLElement>()

const startEditing = () => {
  isEditing.value = true
  nextTick(() => {
    if (inputRef.value && inputRef.value.$el) {
      const input = inputRef.value.$el.querySelector('input')
      if (input) {
        input.focus()
      }
    }
  })
}

const handleTextClick = (event: MouseEvent) => {
  if (event.detail === 2) {
    startEditing()
  }
}

const handleSave = () => {
  isEditing.value = false
}

const handleCancel = () => {
  isEditing.value = false
}

const handleBlur = () => {
  isEditing.value = false
}

const handleMouseDown = (event: MouseEvent) => {
  if (isEditing.value && inputWrapperRef.value && !inputWrapperRef.value.contains(event.target as Node)) {
    isEditing.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleMouseDown)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleMouseDown)
})
</script>

<style lang="scss" scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-xs 0;

  &__checkbox {
    flex: 1;
  }

  &__input-wrapper {
    flex: 1;
  }

  &__text {
    cursor: pointer;
    padding: $spacing-xs 0;
    display: block;
    user-select: none;

    &--completed {
      color: $text-muted;
      text-decoration: line-through;
    }

    &:hover {
      background: $bg-secondary;
      border-radius: $radius-sm;
    }
  }

  &__actions {
    display: flex;
    gap: $spacing-xs;
  }

  &__input {
    margin: -$spacing-xs 0;
  }

  &__edit,
  &__delete {
    background: none;
    border: none;
    font-size: $text-lg;
    color: $text-muted;
    cursor: pointer;
    padding: $spacing-xs;
    border-radius: $radius-sm;
    transition: all $transition-fast;

    &:hover {
      background: $bg-secondary;
    }
  }

  &__delete:hover {
    color: $error-color;
    background: rgba($error-color, 0.1);
  }
}
</style>