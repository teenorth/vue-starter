<script setup lang="ts">
import MarkdownTemplate from '@/templates/MarkdownTemplate.vue';
import { useRoute } from 'vue-router';

const route = useRoute();
</script>

<template>
  <MarkdownTemplate :markdown="route.meta.markdown" :menu="route.meta.menu"></MarkdownTemplate>
</template>

<style></style>
