<script setup lang="ts">
interface Props {
  title: string;
  value: string;
}

withDefaults(defineProps<Props>(), {});
</script>

<template>
  <div
    class="bg-foreground text-background rounded-lg h-30 py-4 px-6 flex-1 flex flex-col justify-between"
  >
    <div>
      <span class="text-2xl">{{ title }}</span>
    </div>
    <div class="flex justify-end">
      <span class="text-4xl font-bold">{{ value }}</span>
    </div>
  </div>
</template>

<style scoped></style>
