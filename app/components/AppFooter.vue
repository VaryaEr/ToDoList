<template>
  <footer class="app-footer">
    <div class="app-footer__container">
      <p class="app-footer__text">
        Разработчица: Ершова Варвара
      </p>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
.app-footer {
  background-color: $bg-primary;
  border-top: 1px solid $border-color;
  padding: $spacing-lg 0;
  margin-top: auto;

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 $spacing-md;

    @include tablet-up {
      padding: 0 $spacing-lg;
    }
  }

  &__text {
    text-align: center;
    color: $text-secondary;
    font-size: $text-sm;
    margin: 0;
  }
}
</style>