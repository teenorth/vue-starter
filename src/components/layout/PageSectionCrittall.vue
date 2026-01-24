<script setup lang="ts">
//
</script>

<template>
  <div
    class="relative grid md:grid-cols-[minmax(16rem,100rem)_minmax(33rem,200rem)] lg:grid-cols-[minmax(16rem,100rem)_minmax(33rem,200rem)_minmax(16rem,100rem)] grid-rows-[minmax(0rem,7rem)_minmax(0rem,1fr)_minmax(0rem,2rem)] md:grid-rows-[16rem_1fr_4rem] grow h-dvh w-full"
  >
    <slot></slot>
    <div class="border-b-2 md:border-r-2 border-foreground z-20 bg-background">
      <div class="w-full md:w-64 h-full md:h-64 ml-auto flex">
        <slot name="header"></slot>
      </div>
    </div>
    <div class="md:row-span-3 overflow-y-auto flex flex-col grow">
      <div class="md:h-64 px-8 flex">
        <slot name="content-header"></slot>
      </div>
      <div class="px-8 mt-8 grow">
        <slot name="content"></slot>
      </div>
      <div class="border-t-2 border-foreground md:block lg:hidden px-8">
        <slot name="sidebar"></slot>
      </div>
    </div>
    <div class="hidden lg:block md:border-l-2 md:border-b-2 border-foreground">
      <slot name="sidebar-header"></slot>
    </div>
    <div class="hidden md:flex flex-col border-r-2 border-foreground">
      <nav class="w-64 ml-auto flex">
        <slot name="navbar"></slot>
      </nav>
    </div>
    <div class="md:row-span-2 border-l-2 border-foreground hidden lg:block">
      <slot name="sidebar"></slot>
    </div>
    <footer class="md:border-r-2 border-t-2 border-foreground z-20 bg-background">
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<style scoped></style>
