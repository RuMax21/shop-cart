import type { ButtonProps } from './Button.types';
import styles from './Button.module.scss';

export function Button({
  children,
  className,
  onClick,
  size = 'md',
  radius,
  loading = false,
  fullWidth = true
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[size],
    styles[`radius-${radius}`],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} onClick={onClick}>
      {loading ? <span>loading..</span> : children}
    </button>
  );
}
