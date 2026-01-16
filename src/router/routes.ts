import type { RouteRecordRaw } from 'vue-router';
import { routeNames } from './route-names';

export const routes: RouteRecordRaw[] = [
  { path: '/', name: routeNames.home, component: () => import('@/pages/HomePage.vue') },
];
