<script setup lang="ts">
import Page from '@/components/layout/Page.vue';
import PageSection from '@/components/layout/PageSection.vue';
import PageSectionThreeColumn from '@/components/layout/PageSectionThreeColumn.vue';
import type { MarkdownModule } from '@/types/markdown-module';

interface Props {
  markdown?: MarkdownModule;
}

withDefaults(defineProps<Props>(), {});
</script>

<template>
  <Page>
    <PageSection center-x class="mt-20">
      <PageSectionThreeColumn>
        <template #left>
          <h1>Taylor North</h1>
        </template>
      </PageSectionThreeColumn>
      <PageSectionThreeColumn>
        <template #left>
          <div class="rounded-lg bg-foreground aspect-square"></div>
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
