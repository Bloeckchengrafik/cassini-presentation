<template>
  <div class="slidev-layout frame">
    <slot />
  </div>
</template>

<style scoped>
.frame {
  width: 100%;
  height: 100%;
  padding: 0;
  overflow: hidden;
  background: #000;
}

.frame :deep(> *) {
  width: 100%;
  height: 100%;
}
</style>
