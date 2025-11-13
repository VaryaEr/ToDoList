<template>
  <div class="ui-input">
    <label v-if="label" :for="id" class="ui-input__label">
      {{ label }}
    </label>
    <input :id="id" :type="type" :value="modelValue" :placeholder="placeholder"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :class="['ui-input__field', { 'ui-input__field--error': error }]" />
    <div v-if="error" class="ui-input__error">
      {{ error }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string;
  type?: string;
  label?: string;
  placeholder?: string;
  error?: string;
  id?: string;
}

withDefaults(defineProps<Props>(), {
  type: "text",
});

defineEmits<{
  "update:modelValue": [value: string];
}>();
</script>

<style lang="scss" scoped>
.ui-input {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;

  &__label {
    font-size: $text-sm;
    font-weight: 500;
    color: $text-primary;
  }

  &__field {
    font-size: $text-base;
    padding: $spacing-sm $spacing-md;
    border: 1px solid $border-color;
    border-radius: $radius-md;
    background-color: $bg-primary;
    transition: all $transition-fast;
    min-height: 44px;
    width: 100%;

    @include mobile {
      font-size: 16px;
    }

    &:focus {
      outline: none;
      border-color: $primary-color;
      box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
    }

    &:focus-visible {
      outline: 2px solid $primary-color;
      outline-offset: 2px;
    }

    &::placeholder {
      color: $text-muted;
    }

    &--error {
      border-color: $error-color;

      &:focus {
        border-color: $error-color;
        box-shadow: 0 0 0 3px rgba($error-color, 0.1);
      }
    }
  }

  &__error {
    font-size: $text-sm;
    color: $error-color;
  }
}
</style>