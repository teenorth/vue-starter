<script setup lang="ts">
//
</script>

<template>
  <div
    class="grid grid-cols-1 lg:grid-cols-[16rem_1fr] xl:grid-cols-[16rem_1fr_16rem] gap-4 lg:w-full xl:max-w-7xl"
  >
    <div class="flex flex-col gap-4 lg:order-1 lg:row-start-1 lg:col-start-1">
      <div class="lg:fixed w-[16rem]">
        <slot name="left"></slot>
      </div>
    </div>
    <div
      class="flex flex-col gap-4 h-fill flex-1 overflow-y-auto md:px-4 lg:px-8 lg:order-2 lg:row-start-1 lg:col-start-2"
    >
      <slot name="center"></slot>
    </div>
    <div
      class="flex flex-col gap-4 lg:order-3 lg:row-start-2 lg:col-start-2 xl:col-start-3 xl:row-auto"
    >
      <div class="lg:fixed">
        <slot name="right"></slot>
      </div>
    </div>
  </div>
</template>
