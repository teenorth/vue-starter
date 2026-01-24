<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { ChevronRight } from 'lucide-vue-next';
import { cn } from '@/lib/shadcn';
import { treeItemVariants, type TreeItemVariants } from './index';
import { useTreeItem } from './utils';
import type { TreeNode } from './types';

const props = defineProps<{
  item: TreeNode;
  size?: TreeItemVariants['size'];
  variant?: TreeItemVariants['variant'];
  class?: string;
}>();

const emit = defineEmits<{
  (e: 'select', id: string): void;
}>();

const hasChildren = computed(() => props.item.children?.length);

const { itemProps, isSelected, isExpanded } = useTreeItem({
  id: props.item.id,
  hasChildren: !!hasChildren.value,
  disabled: props.item.disabled,
});
</script>

<template>
  <li>
    <!-- FOLDER (non-link) -->
    <div
      v-if="hasChildren"
      v-bind="itemProps"
      :class="
        cn(
          treeItemVariants({
            size,
            variant,
            selected: isSelected,
            disabled: item.disabled,
          }),
          props.class,
        )
      "
    >
      <ChevronRight
        class="h-4 w-4 shrink-0 transition-transform"
        :class="isExpanded && 'rotate-90'"
      />
      <slot name="label" :item="item" :expanded="isExpanded" :selected="isSelected">
        {{ item.label }}
      </slot>
    </div>

    <!-- LEAF (link) -->
    <RouterLink v-else :to="item.path" custom>
      <template #default="{ href, navigate, isActive }">
        <a
          :href="href"
          v-bind="itemProps"
          :class="
            cn(
              treeItemVariants({
                size,
                variant,
                selected: isActive,
                disabled: item.disabled,
              }),
              props.class,
            )
          "
          @click="
            (e) => {
              emit('select', item.id);
              navigate(e);
            }
          "
        >
          <slot name="label" :item="item" :selected="isActive">
            {{ item.label }}
          </slot>
        </a>
      </template>
    </RouterLink>

    <!-- CHILDREN -->
    <ul v-show="hasChildren && isExpanded" role="group" class="ml-5 mt-1 space-y-1">
      <TreeItem
        v-for="child in item.children"
        :key="child.id"
        :item="child"
        :size="size"
        :variant="variant"
        @select="(id) => emit('select', item.id)"
      />
    </ul>
  </li>
</template>
