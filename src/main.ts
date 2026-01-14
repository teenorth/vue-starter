import { ViteSSG } from 'vite-ssg';
import { createPinia } from 'pinia';

import App from '@/App.vue';
import { routes } from '@/router/routes';
import '@/assets/main.css';

export const createApp = ViteSSG(App, { routes }, ({ app, router }) => {
  app.use(createPinia());
});
