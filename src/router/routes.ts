import type { RouteRecordRaw } from 'vue-router';
import { routeNames } from './route-names';

export const routes: RouteRecordRaw[] = [
  { path: '/', name: routeNames.home, component: () => import('@/pages/HomePage.vue') },
  {
    path: '/basic-markdown-template',
    name: routeNames.basic_markdown_template,
    component: () => import('@/pages/BasicMarkdownPage.vue'),
  },
];
