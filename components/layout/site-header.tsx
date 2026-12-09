'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, LogIn, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/brand/logo';
import { studentLoginUrl, studentRegisterUrl } from '@/lib/auth';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/section';
import { cn } from '@/lib/cn';
import type { CourseCategory } from '@/lib/courses';
import type { NavbarService } from '@/lib/services';
import { PRIMARY_NAV, type NavItem } from '@/lib/site';
import { EASE_OUT_EXPO } from '@/lib/motion';

function pathOnly(href: string) {
  return href.split('?')[0];
}

function isActive(pathname: string, item: NavItem) {
  const href = pathOnly(item.href);
  const self = href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  if (self) return true;
  return (item.children ?? []).some((child) => {
    const childHref = pathOnly(child.href);
    return childHref !== '/' && (pathname === childHref || pathname.startsWith(`${childHref}/`));
  });
}

export function SiteHeader({
  categories = [],
  services = [],
}: {
  categories?: CourseCategory[];
  services?: NavbarService[];
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  // Close any hover dropdown after client-side navigation — the pointer is
  // often still over the nav item, so pure CSS :hover would keep it open.
  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  const navItems = PRIMARY_NAV.map((item) => {
    if (item.href === '/services') {
      const children =
        services.length > 0
          ? services.map((s) => ({ label: s.title, href: s.href }))
          : categories.map((category) => ({
              label: category.name,
              href: `/services/${category.slug}`,
            }));
      return { ...item, children };
    }
    return item;
  });

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 shadow-[0_1px_0_rgb(38_40_66/0.05),0_8px_24px_-16px_rgb(38_40_66/0.22)] backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35" aria-label="SkillBee home">
          <Logo variant="compact" height={36} priority />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active = isActive(pathname, item);
            const linkClass = cn(
              'inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35',
              active ? 'bg-primary/10 text-primary' : 'text-ink hover:bg-surface-2'
            );
            if (item.children?.length) {
              const menuOpen = openMenu === item.href;
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.href)}
                  onMouseLeave={() => setOpenMenu((current) => (current === item.href ? null : current))}
                >
                  <Link href={item.href} aria-current={active ? 'page' : undefined} className={linkClass}>
                    {item.label}
                    <ChevronDown className={cn('size-3.5 opacity-70 transition-transform duration-200', menuOpen && 'rotate-180')} aria-hidden />
                  </Link>
                  <div
                    className={cn(
                      'absolute left-0 top-full z-50 translate-y-1 pt-2 transition duration-200 ease-out',
                      menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible opacity-0'
                    )}
                  >
                    <div
                      className={cn(
                        'rounded-2xl border border-line/80 bg-white p-2 shadow-pop',
                        item.href === '/services' ? 'max-h-80 w-72 overflow-y-auto' : 'w-56'
                      )}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3.5 py-2.5 text-[13px] font-medium text-ink-muted transition-all duration-200 hover:bg-primary/5 hover:text-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={linkClass}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={studentLoginUrl} variant="secondary" size="md">
            <LogIn className="size-4" aria-hidden />
            Log in
          </ButtonLink>
          <ButtonLink href={studentRegisterUrl} target="_blank" rel="noopener noreferrer" size="md">
            Get started
            <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <Container className="py-4">
              <nav className="grid gap-1" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const active = isActive(pathname, item);
                  const hasChildren = Boolean(item.children?.length);
                  const subOpen = mobileSub === item.href;
                  return (
                    <div key={item.href}>
                      <div className="flex items-center gap-1">
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'block flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                            active ? 'bg-primary/10 text-primary' : 'text-ink hover:bg-surface-2'
                          )}
                        >
                          {item.label}
                        </Link>
                        {hasChildren ? (
                          <button
                            type="button"
                            onClick={() => setMobileSub(subOpen ? null : item.href)}
                            aria-expanded={subOpen}
                            aria-label={`${subOpen ? 'Collapse' : 'Expand'} ${item.label} submenu`}
                            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
                          >
                            <ChevronDown
                              className={cn('size-4 transition-transform duration-200', subOpen && 'rotate-180')}
                              aria-hidden
                            />
                          </button>
                        ) : null}
                      </div>
                      <AnimatePresence initial={false}>
                        {hasChildren && subOpen ? (
                          <motion.div
                            key={`sub-${item.href}`}
                            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 mt-1 grid gap-1 border-l border-line pl-3">
                              {item.children!.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <ButtonLink href={studentLoginUrl} variant="secondary" size="md" className="w-full" onClick={() => setOpen(false)}>
                  <LogIn className="size-4" aria-hidden />
                  Log in
                </ButtonLink>
                <ButtonLink href={studentRegisterUrl} target="_blank" rel="noopener noreferrer" size="md" className="w-full" onClick={() => setOpen(false)}>
                  Get started
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
