import 'vue-router';
import type { MarkdownModule } from '@/types/markdown-module';
import type { MenuRoutes } from './routes';

declare module 'vue-router' {
  interface RouteMeta {
    markdown?: MarkdownModule;
    menu?: MenuRoutes;
  }
}
