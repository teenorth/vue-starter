import type { RouteRecordRaw } from 'vue-router';
import { routeNames } from './route-names';
import type { MarkdownModule } from '@/types/markdown-module';

const files = import.meta.glob<MarkdownModule>('../../content/**/*.{md,vue,json}', {
  eager: true,
});

const buildContentRoutes = (files: Record<string, MarkdownModule>): RouteRecordRaw[] => {
  const routes: RouteRecordRaw[] = [];

  const stripToContent = (path: string) => {
    const index = path.indexOf('content');
    if (index === -1) return path;
    return path.slice(index + 'content'.length);
  };

  Object.entries(files).forEach(([contentPath, module]) => {
    const path = stripToContent(contentPath).replace('.md', '');

    routes.push({
      path: path,
      component: () => import('@/pages/MarkdownPage.vue'),
      meta: {
        markdown: module.default,
      },
    });
  });

  return routes;
};

export const routes: RouteRecordRaw[] = [
  { path: '/', name: routeNames.home, component: () => import('@/pages/HomePage.vue') },
  ...buildContentRoutes(files),
];
