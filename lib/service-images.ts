/**
 * Local fallback hero imagery for service detail pages.
 *
 * The CMS `heroImage` field is the source of truth. When a service has no
 * hero image configured, these relevant, locally-hosted photographs are used
 * so every service page still presents a professional visual. Images are
 * topic-matched to the service (pharma, lab, industrial, regulatory, etc.).
 */
export const SERVICE_HERO_FALLBACK: Record<string, string> = {
  'computerized-system-validations': '/services/detail/csv-validation.jpg',
  'process-validation': '/services/detail/factory-line.jpg',
  'analytical-method-validation': '/services/detail/lab-analysis.jpg',
  'cleaning-validation': '/services/detail/science-lab.jpg',
  'regulatory-affairs-consulting': '/services/detail/compliance-office.jpg',
  'gmp-compliance-consulting': '/services/detail/pharma-production.jpg',
  'clinical-trial-application-support': '/services/detail/clinical-medical.jpg',
  'data-integrity-consulting': '/services/detail/data-research.jpg',
  'equipment-qualification-iq-oq-pq': '/services/detail/industrial-equipment.jpg',
  'critical-utility-system-validation': '/services/detail/engineer-review.jpg',
  'hvac-validation': '/services/detail/industrial-equipment.jpg',
  'water-system-validation-pw-wfi': '/services/detail/lab-technician.jpg',
  'compressed-air-validation': '/services/detail/industrial-equipment.jpg',
  'product-registration-support': '/services/detail/medicine-pharma.jpg',
  'labeling-compliance': '/services/detail/pharma-packaging.jpg',
  'renewals-and-variations': '/services/detail/regulatory-docs.jpg',
  'quality-assurance-consulting': '/services/detail/quality-control.jpg',
  'documentation-sop-management': '/services/detail/regulatory-docs.jpg',
  'validation-documentation': '/services/detail/regulatory-docs.jpg',
  'laboratory-system-validation': '/services/detail/science-lab.jpg',
  'lims-cds-validation': '/services/detail/data-research.jpg',
  'audit-inspection-readiness': '/services/detail/quality-control.jpg',
};

/** Resolve the effective hero image source: CMS value first, local fallback second. */
export function serviceHeroImage(heroImage: unknown, slug: string): unknown {
  if (heroImage) return heroImage;
  return SERVICE_HERO_FALLBACK[slug] ?? '';
}

/**
 * Secondary imagery for in-page `text-image` sections. Kept distinct from the
 * hero image so a page never repeats the same photograph.
 */
export const SERVICE_SECTION_FALLBACK: Record<string, string> = {
  'computerized-system-validations': '/services/detail/microscope-lab.jpg',
  'process-validation': '/services/detail/industrial-equipment.jpg',
  'analytical-method-validation': '/services/detail/microscope-lab.jpg',
  'cleaning-validation': '/services/detail/lab-technician.jpg',
  'regulatory-affairs-consulting': '/services/detail/regulatory-docs.jpg',
  'gmp-compliance-consulting': '/services/detail/quality-control.jpg',
  'clinical-trial-application-support': '/services/detail/research-science.jpg',
  'data-integrity-consulting': '/services/detail/science-lab.jpg',
  'equipment-qualification-iq-oq-pq': '/services/detail/engineer-review.jpg',
  'critical-utility-system-validation': '/services/detail/industrial-equipment.jpg',
  'hvac-validation': '/services/detail/engineer-review.jpg',
  'water-system-validation-pw-wfi': '/services/detail/science-lab.jpg',
  'compressed-air-validation': '/services/detail/factory-line.jpg',
  'product-registration-support': '/services/detail/regulatory-docs.jpg',
  'labeling-compliance': '/services/detail/medicine-pharma.jpg',
  'renewals-and-variations': '/services/detail/compliance-office.jpg',
  'quality-assurance-consulting': '/services/detail/lab-analysis.jpg',
  'documentation-sop-management': '/services/detail/compliance-office.jpg',
  'validation-documentation': '/services/detail/quality-control.jpg',
  'laboratory-system-validation': '/services/detail/lab-technician.jpg',
  'lims-cds-validation': '/services/detail/microscope-lab.jpg',
  'audit-inspection-readiness': '/services/detail/engineer-review.jpg',
};

/** Resolve a section image: CMS value first, local fallback second. */
export function serviceSectionImage(sectionImage: unknown, slug: string): unknown {
  if (sectionImage) return sectionImage;
  return SERVICE_SECTION_FALLBACK[slug] ?? '';
}
