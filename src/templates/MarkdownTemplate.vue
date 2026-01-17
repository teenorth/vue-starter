<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue';
import AppSidebarItem from '@/components/AppSidebarItem.vue';
import Page from '@/components/layout/Page.vue';
import PageSection from '@/components/layout/PageSection.vue';
import PageSectionThreeColumn from '@/components/layout/PageSectionThreeColumn.vue';
import type { MenuRoutes } from '@/router/routes';
import type { MarkdownModule } from '@/types/markdown-module';

interface Props {
  markdown?: MarkdownModule;
  menu?: MenuRoutes;
}

withDefaults(defineProps<Props>(), {});
</script>

<template>
  <Page>
    <PageSection center-x class="mt-20">
      <PageSectionThreeColumn>
        <template #left>
          <div>
            <h1 class="text-4xl font-bold mb-0">Taylor North</h1>
          </div>
        </template>
      </PageSectionThreeColumn>
      <PageSectionThreeColumn>
        <template #left>
          <AppSidebar>
            <AppSidebarItem
              v-for="item in Object.values(menu ?? {}).sort(
                (a, b) => (a.order ?? 999) - (b.order ?? 999),
              )"
              :key="item.path"
              :item="item"
            />
          </AppSidebar>
        </template>
        <template #center>
          <component :is="markdown" class="mb-20"></component>
        </template>
        <template #right> </template>
      </PageSectionThreeColumn>
    </PageSection>
  </Page>
</template>

<style></style>
