<template>
  <div class="home-page">
    <div class="home-page__header">
      <UiButton @click="handleCreateNote" class="home-page__create-btn">
        + Новая заметка
      </UiButton>
    </div>

    <NotesNoteList :notes="notes" @edit="handleEditNote" @delete="handleDeleteNote" @create="handleCreateNote" />

    <UiConfirmModal :show="showDeleteConfirm" title="Удалить заметку" message="Вы уверены, что хотите удалить заметку?"
      confirm-text="Удалить" cancel-text="Отмена" confirm-variant="danger" @confirm="confirmDelete"
      @cancel="cancelDelete" />
  </div>
</template>

<script setup lang="ts">
const notesStore = useNotesStore()
const router = useRouter()

const notes = computed(() => notesStore.allNotes)
const showDeleteConfirm = ref(false)
const noteToDelete = ref<string | null>(null)

const handleCreateNote = () => {
  const noteId = Date.now().toString()
  router.push(`/notes/${noteId}`)
}

const handleEditNote = (noteId: string) => {
  router.push(`/notes/${noteId}`)
}

const handleDeleteNote = (noteId: string) => {
  noteToDelete.value = noteId
  showDeleteConfirm.value = true
}

const confirmDelete = () => {
  if (noteToDelete.value) {
    notesStore.deleteNote(noteToDelete.value)
  }
  cancelDelete()
}

const cancelDelete = () => {
  showDeleteConfirm.value = false
  noteToDelete.value = null
}
</script>

<style lang="scss" scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;

  &__header {
    display: flex;
    justify-content: flex-end;
    margin-bottom: $spacing-xl;
  }

  &__create-btn {
    cursor: pointer;

    @include mobile {
      width: 100%;
    }
  }

  @include mobile {
    padding: 0 $spacing-md;
  }
}
</style>