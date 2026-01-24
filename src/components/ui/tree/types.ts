export type TreeNode = {
  id: string;
  label: string;
  children?: TreeNode[];
  path: string;
  icon?: string;
  disabled?: boolean;
};
