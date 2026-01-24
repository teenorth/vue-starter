<script setup lang="ts">
//
</script>

<template>
  <div
    class="grid grid-cols-[minmax(16rem,44rem)_minmax(38rem,44rem)_minmax(16rem,44rem)] grid-rows-[16rem_1fr_4rem] grow"
  >
    <div class="border-b-2 border-r-2 border-foreground">
      <div class="w-64 h-64 ml-auto flex">
        <slot name="header"></slot>
      </div>
    </div>
    <div class="px-8 overflow-y-auto max-h-dvh row-span-3">
      <div class="h-64">
        <slot name="content-header"></slot>
      </div>
      <slot name="content"></slot>
    </div>
    <div class="row-span-3 border-l-2 border-foreground">
      <slot name="sidebar"></slot>
    </div>
    <div class="border-r-2 border-foreground flex flex-col">
      <nav class="w-64 ml-auto flex">
        <slot name="navbar"></slot>
      </nav>
    </div>
    <footer class="border-r-2 border-t-2 border-foreground">
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<style scoped></style>
