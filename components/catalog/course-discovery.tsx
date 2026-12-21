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

function FilterGroup({ title, icon: Icon, children }: { title: string; icon: typeof Layers; children: ReactNode }) {
  return (
    <div className="border-t border-[#d8d5ee] pt-4 first:border-t-0 first:pt-0">
      <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
        <Icon className="size-3.5 text-[#2f5a94]" aria-hidden />
        {title}
      </h3>
      <div className="mt-2.5 space-y-0.5">{children}</div>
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
        'group relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-all duration-200',
        active
          ? 'bg-linear-to-r from-[#8DB9F0]/45 via-[#E9E8F8] to-[#F5B69E]/35 font-bold text-slate-950 shadow-[inset_0_0_0_1px_rgb(141_185_240/0.6)]'
          : 'font-medium text-slate-700 hover:translate-x-0.5 hover:bg-[#f3f2fc] hover:text-slate-950'
      )}
    >
      <span
        className={cn(
          'flex size-[18px] shrink-0 items-center justify-center rounded-md border transition-colors',
          active ? 'border-transparent bg-linear-to-br from-[#8DB9F0] to-[#F5B69E] text-[#16233f]' : 'border-[#cfcbe8] bg-white group-hover:border-[#8DB9F0]'
        )}
        aria-hidden
      >
        {active ? <Check className="size-3" strokeWidth={3} /> : null}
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
      <FilterGroup title="Categories" icon={Layers}>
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

      <FilterGroup title="Course Level" icon={ChartColumn}>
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
        <FilterGroup title="Course Type" icon={MonitorPlay}>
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
  const [syncedSearch, setSyncedSearch] = useState(params.search);
  const paramsRef = useRef(params);
  useEffect(() => {
    paramsRef.current = params;
  });

  // Keep the search box in sync when filters change elsewhere (clear-all, pagination).
  if (params.search !== syncedSearch) {
    setSyncedSearch(params.search);
    setSearchValue(params.search ?? '');
  }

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
      className="inline-flex h-11 items-center gap-2 rounded-full border border-[#8DB9F0] bg-white px-5 text-sm font-semibold text-slate-900 shadow-sm transition hover:shadow-[0_12px_24px_-14px_rgb(47_90_148/0.6)]"
    >
      <SlidersHorizontal className="size-4 text-[#2f5a94]" aria-hidden />
      Filters
      {activeFilterCount > 0 ? (
        <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-linear-to-r from-[#8DB9F0] to-[#F5B69E] px-1.5 text-[11px] font-bold text-[#16233f]">
          {activeFilterCount}
        </span>
      ) : null}
    </button>
  );

  const searchBox = (
    <div className={cn('relative w-full sm:max-w-sm', isTopbar && 'sm:max-w-xs lg:max-w-sm')}>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#2f5a94]" aria-hidden />
      <input
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder={isTopbar ? 'Search courses (e.g. CSV, Node.js...)' : 'Search courses by title, category or keyword...'}
        aria-label="Search courses"
        className="h-12 w-full rounded-full border border-[#d8d5ee] bg-white pl-11 pr-10 text-sm text-slate-900 shadow-[0_10px_24px_-18px_rgb(30_41_80/0.5)] transition placeholder:text-slate-500 hover:border-[#8DB9F0] focus:border-[#8DB9F0] focus:outline-none focus:ring-4 focus:ring-[#8DB9F0]/25"
      />
      {searchValue ? (
        <button
          type="button"
          onClick={() => {
            setSearchValue('');
            navigate({ search: undefined });
          }}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 transition hover:bg-[#E9E8F8] hover:text-slate-900"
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
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-field-border bg-surface text-sm font-semibold text-ink transition hover:border-field-border-hover hover:bg-surface-2"
                >
                  Clear Filters
                </button>
                <button
                  type="button"
                  onClick={applyFilters}
                  className="inline-flex h-11 flex-[1.4] items-center justify-center rounded-full bg-linear-to-r from-[#8DB9F0] to-[#F5B69E] text-sm font-bold text-[#16233f] shadow-sm transition hover:brightness-105"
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
      <div className="grid gap-6 lg:grid-cols-[minmax(0,270px)_minmax(0,1fr)] lg:gap-8">
        {/* Desktop sidebar */}
        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="hidden lg:sticky lg:top-24 lg:block lg:self-start"
        >
          <div className="overflow-hidden rounded-3xl border border-white bg-white/80 shadow-[0_24px_50px_-30px_rgb(30_41_80/0.45)] backdrop-blur-xl">
            <div className="nav-aurora relative overflow-hidden px-5 py-4 text-white">
              <div className="pointer-events-none absolute -right-8 -top-10 size-28 rounded-full bg-[#F5B69E]/30 blur-2xl" aria-hidden />
              <p className="relative flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                <SlidersHorizontal className="size-3.5 text-[#F5B69E]" aria-hidden />
                Refine results
              </p>
              <p className="relative mt-1 text-lg font-bold">Course Categories</p>
            </div>
            <div className="max-h-[calc(100vh-14rem)] overflow-y-auto p-4 [scrollbar-width:thin]">
              <FilterPanel
                categories={categories}
                showTypeFilter={showTypeFilter}
                values={desktopValues}
                onSelect={desktopSelect}
              />
            </div>
            {hasActiveFilters ? (
              <div className="border-t border-[#d8d5ee] p-3">
                <button
                  type="button"
                  onClick={clearAll}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-950 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1c2340]"
                >
                  <X className="size-4" aria-hidden />
                  Clear all filters
                </button>
              </div>
            ) : null}
          </div>
        </motion.aside>

        {/* Content */}
        <div className="min-w-0">
          {/* Toolbar */}
          <div className="mb-5 flex flex-col gap-3 rounded-3xl border border-white bg-white/70 p-3 shadow-[0_18px_40px_-30px_rgb(30_41_80/0.5)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:pl-5">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-baseline gap-2 text-sm font-semibold text-slate-700" aria-live="polite">
                <span className="bg-linear-to-r from-[#2f5f9e] to-[#b5583a] bg-clip-text text-2xl font-extrabold leading-none text-transparent">{total}</span>
                {total === 1 ? 'course' : 'courses'} found
              </p>
              <div className="lg:hidden">{filterButton}</div>
            </div>
            {searchBox}
          </div>

          {/* Grid + pagination (server-rendered children) */}
          {results}
        </div>
      </div>

      {drawer}
    </>
  );
}
