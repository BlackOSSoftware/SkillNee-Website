import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Section({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <section className={cn('py-16 sm:py-20 lg:py-24', className)} {...rest} />;
}

export function Container({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)} {...rest} />;
}

type EyebrowTone = 'primary' | 'brand' | 'sky' | 'ink';

const eyebrowTones: Record<EyebrowTone, string> = {
  primary: 'text-primary',
  brand: 'text-brand-soft',
  sky: 'text-sky-300',
  ink: 'text-ink-subtle',
};

/**
 * Premium eyebrow — a quiet introductory label above a heading.
 * Plain text only: no pills, dots, uppercase or wide tracking.
 */
export function Eyebrow({
  children,
  tone = 'primary',
  className,
}: {
  children: ReactNode;
  tone?: EyebrowTone;
  className?: string;
}) {
  return <p className={cn('text-sm font-semibold', eyebrowTones[tone], className)}>{children}</p>;
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = 'left', className }: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? <Eyebrow className={cn(centered && 'text-center')}>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">{title}</h2>
      {description ? <div className={cn('mt-4 text-base leading-7 text-ink-muted', centered && 'mx-auto max-w-2xl')}>{description}</div> : null}
    </div>
  );
}
