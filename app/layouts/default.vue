<template>
  <div class="layout">
    <AppHeader />
    <main class="layout__main">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<style lang="scss" scoped>
.layout {
  min-height: 100vh;
  background-color: $bg-secondary;
  display: flex;
  flex-direction: column;
  
  &__main {
    flex: 1;
    padding: $spacing-xl 0;
    
    @include mobile {
      padding: $spacing-lg 0;
    }
  }
}
</style>