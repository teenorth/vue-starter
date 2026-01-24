import { ref, computed, provide, inject } from 'vue';

const TREE_CTX = Symbol('TreeContext');

export const useTreeRoot = (options?: {
  expanded?: string[];
  defaultExpanded?: string[];
  onExpandedChange?: (ids: string[]) => void;
}) => {
  const expanded = ref<Set<string>>(new Set(options?.expanded ?? options?.defaultExpanded ?? []));

  const selectedId = ref<string | null>(null);
  const focusedId = ref<string | null>(null);

  const toggle = (id: string) => {
    expanded.value.has(id) ? expanded.value.delete(id) : expanded.value.add(id);

    options?.onExpandedChange?.([...expanded.value]);
  };

  const select = (id: string) => {
    selectedId.value = id;
    focusedId.value = id;
  };

  provide(TREE_CTX, {
    expanded,
    selectedId,
    focusedId,
    toggle,
    select,
  });

  return {
    expanded,
    selectedId,
    focusedId,
    toggle,
    select,
    rootProps: {
      role: 'tree',
      tabindex: 0,
    },
  };
};

export const useTreeItem = (options: { id: string; hasChildren: boolean; disabled?: boolean }) => {
  const tree = inject<any>(TREE_CTX);
  if (!tree) {
    throw new Error('useTreeItem must be used within useTreeRoot');
  }

  const isExpanded = computed(() => tree.expanded.value.has(options.id));

  const isSelected = computed(() => tree.selectedId.value === options.id);

  const isFocused = computed(() => tree.focusedId.value === options.id);

  const onKeydown = (e: KeyboardEvent) => {
    if (options.disabled) return;

    switch (e.key) {
      case 'ArrowRight':
        if (options.hasChildren && !isExpanded.value) {
          tree.toggle(options.id);
        }
        break;

      case 'ArrowLeft':
        if (options.hasChildren && isExpanded.value) {
          tree.toggle(options.id);
        }
        break;

      case 'Enter':
      case ' ':
        tree.select(options.id);
        break;
    }
  };

  const onClick = () => {
    if (options.disabled) return;

    if (options.hasChildren) {
      tree.toggle(options.id);
    } else {
      tree.select(options.id);
    }
  };

  const onFocus = () => {
    tree.focusedId.value = options.id;
  };

  return {
    isExpanded,
    isSelected,
    isFocused,
    itemProps: {
      role: 'treeitem',
      tabindex: isFocused.value ? 0 : -1,
      'aria-expanded': options.hasChildren ? isExpanded.value : undefined,
      'aria-selected': isSelected.value,
      'aria-disabled': options.disabled,
      onKeydown,
      onClick,
      onFocus,
    },
  };
};
