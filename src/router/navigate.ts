import type { LocationQueryRaw, RouteParamsRawGeneric } from 'vue-router';
import router from './index';
import { routeNames, type RouteNameKeys } from './route-names';

const toPascalCase = (str: string) => str.replace(/(^|_)(\w)/g, (_, __, c) => c.toUpperCase());

type RemoveUnderscore<S extends string> = S extends `${infer Head}_${infer Tail}`
  ? `${Capitalize<Head>}${RemoveUnderscore<Capitalize<Tail>>}`
  : Capitalize<S>;

export type NavType = {
  [K in keyof typeof routeNames as `goto${RemoveUnderscore<Capitalize<K & string>>}`]: (
    params?: RouteParamsRawGeneric,
    query?: LocationQueryRaw,
  ) => ReturnType<typeof routeTo>;
} & {
  goBack: () => void;
};

const routeTo = (
  name: string,
  params: RouteParamsRawGeneric = {},
  query: LocationQueryRaw = {},
) => {
  return router.push({
    name,
    params,
    query,
  });
};

export const navigate = {} as NavType;

Object.keys(routeNames).forEach((key) => {
  const methodName = `goto${toPascalCase(key)}` as keyof NavType;
  // eslint-disable-next-line
  (navigate as any)[methodName] = (
    params: RouteParamsRawGeneric = {},
    query: LocationQueryRaw = {},
  ) => routeTo(routeNames[key as RouteNameKeys], params, query);
});

// Add goBack method
navigate.goBack = () => router.back();
