<template>
  <button :class="[
    'ui-button',
    `ui-button--${variant}`,
    { 'ui-button--full-width': fullWidth },
  ]" :type="type">
    <span class="ui-button__content">
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
interface Props {
  variant?: "primary" | "secondary" | "danger";
  type?: "button" | "submit";
  fullWidth?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: "primary",
  type: "button",
  fullWidth: false,
});
</script>

<style lang="scss" scoped>
.ui-button {
  font-size: $text-base;
  font-weight: 500;
  padding: $spacing-sm $spacing-lg;
  border: none;
  border-radius: $radius-md;
  cursor: pointer;
  transition: all $transition-fast;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  min-height: 44px;

  &:hover {
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid $primary-color;
    outline-offset: 2px;
  }

  &--primary {
    background-color: $primary-color;
    color: white;

    &:hover {
      background-color: $primary-hover;
      box-shadow: $shadow-md;
    }
  }

  &--secondary {
    background-color: $bg-secondary;
    color: $text-primary;
    border: 1px solid $border-color;

    &:hover {
      background-color: $bg-muted;
      box-shadow: $shadow-sm;
    }
  }

  &--danger {
    background-color: $error-color;
    color: white;

    &:hover {
      background-color: rgba($error-color, 0.1);
      box-shadow: $shadow-md;
    }
  }

  &--full-width {
    width: 100%;
  }

  &__content {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
  }

  @include mobile {
    width: 100%;
    padding: $spacing-md $spacing-lg;
  }
}
</style>