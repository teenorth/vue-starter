import type { DefineComponent } from 'vue';

export interface MarkdownModule extends DefineComponent {
  frontmatter: {
    title: string;
    description?: string;
    order?: number;
    icon?: string;
  };
}
