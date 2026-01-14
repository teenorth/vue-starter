<script setup lang="ts">
import { onMounted } from 'vue';
import { useAppStore } from './stores/app';

const appStore = useAppStore();

onMounted(() => {
  appStore.init();
});
</script>

<template>
  <template v-if="appStore.initialised">
    <RouterView />
  </template>
</template>

<style scoped></style>
