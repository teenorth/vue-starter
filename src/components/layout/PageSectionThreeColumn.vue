<script setup lang="ts">
//
</script>

<template>
  <div class="grid grid-cols-[16rem_1fr_12rem] gap-12 lg:w-full xl:max-w-7xl">
    <div class="flex flex-col gap-4">
      <slot name="left"></slot>
    </div>
    <div class="flex flex-col gap-4">
      <slot name="center"></slot>
    </div>
    <div class="flex flex-col gap-4">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<style scoped></style>
