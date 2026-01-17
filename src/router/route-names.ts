export const mainRoutes = {
  home: 'home',
};

export const routeNames = {
  ...mainRoutes,
} as const;

export type RouteNameKeys = keyof typeof routeNames;
