import type { RouteRecordRaw } from 'vue-router';
import type { MarkdownModule } from '@/types/markdown-module';

const files = import.meta.glob<MarkdownModule>('../../content/**/*.{md,vue,json}', {
  eager: true,
});

export interface MenuRoute {
  title: string;
  path: string;
  order?: number;
  icon?: string;
  children: MenuRoutes;
}

export type MenuRoutes = Record<string, MenuRoute>;

const normalizePath = (path: string) => {
  const index = path.indexOf('content/');
  if (index === -1) return path;
  return path
    .slice(index + 'content/'.length)
    .replace('.md', '')
    .replace('index', '');
};

const buildMenuRoutes = (files: Record<string, MarkdownModule>) => {
  const menuRoutes: MenuRoutes = {};

  Object.entries(files).forEach(([fullPath, file]) => {
    const parts = normalizePath(fullPath).split('/').filter(Boolean);

    if (!parts.length) {
      menuRoutes['/'] = {
        title: file.frontmatter.title,
        order: file.frontmatter.order,
        path: '/',
        children: {},
      };
      return;
    }

    let current = menuRoutes;

    parts.forEach((part, i) => {
      const path = '/' + parts.slice(0, i + 1).join('/');

      if (!current[part]) {
        current[part] = {
          title: file.frontmatter.title,
          order: file.frontmatter.order,
          path: path,
          children: {},
        };
      }

      if (part === parts[parts.length - 1] && fullPath.endsWith('index.md')) {
        current[part].title = file.frontmatter.title;
      }

      current = current[part].children;
    });
  });

  return menuRoutes;
};

const buildContentRoutes = (files: Record<string, MarkdownModule>): RouteRecordRaw[] => {
  const routes: RouteRecordRaw[] = [];
  const menu = buildMenuRoutes(files);

  Object.entries(files).forEach(([contentPath, module]) => {
    const path = normalizePath(contentPath);

    const title = module.frontmatter?.title;
    if (!title) {
      throw new Error(`buildContentRoutes: missing frontmatter title (${path})`);
    }

    routes.push({
      path: `/${path}`,
      component: () => import('@/pages/MarkdownPage.vue'),
      meta: {
        markdown: module.default,
        menu,
      },
    });
  });

  return routes;
};

export const routes: RouteRecordRaw[] = [
  // { path: '/', name: routeNames.home, component: () => import('@/phomeages/HomePage.vue') },
  {
    path: '/new-layout',
    name: 'new-layout',
    component: () => import('@/pages/NewLayoutPage.vue'),
  },
  ...buildContentRoutes(files),
];
