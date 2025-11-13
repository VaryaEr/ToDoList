<template>
  <form @submit.prevent="handleSubmit" class="add-todo-form">
    <div class="add-todo-form__input-group">
      <UiInput v-model="newTodoText" placeholder="Добавить новую задачу..." class="add-todo-form__input"
        @keypress="handleKeypress" />
      <UiButton type="submit" :disabled="!newTodoText.trim()" class="add-todo-form__button">
        Добавить
      </UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
const newTodoText = ref('')

const emit = defineEmits<{
  add: [text: string]
}>()

const handleSubmit = () => {
  const text = newTodoText.value.trim()

  if (text) {
    emit('add', text)
    newTodoText.value = ''
  }
}

const handleKeypress = (event: KeyboardEvent) => {
  if (event.key === 'Enter' && newTodoText.value.trim()) {
    handleSubmit()
  }
}
</script>

<style lang="scss" scoped>
.add-todo-form {
  &__input-group {
    display: flex;
    gap: $spacing-sm;
    align-items: flex-start;
  }

  &__input {
    width: 100%;
  }

  &__button {
    flex-shrink: 0;
  }

  @include mobile {
    &__input-group {
      flex-direction: column;
    }

    &__button {
      width: 100%;
    }
  }
}
</style>