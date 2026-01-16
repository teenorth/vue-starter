<script setup lang="ts">
import Page from '@/components/layout/Page.vue';
import PageSection from '@/components/layout/PageSection.vue';
import PageSectionThreeColumn from '@/components/layout/PageSectionThreeColumn.vue';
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
          <h1>Home Page</h1>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos quis repellendus ut,
          iste, nihil alias qui laborum autem harum ab at error impedit accusamus recusandae
          praesentium deleniti obcaecati fuga laudantium. Lorem ipsum dolor sit, amet consectetur
          adipisicing elit. Debitis, ducimus? Pariatur, sapiente. Saepe, ea sed amet exercitationem
          voluptate totam, nam a perspiciatis molestias magnam, quae adipisci voluptatibus dolores
          distinctio mollitia. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum,
          fuga aliquam deserunt, laudantium ullam facere placeat quas soluta ea similique architecto
          esse. Optio dignissimos at minima cupiditate dolore deleniti obcaecati! Lorem ipsum dolor
          sit, amet consectetur adipisicing elit. Aliquam ipsam inventore odit a magni ipsa culpa
          reiciendis porro sunt beatae quibusdam similique, vel dolore, quam alias repellat. Natus,
          necessitatibus minima!
        </template>
        <template #right> </template>
      </PageSectionThreeColumn>
    </PageSection>
  </Page>
</template>

<style></style>
