import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CourseCatalog } from '@/components/catalog/course-catalog';
import { PageHeader } from '@/components/ui/page-header';
import { ServiceTemplateRenderer } from '@/components/services/templates';
import { getPublicCategories, type CourseListParams } from '@/lib/courses';
import { getPublicServiceBySlug } from '@/lib/services';

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getPublicServiceBySlug(slug);
  if (detail) {
    const seo = detail.seo;
    return {
      title: seo.metaTitle || detail.service.title,
      description: seo.metaDescription || detail.service.shortDescription || detail.service.heroSubtitle || undefined,
      alternates: { canonical: seo.canonicalUrl || detail.path },
      openGraph: {
        title: seo.ogTitle || seo.metaTitle || detail.service.title,
        description: seo.ogDescription || seo.metaDescription || undefined,
        images: seo.ogImage ? [seo.ogImage] : undefined,
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: seo.twitterTitle || seo.ogTitle || detail.service.title,
        description: seo.twitterDescription || seo.ogDescription || undefined,
        images: seo.twitterImage ? [seo.twitterImage] : undefined,
      },
      robots: seo.robotsIndex === false ? { index: false, follow: seo.robotsFollow !== false } : undefined,
    };
  }
  // Fallback: course category page metadata
  const categories = await getPublicCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: 'Service' };
  return {
    title: category.name,
    description: category.description || `Courses in ${category.name}`,
  };
}

export default async function ServiceSlugPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { slug } = await params;
  const detail = await getPublicServiceBySlug(slug);

  if (detail) {
    const { service, related, seo } = detail;
    const faqs = service.sections.flatMap((s) => s.faqs ?? []);
    return (
      <>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="border-b border-line/60 bg-white">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-xs text-ink-muted sm:px-6 lg:px-8">
            <a href="/" className="hover:text-primary">Home</a>
            <span aria-hidden>/</span>
            <a href="/services" className="hover:text-primary">Services</a>
            {service.category ? (
              <>
                <span aria-hidden>/</span>
                <a href={`/services?category=${service.category.slug}`} className="hover:text-primary">
                  {service.category.name}
                </a>
              </>
            ) : null}
            <span aria-hidden>/</span>
            <span className="font-medium text-ink" aria-current="page">{service.title}</span>
          </div>
        </nav>
        <ServiceTemplateRenderer service={service} related={related} />
        {/* Breadcrumb structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
                { '@type': 'ListItem', position: 2, name: 'Services', item: '/services' },
                ...(service.category
                  ? [{ '@type': 'ListItem' as const, position: 3, name: service.category.name, item: `/services?category=${service.category.slug}` }]
                  : []),
                { '@type': 'ListItem', position: service.category ? 4 : 3, name: service.title, item: detail.path },
              ],
            }),
          }}
        />
        {/* Service + FAQ JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': seo.schemaType === 'ProfessionalService' ? 'ProfessionalService' : 'Service',
              name: service.title,
              description: seo.metaDescription || service.shortDescription || undefined,
              url: seo.canonicalUrl || detail.path,
              image: seo.ogImage || undefined,
              provider: { '@type': 'Organization', name: 'SkillBee Solution' },
            }),
          }}
        />
        {faqs.length ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              }),
            }}
          />
        ) : null}
      </>
    );
  }

  // Legacy fallback: /services/[slug] was previously a course-category page.
  const sp = await searchParams;
  const categories = await getPublicCategories();
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const courseParams: CourseListParams = {
    categoryId: category.id,
    search: first(sp.search) || undefined,
    level: first(sp.level) || undefined,
    courseType: first(sp.courseType) || undefined,
    page: Number(first(sp.page)) || 1,
    limit: 12,
  };

  return (
    <>
      <PageHeader
        title={category.name}
        description={category.description || `All courses in ${category.name}.`}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: category.name },
        ]}
      />
      <CourseCatalog params={courseParams} categories={categories} />
    </>
  );
}
