'use client';

import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, useTransition, type ReactNode } from 'react';
import { Check, Loader2, Search, SlidersHorizontal, X } from 'lucide-react';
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

export function CourseDiscovery({
  categories,
  params,
  showTypeFilter = true,
  total,
  children,
}: {
  categories: CourseCategory[];
  params: CourseListParams;
  showTypeFilter?: boolean;
  total: number;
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

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,20%)_minmax(0,80%)]">
        {/* Mobile / tablet filter button */}
        <div className="lg:hidden">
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
        </div>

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
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
              <input
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search courses by title, category or keyword..."
                aria-label="Search courses"
                className="h-11 w-full rounded-lg border border-field-border bg-surface pl-9 pr-9 text-sm text-ink shadow-sm transition placeholder:text-ink-subtle hover:border-field-border-hover focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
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
            <p className="text-sm text-ink-muted" aria-live="polite">
              <span className="font-semibold text-ink">{total}</span> {total === 1 ? 'course' : 'courses'} found
            </p>
          </div>

          {/* Grid + pagination (server-rendered children) */}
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
        </div>
      </div>

      {/* Mobile / tablet left slide-in filter drawer */}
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
    </>
  );
}
