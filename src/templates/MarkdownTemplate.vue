<script setup lang="ts">
import AppSocial from '@/components/AppSocial.vue';
import Page from '@/components/layout/Page.vue';
import PageSection from '@/components/layout/PageSection.vue';
import PageSectionCrittall from '@/components/layout/PageSectionCrittall.vue';
import AppMenu from '@/components/ui/AppMenu.vue';
import Tree from '@/components/ui/tree/Tree.vue';
import type { TreeNode } from '@/components/ui/tree/types';
import type { MenuRoute, MenuRoutes } from '@/router/routes';
import type { MarkdownModule } from '@/types/markdown-module';
import { computed, ref } from 'vue';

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

const mobileMenuVisible = ref(false);
</script>

<template>
  <Page>
    <PageSection center-x class="grow">
      <PageSectionCrittall>
        <div v-show="mobileMenuVisible" class="absolute w-full px-8 bg-background z-10">
          <div class="min-h-dvh pt-32">
            <AppSocial class="mb-8"></AppSocial>
            <Tree :items="treeNodes" @select="mobileMenuVisible = false" />
          </div>
        </div>
        <template #header>
          <AppMenu
            class="md:hidden mt-auto mb-7 ml-6"
            @click="mobileMenuVisible = !mobileMenuVisible"
          ></AppMenu>
          <div class="mt-auto ml-auto mr-6 mb-6">
            <h1 class="text-4xl font-bold mb-0">Taylor North</h1>
            <p class="pl-2">Lead Software Engineer</p>
          </div>
        </template>
        <template #navbar>
          <div class="mt-4 ml-6 mr-6 w-full">
            <Tree :items="treeNodes" />
          </div>
        </template>
        <template #footer>
          <div class="flex items-center justify-end mr-6 text-xs h-8 md:h-full">
            <p>&copy; 2026 Taylor North. All rights reserved.</p>
          </div>
        </template>
        <template #content-header> <div class="mt-auto py-8">Content Header</div> </template>
        <template #content>
          <component :is="markdown" class="mb-12"></component>
        </template>
        <template #sidebar-header>
          <div class="h-full flex">
            <div class="mr-auto mt-auto mb-2 ml-2">
              <AppSocial></AppSocial>
            </div>
          </div>
        </template>
        <template #sidebar> <div class="py-8">Sidebar</div> </template>
      </PageSectionCrittall>
    </PageSection>
  </Page>
</template>

<style></style>
