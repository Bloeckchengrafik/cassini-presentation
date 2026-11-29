<script setup>
defineProps({
  src: { type: String, required: true },
  title: { type: String, default: 'Embedded slide' },
})
</script>

<template>
  <iframe
    class="embed-slide"
    :src="src"
    :title="title"
    allow="fullscreen; autoplay; clipboard-read; clipboard-write"
    allowfullscreen
  />
</template>

<style scoped>
.embed-slide {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  background: #000;
}
</style>
