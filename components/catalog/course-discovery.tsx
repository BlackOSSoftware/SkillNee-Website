'use client';

import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, useTransition, type ReactNode } from 'react';
import {
  Check,
  ChartColumn,
  ChevronDown,
  Layers,
  Loader2,
  MonitorPlay,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { EASE_OUT_EXPO } from '@/lib/motion';
import type { CourseCategory, CourseListParams } from '@/lib/courses';

const LEVEL_OPTIONS = [
  { value: '', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const TYPE_OPTIONS = [
  { value: '', label: 'All Types' },
  { value: 'FREE', label: 'Free' },
  { value: 'PRE_RECORDED', label: 'Recorded' },
  { value: 'LIVE_SESSION', label: 'Live Session' },
];

const VISIBLE_CATEGORY_PILLS = 3;

function serialize(params: CourseListParams, page = 1) {
  const sp = new URLSearchParams();
  const { page: _page, limit: _limit, ...rest } = params;
  for (const [key, value] of Object.entries(rest)) {
    if (value === undefined || value === null || value === '') continue;
    sp.set(key, String(value));
  }
  if (page > 1) sp.set('page', String(page));
  return sp.toString();
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line/70 pt-5 first:border-t-0 first:pt-0">
      <h3 className="text-xs font-bold uppercase tracking-wide text-ink-subtle">{title}</h3>
      <div className="mt-3 space-y-1">{children}</div>
    </div>
  );
}

function FilterOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'group flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors',
        active
          ? 'bg-primary/10 font-semibold text-ink'
          : 'font-medium text-ink-muted hover:bg-surface-2 hover:text-ink'
      )}
    >
      <span
        className={cn(
          'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
          active ? 'border-primary bg-primary text-white' : 'border-line bg-surface'
        )}
        aria-hidden
      >
        {active ? <Check className="size-2.5" strokeWidth={3} /> : null}
      </span>
      <span className="truncate">{label}</span>
    </button>
  );
}

type FilterKey = 'categoryId' | 'level' | 'courseType';
type FilterValues = Record<FilterKey, string>;

