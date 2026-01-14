import type { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  { path: '/', name: '', component: () => import('@/pages/HomePage.vue') },
];
