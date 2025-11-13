<template>
  <div v-auto-animate class="note-list">
    <NotesNoteCard v-for="note in notes" :key="note.id" :note="note" @edit="$emit('edit', $event)"
      @delete="$emit('delete', $event)" />

    <div v-if="notes.length === 0" class="note-list__empty">
      <p class="note-list__empty-text">Нет заметок</p>
      <UiButton @click="$emit('create')">
        Создать первую заметку
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types/notes'

defineProps<{
  notes: Note[]
}>()

defineEmits<{
  edit: [id: string]
  delete: [id: string]
  create: []
}>()
</script>

<style lang="scss" scoped>
.note-list {
  display: grid;
  gap: $spacing-lg;
  max-width: 800px;
  margin: 0 auto;

  &__empty {
    text-align: center;
    padding: $spacing-2xl 0;

    &-text {
      font-size: $text-lg;
      color: $text-secondary;
      margin-bottom: $spacing-lg;
    }
  }

  @include mobile {
    gap: $spacing-md;
  }
}
</style>