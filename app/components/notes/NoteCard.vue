<template>
  <div class="note-card">
    <div class="note-card__header">
      <h3 class="note-card__title">{{ note.title }}</h3>
      <div class="note-card__actions">
        <button class="note-card__action" @click="$emit('edit', note.id)" title="Редактировать">
          ✏️
        </button>
        <button class="note-card__action note-card__action--danger" @click="$emit('delete', note.id)" title="Удалить">
          🗑️
        </button>
      </div>
    </div>

    <div v-auto-animate class="note-card__todos">
      <div v-for="todo in visibleTodos" :key="todo.id" class="note-card__todo"
        :class="{ 'note-card__todo--completed': todo.completed }">
        <UiCheckbox :model-value="todo.completed" disabled>
          {{ todo.text }}
        </UiCheckbox>
      </div>

      <div v-if="hasMoreTodos" class="note-card__more">
        <span class="note-card__more-text">
          + еще {{ hiddenTodosCount }} {{ pluralizeTasks(hiddenTodosCount) }}
        </span>
      </div>
    </div>

    <div class="note-card__footer">
      <span class="note-card__stats">
        {{ completedTodos }}/{{ totalTodos }} выполнено
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Note } from "~/types/notes";

const props = defineProps<{
  note: Note;
}>();

defineEmits<{
  edit: [id: string];
  delete: [id: string];
}>();

const VISIBLE_TODOS_COUNT = 3;

const visibleTodos = computed(() => {
  return props.note.todos.slice(0, VISIBLE_TODOS_COUNT);
});

const totalTodos = computed(() => props.note.todos.length);
const completedTodos = computed(() => props.note.todos.filter((todo) => todo.completed).length);
const hasMoreTodos = computed(() => props.note.todos.length > VISIBLE_TODOS_COUNT);
const hiddenTodosCount = computed(() => props.note.todos.length - VISIBLE_TODOS_COUNT);

const pluralizeTasks = (count: number) => {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return "задач";
  }

  if (lastDigit === 1) {
    return "задача";
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return "задачи";
  }

  return "задач";
};
</script>

<style lang="scss" scoped>
.note-card {
  background: $bg-primary;
  border: 1px solid $border-color;
  border-radius: $radius-lg;
  padding: $spacing-lg;
  transition: all $transition-normal;

  &:hover {
    box-shadow: $shadow-md;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: $spacing-md;
  }

  &__title {
    font-size: $text-lg;
    font-weight: 600;
    color: $text-primary;
    margin: 0;
    margin-right: $spacing-md;
    word-break: break-word;
  }

  &__actions {
    display: flex;
    gap: $spacing-xs;
    flex-shrink: 0;
  }

  &__action {
    background: none;
    border: none;
    padding: $spacing-xs;
    cursor: pointer;
    border-radius: $radius-sm;

    &:hover {
      background: $bg-secondary;
    }

    &--danger:hover {
      background: rgba($error-color, 0.1);
    }
  }

  &__todos {
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
    margin-bottom: $spacing-md;
  }

  &__todo {
    &--completed {
      opacity: 0.7;
    }
  }

  &__more {
    padding: $spacing-xs 0;
    border-top: 1px dashed $border-light;
    margin-top: $spacing-xs;
  }

  &__more-text {
    font-size: $text-sm;
    color: $text-muted;
    font-style: italic;
  }

  &__footer {
    border-top: 1px solid $border-light;
    padding-top: $spacing-sm;
  }

  &__stats {
    font-size: $text-sm;
    color: $text-muted;
  }

  @include mobile {
    padding: $spacing-md;

    &__header {
      flex-direction: column;
      gap: $spacing-sm;
    }

    &__actions {
      align-self: flex-end;
    }
  }
}
</style>