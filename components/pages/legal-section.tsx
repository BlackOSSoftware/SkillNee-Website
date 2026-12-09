import type { ReactNode } from 'react';

/** Editorial legal-document section: H2 + readable body with styled lists/links. */
export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="border-t border-line/70 pt-10 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-semibold tracking-tight text-ink">{heading}</h2>
      <div className="mt-5 space-y-4 text-base leading-8 text-ink-muted [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:tracking-tight [&_h3]:text-ink [&_li]:relative [&_li]:pl-5 [&_ul]:mt-4 [&_ul]:space-y-2.5 [&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:top-[0.7em] [&_ul>li]:before:h-1.5 [&_ul>li]:before:w-1.5 [&_ul>li]:before:rounded-full [&_ul>li]:before:bg-primary/50">
        {children}
      </div>
    </section>
  );
}
