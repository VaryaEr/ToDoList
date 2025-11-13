<template>
  <label :class="['ui-checkbox', { 'ui-checkbox--checked': modelValue }]">
    <input type="checkbox" :checked="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)" class="ui-checkbox__input" />
    <span class="ui-checkbox__checkmark"></span>
    <span class="ui-checkbox__label">
      <slot />
    </span>
  </label>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean;
}>();

defineEmits<{
  "update:modelValue": [value: boolean];
}>();
</script>

<style lang="scss" scoped>
.ui-checkbox {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
  cursor: pointer;
  padding: $spacing-sm 0;
  user-select: none;

  &--checked {
    .ui-checkbox__label {
      color: $text-secondary;
      text-decoration: line-through;
    }

    .ui-checkbox__checkmark {
      background-color: $primary-color;
      border-color: $primary-color;

      &::after {
        content: "";
        position: absolute;
        left: 6px;
        top: 2px;
        width: 5px;
        height: 10px;
        border: solid white;
        border-width: 0 2px 2px 0;
        transform: rotate(45deg);
      }
    }
  }

  &__input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;

    &:focus-visible+.ui-checkbox__checkmark {
      outline: 2px solid $primary-color;
      outline-offset: 2px;
    }
  }

  &__checkmark {
    position: relative;
    height: 20px;
    width: 20px;
    background-color: $bg-primary;
    border: 2px solid $border-color;
    border-radius: $radius-sm;
    transition: all $transition-fast;
    flex-shrink: 0;
  }

  &__label {
    font-size: $text-base;
    color: $text-primary;
    line-height: $leading-normal;
    width: 90%;
  }
}
</style>