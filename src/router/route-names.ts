export const mainRoutes = {
  home: 'home',
  basic_markdown_template: 'basic_markdown_template',
};

export const routeNames = {
  ...mainRoutes,
} as const;

export type RouteNameKeys = keyof typeof routeNames;