function FilterPanel({
  categories,
  showTypeFilter,
  values,
  onSelect,
}: {
  categories: CourseCategory[];
  showTypeFilter: boolean;
  values: FilterValues;
  onSelect: (key: FilterKey, value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <FilterGroup title="Categories">
        <FilterOption
          label="All Categories"
          active={!values.categoryId}
          onClick={() => onSelect('categoryId', '')}
        />
        {categories.map((category) => (
          <FilterOption
            key={category.id}
            label={category.name}
            active={values.categoryId === category.id}
            onClick={() => onSelect('categoryId', category.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Course Level">
        {LEVEL_OPTIONS.map((option) => (
          <FilterOption
            key={option.value || 'all'}
            label={option.label}
            active={values.level === option.value}
            onClick={() => onSelect('level', option.value)}
          />
        ))}
      </FilterGroup>

      {showTypeFilter ? (
        <FilterGroup title="Course Type">
          {TYPE_OPTIONS.map((option) => (
            <FilterOption
              key={option.value || 'all'}
              label={option.label}
              active={values.courseType === option.value}
              onClick={() => onSelect('courseType', option.value)}
            />
          ))}
        </FilterGroup>
      ) : null}
    </div>
  );
}

function FilterPill({
  label,
  active,
  onClick,
  className,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex h-9 max-w-[220px] items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
        active
          ? 'border-transparent bg-linear-to-r from-[#a9c8f5] to-primary text-primary-fg shadow-[0_8px_18px_-10px_rgb(141_185_240/0.7)]'
          : 'border-line bg-surface text-ink-muted hover:border-primary/40 hover:text-ink',
        className
      )}
    >
      <span className="truncate">{label}</span>
      {children}
    </button>
  );
}

function TopbarGroupTitle({ icon: Icon, children }: { icon: typeof Layers; children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
      <Icon className="size-4 text-primary" aria-hidden />
      {children}
    </h3>
  );
}

function CategoryPills({
  categories,
  activeId,
  onSelect,
}: {
  categories: CourseCategory[];
  activeId: string;
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const visible = categories.slice(0, VISIBLE_CATEGORY_PILLS);
  const overflow = categories.slice(VISIBLE_CATEGORY_PILLS);
  const activeOverflow = overflow.find((category) => category.id === activeId);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <FilterPill label="All Categories" active={!activeId} onClick={() => onSelect('')} />
      {visible.map((category) => (
        <FilterPill
          key={category.id}
          label={category.name}
          active={activeId === category.id}
          onClick={() => onSelect(category.id)}
        />
      ))}
      {overflow.length ? (
        <div ref={menuRef} className="relative">
          <FilterPill
            label={activeOverflow?.name ?? 'More'}
            active={Boolean(activeOverflow)}
            onClick={() => setOpen((value) => !value)}
          >
            <ChevronDown
              className={cn('size-4 shrink-0 transition-transform', open && 'rotate-180')}
              aria-hidden
            />
          </FilterPill>
          <AnimatePresence>
            {open ? (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                className="absolute left-0 top-11 z-30 w-60 rounded-2xl border border-line bg-surface p-2 shadow-pop"
                role="menu"
              >
                {overflow.map((category) => (
                  <FilterOption
                    key={category.id}
                    label={category.name}
                    active={activeId === category.id}
                    onClick={() => {
                      setOpen(false);
                      onSelect(category.id);
                    }}
                  />
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}
    </div>
  );
}

function FilterTopbar({
  categories,
  showTypeFilter,
  values,
  onSelect,
}: {
  categories: CourseCategory[];
  showTypeFilter: boolean;
  values: FilterValues;
  onSelect: (key: FilterKey, value: string) => void;
}) {
  return (
    <div className="rounded-3xl border border-line/70 bg-surface/85 p-5 shadow-card backdrop-blur">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8">
        <div className="min-w-0">
          <TopbarGroupTitle icon={Layers}>Categories</TopbarGroupTitle>
          <CategoryPills
            categories={categories}
            activeId={values.categoryId}
            onSelect={(value) => onSelect('categoryId', value)}
          />
        </div>

        <div className="space-y-5 lg:border-l lg:border-line lg:pl-8">
          <div>
            <TopbarGroupTitle icon={ChartColumn}>Course Level</TopbarGroupTitle>
            <div className="mt-3 flex flex-wrap gap-2">
              {LEVEL_OPTIONS.map((option) => (
                <FilterPill
                  key={option.value || 'all'}
                  label={option.label}
                  active={values.level === option.value}
                  onClick={() => onSelect('level', option.value)}
                />
              ))}
            </div>
          </div>

          {showTypeFilter ? (
            <div>
              <TopbarGroupTitle icon={MonitorPlay}>Course Type</TopbarGroupTitle>
              <div className="mt-3 flex flex-wrap gap-2">
                {TYPE_OPTIONS.map((option) => (
                  <FilterPill
                    key={option.value || 'all'}
                    label={option.label}
                    active={values.courseType === option.value}
                    onClick={() => onSelect('courseType', option.value)}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function CourseDiscovery({
  categories,
  params,
  showTypeFilter = true,
  total,
  layout = 'sidebar',
  children,
}: {
  categories: CourseCategory[];
  params: CourseListParams;
  showTypeFilter?: boolean;
  total: number;
  /** `topbar` renders filters as pill rows above the results instead of a left sidebar. */
  layout?: 'sidebar' | 'topbar';
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [isPending, startTransition] = useTransition();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(params.search ?? '');
  const [draft, setDraft] = useState<FilterValues>({ categoryId: '', level: '', courseType: '' });
  const paramsRef = useRef(params);
  paramsRef.current = params;

  const navigate = useCallback(
    (updates: Partial<CourseListParams>) => {
      const merged: CourseListParams = { ...paramsRef.current, ...updates, page: 1 };
      const qs = serialize(merged, 1);
      startTransition(() => {
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
      setFiltersOpen(false);
    },
    [pathname, router]
  );

  // Keep the search box in sync when filters change elsewhere (clear-all, pagination).
  useEffect(() => {
    setSearchValue(params.search ?? '');
  }, [params.search]);

  // Debounced server-side search.
  useEffect(() => {
    const value = searchValue.trim();
    if (value === (params.search ?? '')) return;
    const timer = window.setTimeout(() => {
      navigate({ search: value || undefined });
    }, 450);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue]);

  // Lock background scroll while the drawer is open.
  useEffect(() => {
    if (!filtersOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [filtersOpen]);

  // Close the drawer on Escape.
  useEffect(() => {
    if (!filtersOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFiltersOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtersOpen]);

  const hasActiveFilters = Boolean(
    params.search || params.categoryId || params.level || (showTypeFilter && params.courseType)
  );

  const activeFilterCount =
    (params.categoryId ? 1 : 0) +
    (params.level ? 1 : 0) +
    (showTypeFilter && params.courseType ? 1 : 0);

  const clearAll = () => {
    setSearchValue('');
    navigate({
      search: undefined,
      categoryId: undefined,
      level: undefined,
      courseType: showTypeFilter ? undefined : params.courseType,
    });
  };

  const desktopValues: FilterValues = {
    categoryId: params.categoryId ?? '',
    level: params.level ?? '',
    courseType: params.courseType ?? '',
  };

  const desktopSelect = (key: FilterKey, value: string) => {
    const update: Partial<CourseListParams> = {};
    if (key === 'categoryId') update.categoryId = value || undefined;
    else if (key === 'level') update.level = value || undefined;
    else update.courseType = value || undefined;
    navigate(update);
  };

  const openDrawer = () => {
    setDraft({
      categoryId: params.categoryId ?? '',
      level: params.level ?? '',
      courseType: params.courseType ?? '',
    });
    setFiltersOpen(true);
  };

  const closeDrawer = () => setFiltersOpen(false);

  const draftSelect = (key: FilterKey, value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const clearDraft = () => {
    setDraft({
      categoryId: '',
      level: '',
      courseType: showTypeFilter ? '' : params.courseType ?? '',
    });
  };

  const applyFilters = () => {
    navigate({
      categoryId: draft.categoryId || undefined,
      level: draft.level || undefined,
      courseType: draft.courseType || undefined,
    });
  };

  const isTopbar = layout === 'topbar';

  const filterButton = (
    <button
      type="button"
      onClick={openDrawer}
      aria-expanded={filtersOpen}
      className="inline-flex h-10 items-center gap-2 rounded-lg border border-field-border bg-surface px-4 text-sm font-semibold text-ink shadow-sm transition hover:border-field-border-hover hover:bg-surface-2"
    >
      <SlidersHorizontal className="size-4" aria-hidden />
      Filters
      {activeFilterCount > 0 ? (
        <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-white">
          {activeFilterCount}
        </span>
      ) : null}
    </button>
  );

  const searchBox = (
    <div className={cn('relative w-full sm:max-w-sm', isTopbar && 'sm:max-w-xs lg:max-w-sm')}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
      <input
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder={isTopbar ? 'Search courses (e.g. CSV, Node.js...)' : 'Search courses by title, category or keyword...'}
        aria-label="Search courses"
        className={cn(
          'h-11 w-full border border-field-border bg-surface pl-10 pr-9 text-sm text-ink shadow-sm transition placeholder:text-ink-subtle hover:border-field-border-hover focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15',
          isTopbar ? 'rounded-full' : 'rounded-lg'
        )}
      />
      {searchValue ? (
        <button
          type="button"
          onClick={() => {
            setSearchValue('');
            navigate({ search: undefined });
          }}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-subtle transition hover:bg-surface-2 hover:text-ink"
        >
          <X className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );

  const results = (
    <div className="relative">
      {isPending ? (
        <div
          className="absolute inset-0 z-10 flex items-start justify-center rounded-2xl bg-surface/70 pt-24 backdrop-blur-[1px]"
          role="status"
          aria-label="Loading courses"
        >
          <Loader2 className="size-7 animate-spin text-primary" aria-hidden />
        </div>
      ) : null}
      {children}
    </div>
  );

  const drawer = (
    <AnimatePresence>
      {filtersOpen ? (
        <>
          <motion.div
            key="course-filter-backdrop"
            className="fixed inset-0 z-[55] bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={closeDrawer}
            aria-hidden
          />
          <motion.aside
            key="course-filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Course filters"
            className="fixed inset-y-0 left-0 z-[60] flex h-[100dvh] w-[85%] max-w-[360px] flex-col bg-white shadow-2xl"
            initial={reduceMotion ? { opacity: 0 } : { x: '-100%' }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-base font-bold text-ink">Filters</h2>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close filters"
                className="inline-flex size-9 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface-2 hover:text-ink"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {/* Scrollable filter content */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterPanel
                categories={categories}
                showTypeFilter={showTypeFilter}
                values={draft}
                onSelect={draftSelect}
              />
            </div>

            {/* Fixed bottom actions */}
            <div className="border-t border-line bg-white px-5 py-4">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={clearDraft}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-field-border bg-surface text-sm font-semibold text-ink transition hover:border-field-border-hover hover:bg-surface-2"
                >
                  Clear Filters
                </button>
                <button
                  type="button"
                  onClick={applyFilters}
                  className="inline-flex h-11 flex-[1.4] items-center justify-center rounded-lg bg-primary text-sm font-bold text-white shadow-sm transition hover:bg-primary-hover"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );

  if (isTopbar) {
    return (
      <>
        <div className="md:hidden">{filterButton}</div>
        <div className="hidden md:block">
          <FilterTopbar
            categories={categories}
            showTypeFilter={showTypeFilter}
            values={desktopValues}
            onSelect={desktopSelect}
          />
        </div>

        <div className="mb-6 mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <p className="flex items-baseline gap-2 text-base font-semibold text-ink-muted" aria-live="polite">
              <span className="text-3xl font-extrabold leading-none text-primary">{total}</span>
              {total === 1 ? 'course' : 'courses'} found
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-strong transition-colors hover:text-primary"
              >
                <X className="size-4" aria-hidden />
                Clear filters
              </button>
            ) : null}
          </div>
          {searchBox}
        </div>

        {results}
        {drawer}
      </>
    );
  }

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,20%)_minmax(0,80%)]">
        {/* Mobile / tablet filter button */}
        <div className="lg:hidden">{filterButton}</div>

        {/* Desktop sidebar */}
        <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
          <div className="rounded-2xl border border-line/70 bg-surface p-5 shadow-card">
            <FilterPanel
              categories={categories}
              showTypeFilter={showTypeFilter}
              values={desktopValues}
              onSelect={desktopSelect}
            />
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-strong transition-colors hover:text-primary"
              >
                <X className="size-4" aria-hidden />
                Clear all filters
              </button>
            ) : null}
          </div>
        </aside>

        {/* Content */}
        <div className="min-w-0">
          {/* Toolbar */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {searchBox}
            <p className="text-sm text-ink-muted" aria-live="polite">
              <span className="font-semibold text-ink">{total}</span> {total === 1 ? 'course' : 'courses'} found
            </p>
          </div>

          {/* Grid + pagination (server-rendered children) */}
          {results}
        </div>
      </div>

      {drawer}
    </>
  );
}
