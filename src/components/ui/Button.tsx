import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant =
  'primary' | 'accent' | 'lilac' | 'secondary' | 'compactPrimary' | 'compactSecondary';

const VARIANT_CLASSES: Readonly<Record<ButtonVariant, string>> = {
  primary: 'bg-accent text-on-accent px-6 py-3 text-[15px]',
  accent: 'bg-surface-alt text-text px-6 py-3 text-[15px]',
  lilac: 'bg-accent text-on-accent px-6 py-3 text-[15px]',
  secondary: 'bg-surface text-text px-6 py-3 text-[15px]',
  compactPrimary: 'bg-accent text-on-accent px-4 py-2 text-sm',
  compactSecondary: 'bg-surface text-text px-4 py-2 text-sm',
};

const BASE_CLASSES =
  'nb-interactive nb-focus inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-bold tracking-tight disabled:cursor-not-allowed disabled:opacity-50';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children?: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest;
    if (href.startsWith('/')) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type, ...buttonProps } = rest;
  return (
    <button type={type === 'submit' ? 'submit' : 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
