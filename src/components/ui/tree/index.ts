import { cva, type VariantProps } from 'class-variance-authority';

export const treeVariants = cva('w-full select-none outline-none', {
  variants: {
    size: {
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const treeItemVariants = cva(
  `
  flex items-center gap-1 rounded-md px-2 
  cursor-pointer select-none
  transition-colors
  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
  font-bold
  `,
  {
    variants: {
      variant: {
        default: '',
        ghost: 'hover:bg-muted',
      },
      size: {
        sm: 'h-6 text-xs',
        md: 'h-7 text-sm',
        lg: 'h-8 text-base',
      },
      selected: {
        true: 'bg-accent text-accent-foreground',
        false: 'underline-offset-4 decoration-2 hover:underline underline-accent',
      },
      disabled: {
        true: 'pointer-events-none opacity-50',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

export type TreeVariants = VariantProps<typeof treeVariants>;
export type TreeItemVariants = VariantProps<typeof treeItemVariants>;
