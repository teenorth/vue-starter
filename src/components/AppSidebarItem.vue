<script setup lang="ts">
import { Button } from '@/components/ui/button';
import type { MenuRoute } from '@/router/routes';

defineProps<{
  item: MenuRoute;
  level?: number;
}>();
</script>

<template>
  <div>
    <div :style="{ paddingLeft: `${(level ?? 0) * 12}px` }">
      <Button as="a" variant="link" :href="item.path" class="justify-start">
        {{ item.title }}
      </Button>
    </div>

    <!-- Children -->
    <AppSidebarItem
      v-for="child in Object.values(item.children).sort(
        (a, b) => (a.order ?? 999) - (b.order ?? 999),
      )"
      :key="child.path"
      :item="child"
      :level="(level ?? 0) + 1"
    />
  </div>
</template>
