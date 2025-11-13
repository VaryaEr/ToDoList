<template>
  <Teleport to="body">
    <div v-if="show" class="ui-confirm-modal" v-auto-animate>
      <div class="ui-confirm-modal__backdrop" @click="$emit('cancel')"></div>
      <div class="ui-confirm-modal__content">
        <h3 v-if="title" class="ui-confirm-modal__title">
          {{ title }}
        </h3>
        <p v-if="message" class="ui-confirm-modal__message">
          {{ message }}
        </p>
        <div class="ui-confirm-modal__actions">
          <UiButton variant="secondary" @click="$emit('cancel')">
            {{ cancelText }}
          </UiButton>
          <UiButton :variant="confirmVariant" @click="$emit('confirm')">
            {{ confirmText }}
          </UiButton>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  show: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: "primary" | "danger";
}

withDefaults(defineProps<Props>(), {
  title: "Подтверждение действия",
  confirmText: "Подтвердить",
  cancelText: "Отмена",
  confirmVariant: "primary",
});

defineEmits<{
  confirm: [];
  cancel: [];
}>();
</script>

<style lang="scss" scoped>
.ui-confirm-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: $z-modal;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $spacing-md;

  &__backdrop {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(4px);
  }

  &__content {
    position: relative;
    background-color: $bg-primary;
    border-radius: $radius-lg;
    padding: $spacing-xl;
    max-width: 400px;
    width: 100%;
    box-shadow: $shadow-lg;

    @include mobile {
      padding: $spacing-lg;
      margin: $spacing-md;
    }
  }

  &__title {
    font-size: $text-xl;
    font-weight: 700;
    color: $text-primary;
    margin-bottom: $spacing-sm;
  }

  &__message {
    font-size: $text-base;
    color: $text-secondary;
    line-height: $leading-normal;
    margin-bottom: $spacing-xl;
  }

  &__actions {
    display: flex;
    gap: $spacing-md;
    justify-content: flex-end;

    @include mobile {
      flex-direction: column-reverse;
    }
  }
}
</style>