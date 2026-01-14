import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', () => {
  const initialised = ref(false);

  const init = () => {
    initialised.value = true;
  };

  return { initialised, init };
});
