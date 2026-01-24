<script setup lang="ts">
import Page from '@/components/layout/Page.vue';
import PageSection from '@/components/layout/PageSection.vue';

//
</script>

<template>
  <Page>
    <PageSection class="grow">
      <div
        class="grid grid-cols-[minmax(16rem,44rem)_minmax(38rem,44rem)_minmax(16rem,44rem)] grid-rows-[16rem_1fr] grow"
      >
        <div class="border-b-2 border-r-2 border-foreground">
          <div class="size-64 ml-auto flex">
            <div class="mt-auto ml-auto mr-6 mb-6">
              <h1 class="text-4xl font-bold mb-0">Taylor North</h1>
              <p class="pl-2">Lead Software Engineer</p>
            </div>
          </div>
        </div>
        <div class=""></div>
        <div class="row-span-2 border-l-2 border-foreground"></div>
        <div class="border-r-2 border-foreground"></div>
        <div class=""></div>
      </div>
    </PageSection>
  </Page>
</template>

<style scoped></style>
