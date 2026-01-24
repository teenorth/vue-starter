<script setup lang="ts">
import { cn } from '@/lib/shadcn';
import type { HTMLAttributes } from 'vue';

export interface Props {
  hFill?: boolean; // Use flex grow to fill screen height
  center?: boolean; // Use flex to center container
  centerX?: boolean; // Use flex to horizontally center container
  centerY?: boolean; // Use flex to vertically center container
  class?: HTMLAttributes['class'];
}

const props = withDefaults(defineProps<Props>(), {
  hFill: false,
});
</script>

<template>
  <section
    :class="
      cn(
        'flex flex-col gap-4 p-4 lg:px-8',
        {
          grow: hFill,
          'justify-center items-center': center,
          'items-center': centerX,
          'justify-center': centerY,
        },
        props.class,
      )
    "
  >
    <slot></slot>
  </section>
</template>

<style scoped></style>
