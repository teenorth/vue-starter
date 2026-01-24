<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue';
import AppSidebarItem from '@/components/AppSidebarItem.vue';
import Page from '@/components/layout/Page.vue';
import PageSection from '@/components/layout/PageSection.vue';
import PageSectionThreeColumn from '@/components/layout/PageSectionThreeColumn.vue';
import Tree from '@/components/ui/tree/Tree.vue';
import type { TreeNode } from '@/components/ui/tree/types';
import type { MenuRoute, MenuRoutes } from '@/router/routes';
import type { MarkdownModule } from '@/types/markdown-module';
import { computed } from 'vue';

interface Props {
  markdown?: MarkdownModule;
  menu?: MenuRoutes;
}

const props = withDefaults(defineProps<Props>(), {});

const treeNodes = computed<TreeNode[]>(() => {
  const nodes: TreeNode[] = [];

  const menuRouteToTreeNode = (menuRoute: MenuRoute): TreeNode => {
    return {
      id: menuRoute.path,
      label: menuRoute.title,
      children: Object.values(menuRoute.children).map(menuRouteToTreeNode),
      icon: menuRoute.icon,
      disabled: false,
      path: menuRoute.path,
    };
  };

  Object.values(props.menu || {})
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .forEach((route) => {
      nodes.push(menuRouteToTreeNode(route));
    });

  return nodes;
});
</script>

<template>
  <Page>
    <PageSection center-x class="mt-20">
      <Home />
      <PageSectionThreeColumn>
        <template #left>
          <div class="mb-6">
            <h1 class="text-4xl font-bold mb-0">Taylor North</h1>
            <p class="pl-2">Lead Software Engineer</p>
          </div>
          <Tree :items="treeNodes" />
        </template>
        <template #center>
          <component :is="markdown" class="mb-20 mt-20"></component>
        </template>
        <template #right>
          <!-- <Tree :items="treeNodes" /> -->
        </template>
      </PageSectionThreeColumn>
    </PageSection>
  </Page>
</template>

<style></style>
