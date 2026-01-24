<script setup lang="ts">
import { cn } from '@/lib/shadcn';
import { treeVariants, type TreeVariants } from './index';
import { useTreeRoot } from './utils';
import TreeItem from './TreeItem.vue';
import type { TreeNode } from './types';

const props = defineProps<{
  items: TreeNode[];
  size?: TreeVariants['size'];
  class?: string;
}>();

const tree = useTreeRoot();

const emit = defineEmits<{
  (e: 'select', id: string): void;
}>();
</script>

<template>
  <ul v-bind="tree.rootProps" :class="cn(treeVariants({ size }), props.class)">
    <TreeItem
      v-for="item in items"
      :key="item.id"
      :item="item"
      :size="size"
      @select="(id) => emit('select', id)"
    />
  </ul>
</template>
