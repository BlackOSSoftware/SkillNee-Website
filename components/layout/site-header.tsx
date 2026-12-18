'use client';

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, LogIn, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/brand/logo';
import { studentLoginUrl, studentRegisterUrl } from '@/lib/auth';
import { ButtonLink } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import type { CourseCategory } from '@/lib/courses';
import type { NavbarService } from '@/lib/services';
import { PRIMARY_NAV, navIconForHref, type NavItem } from '@/lib/site';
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

/* ---------- Animated nav link with liquid glass styling ---------- */
function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35',
        active
          ? 'bg-white/40 text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] backdrop-blur-sm'
          : 'text-ink-muted hover:bg-primary-strong/15 hover:text-ink hover:shadow-md hover:-translate-y-px hover:backdrop-blur-sm'
      )}
    >
      <span className="relative inline-flex items-center gap-1.5">
        {item.icon ? (
          <item.icon
            className={cn('size-4 shrink-0 transition-colors duration-200', active ? 'text-primary' : 'text-ink-muted/70 group-hover:text-ink')}
            aria-hidden
          />
        ) : null}
        {item.label}
        {/* Animated underline */}
        <motion.span
          className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-linear-to-r from-primary to-primary-strong"
          initial={false}
          animate={{
            scaleX: active ? 1 : 0,
            opacity: active ? 1 : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
            ease: EASE_OUT_EXPO,
          }}
        />
        {/* Hover underline */}
        {!active && (
          <span
            className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-ink/20 transition-transform duration-300 ease-out group-hover:scale-x-100"
            aria-hidden
          />
        )}
      </span>
      {item.children?.length ? (
        <ChevronDown
          className={cn(
            'size-3.5 opacity-60 transition-transform duration-200',
            active && 'rotate-180 opacity-100'
          )}
          aria-hidden
        />
      ) : null}
    </Link>
  );
}

