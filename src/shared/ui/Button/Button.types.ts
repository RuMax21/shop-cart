import type { ReactNode } from 'react';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  size?: ButtonSize;
  radius?: ButtonRadius;
  loading?: boolean;
  fullWidth?: boolean;
}
