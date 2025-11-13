<template>
  <div class="undo-redo-bar">
    <UiButton @click="handleUndo" :disabled="!canUndo" variant="secondary" class="undo-redo-bar__button">
      ↶ Отменить
    </UiButton>

    <UiButton @click="handleRedo" :disabled="!canRedo" variant="secondary" class="undo-redo-bar__button">
      ↷ Повторить
    </UiButton>
  </div>
</template>

<script setup lang="ts">
import type { Note } from '~/types/notes'

const HISTORY_LIMIT = 50

const history = ref<Note[]>([])
const historyIndex = ref(-1)

const canUndo = computed(() => historyIndex.value > 0)
const canRedo = computed(() => historyIndex.value < history.value.length - 1)
const hasChanges = computed(() => history.value.length > 1)

const pushState = (state: Note) => {
  if (historyIndex.value < history.value.length - 1) {
    history.value = history.value.slice(0, historyIndex.value + 1)
  }

  history.value.push(JSON.parse(JSON.stringify(state)))
  historyIndex.value = history.value.length - 1

  if (history.value.length > HISTORY_LIMIT) {
    history.value.shift()
    historyIndex.value--
  }
}

const resetHistory = (initialState: Note) => {
  history.value = [JSON.parse(JSON.stringify(initialState))]
  historyIndex.value = 0
}

const handleUndo = () => {
  if (canUndo.value) {
    historyIndex.value--
    const previousState = history.value[historyIndex.value]
    if (previousState) {
      emit('stateChange', previousState)
    }
  }
}

const handleRedo = () => {
  if (canRedo.value) {
    historyIndex.value++
    const nextState = history.value[historyIndex.value]
    if (nextState) {
      emit('stateChange', nextState)
    }
  }
}

defineExpose({
  pushState,
  resetHistory,
  hasChanges
})

const emit = defineEmits<{
  stateChange: [state: Note]
}>()
</script>

<style lang="scss" scoped>
.undo-redo-bar {
  display: flex;
  gap: $spacing-sm;
  justify-content: center;
  margin-bottom: $spacing-lg;

  &__button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @include mobile {
    flex-direction: column;

    &__button {
      width: 100%;
    }
  }
}
</style>