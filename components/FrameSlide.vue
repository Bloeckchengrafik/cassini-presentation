<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
})
</script>

<template>
  <img class="frame-slide" :src="src" :alt="alt" draggable="false" />
</template>

<style scoped>
.frame-slide {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  user-select: none;
}
</style>