/* ---------- Dropdown menu item — liquid glass ---------- */
function DropdownItem({
  child,
  onNavigate,
}: {
  child: NavItem;
  onNavigate?: () => void;
}) {
  const Icon = child.icon ?? navIconForHref(child.href);
  return (
    <Link
      href={child.href}
      onClick={onNavigate}
      className="group/item relative block overflow-hidden rounded-xl px-4 py-3 text-sm font-semibold text-ink-muted transition-all duration-200 hover:bg-primary-strong/15 hover:text-ink hover:shadow-sm"
    >
      {/* Left accent bar */}
      <span
        className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-primary-strong opacity-0 transition-all duration-200 group-hover/item:opacity-100"
        aria-hidden
      />
      {/* Soft glow on hover */}
      <span
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-primary-strong/10 to-transparent opacity-0 transition-opacity duration-200 group-hover/item:opacity-100"
        aria-hidden
      />
      <span className="relative flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2.5">
          {Icon ? (
            <span className="flex size-7 items-center justify-center rounded-lg bg-ink/5 transition-colors duration-200 group-hover/item:bg-primary-strong/15">
              <Icon className="size-4 shrink-0 text-ink-muted/60 transition-colors group-hover/item:text-primary" aria-hidden />
            </span>
          ) : null}
          {child.label}
        </span>
        <ArrowRight className="size-3.5 opacity-0 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:opacity-100 group-hover/item:text-primary" aria-hidden />
      </span>
    </Link>
  );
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
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection for navbar behavior
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);
  const headerScale = useTransform(scrollY, [0, 100], [1, 0.98]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close any hover dropdown after client-side navigation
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
    <motion.header
      className="sticky top-0 z-40"
      style={{
        opacity: headerOpacity,
      }}
    >
      {/* Liquid Glass Navbar */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        className={cn(
          'relative transition-all duration-500',
          scrolled
            ? 'border-b border-white/20 bg-white/85 shadow-[0_8px_32px_-8px_rgb(15_23_42/0.12),0_2px_8px_-2px_rgb(15_23_42/0.08)] backdrop-blur-2xl'
            : 'border-b border-white/10 bg-white/65 backdrop-blur-xl'
        )}
      >
        {/* Glass surface highlights */}
        <div className="pointer-events-none absolute inset-0">
          {/* Top edge highlight */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/60 to-transparent" />
          {/* Subtle inner glow */}
          <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent" />
          {/* Bottom edge shadow */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-black/5 to-transparent" />
        </div>

        <div className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="group flex items-center rounded-xl px-3 py-2 transition-all duration-200 hover:bg-white/50"
              aria-label="SkillBee home"
            >
              <Logo variant="compact" height={36} priority />
            </Link>
          </motion.div>

          {/* Desktop Navigation — centered */}
          <motion.nav
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const active = isActive(pathname, item);
              const hasChildren = Boolean(item.children?.length);
              const menuOpen = openMenu === item.href;

              if (hasChildren) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(item.href)}
                    onMouseLeave={() => setOpenMenu((current) => (current === item.href ? null : current))}
                  >
                    <NavLink item={item} active={active} />
                    {/* Dropdown */}
                    <AnimatePresence>
                      {menuOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                          className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3"
                        >
                          <div
                            className={cn(
                              'rounded-2xl border border-white/20 bg-white/90 p-2 shadow-[0_16px_48px_-12px_rgb(15_23_42/0.2)] backdrop-blur-2xl',
                              item.href === '/services' ? 'max-h-80 w-72 overflow-y-auto' : 'w-60'
                            )}
                          >
                            {/* Glass highlight */}
                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-b from-white/30 to-transparent" />
                            {item.children!.map((child) => (
                              <DropdownItem key={child.href} child={child} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return <NavLink key={item.href} item={item} active={active} />;
            })}
          </motion.nav>

          {/* Desktop Actions */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT_EXPO }}
            className="hidden items-center gap-3 lg:flex"
          >
            <Link
              href={studentLoginUrl}
              className="group relative inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/20 px-4 py-2.5 text-sm font-semibold text-ink-muted backdrop-blur-sm transition-all duration-300 hover:border-white/50 hover:bg-white/40 hover:text-ink"
            >
              <LogIn className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" aria-hidden />
              Log in
              <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-ink/20 transition-transform duration-300 ease-out group-hover:scale-x-100" aria-hidden />
            </Link>
            <ButtonLink
              href={studentRegisterUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className="group relative overflow-hidden rounded-xl bg-primary shadow-[0_4px_16px_-4px_rgb(37_99_235/0.4)] transition-all duration-300 hover:shadow-[0_8px_24px_-6px_rgb(37_99_235/0.5)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get started
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </span>
              {/* Glass highlight on button */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/20 to-transparent" />
              <motion.span
                className="absolute inset-0 bg-linear-to-r from-white/25 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              />
            </ButtonLink>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.35 }}
            type="button"
            className="flex size-10 items-center justify-center rounded-xl border border-white/30 bg-white/20 text-ink backdrop-blur-sm transition-all duration-200 hover:bg-white/40 hover:scale-105 active:scale-95 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="close"
                  initial={reduceMotion ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="size-5" aria-hidden />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={reduceMotion ? false : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="size-5" aria-hidden />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      {/* Mobile Menu — Liquid Glass */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-b border-white/20 bg-white/85 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="relative rounded-2xl border border-white/20 bg-white/90 p-4 shadow-[0_16px_48px_-12px_rgb(15_23_42/0.2)] backdrop-blur-2xl"
              >
                {/* Glass highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-b from-white/30 to-transparent" />
                <nav className="relative grid gap-1" aria-label="Mobile navigation">
                  {navItems.map((item, index) => {
                    const active = isActive(pathname, item);
                    const hasChildren = Boolean(item.children?.length);
                    const subOpen = mobileSub === item.href;
                    const ItemIcon = item.icon ?? navIconForHref(item.href);

                    return (
                      <motion.div
                        key={item.href}
                        initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.04 }}
                      >
                        <div className="flex items-center gap-1">
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'group block flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200',
                              active
                                ? 'bg-primary-strong/15 text-ink'
                                : 'text-ink-muted hover:bg-primary-strong/15 hover:text-ink'
                            )}
                          >
                            <span className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-2.5">
                                {ItemIcon ? (
                                  <ItemIcon
                                    className={cn('size-4 shrink-0 transition-colors', active ? 'text-primary' : 'text-ink-muted/60 group-hover:text-primary')}
                                    aria-hidden
                                  />
                                ) : null}
                                {item.label}
                              </span>
                              {active && (
                                <motion.span
                                  layoutId="mobile-active-dot"
                                  className="size-2 rounded-full bg-primary"
                                />
                              )}
                            </span>
                          </Link>
                          {hasChildren && (
                            <button
                              type="button"
                              onClick={() => setMobileSub(subOpen ? null : item.href)}
                              aria-expanded={subOpen}
                              aria-label={`${subOpen ? 'Collapse' : 'Expand'} ${item.label} submenu`}
                              className="flex size-10 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-white/50 hover:text-ink"
                            >
                              <ChevronDown
                                className={cn('size-4 transition-transform duration-200', subOpen && 'rotate-180')}
                                aria-hidden
                              />
                            </button>
                          )}
                        </div>
                        <AnimatePresence>
                          {hasChildren && subOpen && (
                            <motion.div
                              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                              className="overflow-hidden"
                            >
                              <div className="ml-4 mt-1 grid gap-1 border-l-2 border-primary/20 pl-4">
                                {item.children!.map((child) => {
                                  const ChildIcon = navIconForHref(child.href);
                                  return (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      onClick={() => setOpen(false)}
                                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold text-ink-muted transition-all duration-200 hover:bg-primary-strong/15 hover:text-ink"
                                    >
                                      {ChildIcon ? <ChildIcon className="size-4 shrink-0 text-ink-muted/50" aria-hidden /> : null}
                                      {child.label}
                                    </Link>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </nav>
                <div className="relative mt-4 grid gap-2 border-t border-white/20 pt-4 sm:grid-cols-2">
                  <ButtonLink
                    href={studentLoginUrl}
                    variant="secondary"
                    size="md"
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    <LogIn className="size-4" aria-hidden />
                    Log in
                  </ButtonLink>
                  <ButtonLink
                    href={studentRegisterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="md"
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    Get started
                    <ArrowRight className="size-4" aria-hidden />
                  </ButtonLink>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
