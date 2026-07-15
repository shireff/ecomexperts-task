import { cx } from '../utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'outline' | 'primary' | 'ghost' | 'pill';
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center cursor-pointer text-nowrap transition-colors duration-fast ' +
    'focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed';

  const variants: Record<string, string> = {
    outline:
      'py-[5px] px-6 rounded-[7px] btn-outline h-[39px] gap-[10px] ' +
      'type-next-btn hover:bg-brand-light',


    primary:
      'h-[48px] py-[13px] px-4 rounded-[4px] bg-brand hover:bg-brand-hover gap-2 type-checkout',

    ghost: 'type-save-link hover:underline',

    pill:
      'py-[5px] px-2 rounded-pill bg-brand hover:bg-brand-hover type-financing gap-2.5 overflow-hidden',
  };

  return (
    <button
      type="button"
      className={cx(base, variants[variant], fullWidth ? 'w-full' : '', className)}
      {...props}
    >
      {children}
    </button>
  );
}
