<template>
  <div class="todo-list">
    <div v-auto-animate class="todo-list__items">
      <NotesTodoItem v-for="todo in todos" :key="todo.id" :todo="todo" @toggle="(id: string) => $emit('toggle', id)"
        @update="(id: string, text: string) => $emit('update', id, text)"
        @delete="(id: string) => $emit('delete', id)" />
    </div>

    <NotesAddTodoForm @add="(text: string) => $emit('add', text)" />
  </div>
</template>

<script setup lang="ts">
import type { Todo } from '~/types/notes'

defineProps<{
  todos: Todo[]
}>()

defineEmits<{
  toggle: [id: string]
  update: [id: string, text: string]
  delete: [id: string]
  add: [text: string]
}>()
</script>

<style lang="scss" scoped>
.todo-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;

  &__items {
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;
  }
}
</style>