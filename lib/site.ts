import {
  BarChart3,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  Calculator,
  Camera,
  Cloud,
  Code,
  FileText,
  FlaskConical,
  Gift,
  Globe,
  GraduationCap,
  Handshake,
  HeartPulse,
  Home,
  Languages,
  Layers,
  Lightbulb,
  Lock,
  Megaphone,
  MonitorPlay,
  MonitorSmartphone,
  Music,
  Newspaper,
  Palette,
  PenTool,
  Phone,
  Presentation,
  Rocket,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';

/** Primary public navigation — keep in sync with header/footer. */
export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  /** One-line summary shown in the header mega menu. */
  description?: string;
  children?: NavItem[];
}

export const ABOUT_NAV: NavItem[] = [
  { label: 'Why SkillBee', href: '/about/why-skillbee', icon: Sparkles, description: 'What makes our training different' },
  { label: 'Company', href: '/about/company', icon: Building2, description: 'Our story, mission and team' },
  { label: 'Our Business', href: '/about/our-business', icon: Handshake, description: 'Industries and partners we serve' },
  { label: 'Career', href: '/about/career', icon: Rocket, description: 'Open roles — grow with us' },
  { label: 'Testimonials', href: '/about/testimonials', icon: Star, description: 'Hear it from our learners' },
];

export const COURSES_NAV: NavItem[] = [
  { label: 'Free Courses', href: '/courses?courseType=FREE', icon: Gift, description: 'Start learning at zero cost' },
  { label: 'Recorded Courses', href: '/prerecorded-courses', icon: MonitorPlay, description: 'Learn at your own pace, anytime' },
  { label: 'Live Sessions', href: '/live-sessions', icon: Video, description: 'Instructor-led classes in real time' },
];

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'About Us', href: '/about', icon: Building2, children: ABOUT_NAV },
  { label: 'Services', href: '/services', icon: Briefcase },
  { label: 'Courses', href: '/courses', icon: GraduationCap, children: COURSES_NAV },
  { label: 'Contact Us', href: '/contact', icon: Phone },
  { label: 'Blogs', href: '/blogs', icon: Newspaper },
];

export const FOOTER_NAV: NavItem[] = [
  { label: 'About Us', href: '/about', icon: Building2 },
  { label: 'Services', href: '/services', icon: Layers },
  { label: 'All Courses', href: '/courses', icon: GraduationCap },
  { label: 'Live Sessions', href: '/live-sessions', icon: Video },
  { label: 'Prerecorded Courses', href: '/prerecorded-courses', icon: MonitorPlay },
  { label: 'Instructors', href: '/instructors', icon: Users },
  { label: 'Blogs', href: '/blogs', icon: Newspaper },
  { label: 'Contact Us', href: '/contact', icon: Phone },
  { label: 'Privacy Policy', href: '/privacy-policy', icon: ShieldCheck },
  { label: 'Terms & Conditions', href: '/terms', icon: FileText },
];

export const LEGAL_NAV: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy', icon: ShieldCheck },
  { label: 'Refund & Returns Policy', href: '/refund-and-returns', icon: RotateCcw },
  { label: 'Terms & Conditions', href: '/terms-and-conditions', icon: FileText },
];

/* ---------- Slug → icon resolution (services / categories) ---------- */

const SLUG_ICON_RULES: Array<{ keywords: string[]; icon: LucideIcon }> = [
  { keywords: ['marketing'], icon: Megaphone },
  { keywords: ['data', 'analytic', 'statistics'], icon: BarChart3 },
  { keywords: ['ai', 'artificial', 'intelligence', 'machine-learning', 'ml'], icon: BrainCircuit },
  { keywords: ['cyber', 'security', 'ethical-hacking'], icon: Lock },
  { keywords: ['cloud'], icon: Cloud },
  { keywords: ['design', 'ui', 'ux', 'graphic', 'photoshop', 'illustrator'], icon: Palette },
  { keywords: ['web', 'software', 'app', 'application', 'development', 'fullstack', 'frontend', 'backend'], icon: Code },
  { keywords: ['python', 'java', 'javascript', 'programming', 'coding', 'cpp', 'c++', 'dotnet'], icon: Code },
  { keywords: ['excel', 'account', 'tally', 'gst', 'tax'], icon: Calculator },
  { keywords: ['english', 'language', 'communication', 'spoken'], icon: Languages },
  { keywords: ['finance', 'investment', 'stock', 'trading'], icon: TrendingUp },
  { keywords: ['management', 'leadership', 'mba', 'business-admin'], icon: Presentation },
  { keywords: ['video', 'film', 'editing'], icon: Video },
  { keywords: ['music', 'audio'], icon: Music },
  { keywords: ['photo', 'camera', 'photography'], icon: Camera },
  { keywords: ['health', 'fitness', 'yoga', 'nutrition'], icon: HeartPulse },
  { keywords: ['digital'], icon: MonitorSmartphone },
];

/** Generic learning icons cycled as fallback so sibling links never share one icon. */
const FALLBACK_ICONS: LucideIcon[] = [BookOpen, GraduationCap, PenTool, FlaskConical, Globe, Lightbulb];

/** Pick a meaningful icon for a service/category slug (e.g. "digital-marketing"). */
export function iconForSlug(slug: string, index = 0): LucideIcon {
  const normalized = slug.toLowerCase();
  for (const rule of SLUG_ICON_RULES) {
    if (rule.keywords.some((k) => normalized.includes(k))) return rule.icon;
  }
  return FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

/* ---------- href → icon fallback ---------- */

const HREF_ICON_RULES: Array<{ prefix: string; icon: LucideIcon; exact?: boolean }> = [
  { prefix: '/', icon: Home, exact: true },
  { prefix: '/about', icon: Building2 },
  { prefix: '/prerecorded-courses', icon: MonitorPlay },
  { prefix: '/live-sessions', icon: Video },
  { prefix: '/courses', icon: Gift },
  { prefix: '/instructors', icon: Users },
  { prefix: '/blogs', icon: Newspaper },
  { prefix: '/contact', icon: Phone },
  { prefix: '/privacy-policy', icon: ShieldCheck },
  { prefix: '/refund-and-returns', icon: RotateCcw },
  { prefix: '/terms', icon: FileText },
];

/** Resolve a sensible icon for any internal nav href (path-only, query ignored). */
export function navIconForHref(href: string): LucideIcon | undefined {
  const [path] = href.split('?');
  // Dynamic service/category pages: /services/<slug> or /services/<slug>/...
  const serviceMatch = path.match(/^\/services\/([^/]+)/);
  if (serviceMatch) return iconForSlug(serviceMatch[1]);
  const rule = HREF_ICON_RULES.find((r) => (r.exact ? path === r.prefix : path === r.prefix || path.startsWith(`${r.prefix}/`)));
  return rule?.icon;
}
