<template>
  <header class="app-header">
    <div class="app-header__container">
      <h1 class="app-header__title" @click="navigateTo('/')">
        Приложение заметок
      </h1>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  background-color: $bg-primary;
  border-bottom: 1px solid $border-color;
  padding: $spacing-md 0;

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 $spacing-md;

    @include tablet-up {
      padding: 0 $spacing-lg;
    }
  }

  &__title {
    font-size: $text-2xl;
    font-weight: 700;
    color: $text-primary;
    margin: 0;
    cursor: pointer;
    transition: all $transition-normal;

    &:hover {
      color: $primary-color;
    }
  }
}
</style>