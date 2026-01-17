import 'vue-router';
import type { MarkdownModule } from '@/types/markdown-module';

declare module 'vue-router' {
  interface RouteMeta {
    markdown?: MarkdownModule;
  }
}
