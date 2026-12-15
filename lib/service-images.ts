/**
 * Cloudinary fallback hero imagery for service detail pages.
 *
 * The CMS `heroImage` field is the source of truth. When a service has no
 * hero image configured, these relevant Cloudinary-hosted photographs are
 * used so every service page still presents a professional visual. Images
 * are topic-matched to the service (pharma, lab, industrial, regulatory…).
 */
const CDN = 'https://res.cloudinary.com/b70pwukh/image/upload';

const img = (version: string, path: string) => `${CDN}/v${version}/${path}`;

export const SERVICE_HERO_FALLBACK: Record<string, string> = {
  'computerized-system-validations': img('1797234519', 'skillbee/services/detail/csv-validation.jpg'),
  'process-validation': img('1797234534', 'skillbee/services/detail/factory-line.jpg'),
  'analytical-method-validation': img('1797234557', 'skillbee/services/detail/lab-analysis.jpg'),
  'cleaning-validation': img('1797234618', 'skillbee/services/detail/science-lab.jpg'),
  'regulatory-affairs-consulting': img('1797234514', 'skillbee/services/detail/compliance-office.jpg'),
  'gmp-compliance-consulting': img('1797234576', 'skillbee/services/detail/pharma-production.jpg'),
  'clinical-trial-application-support': img('1797234511', 'skillbee/services/detail/clinical-medical.jpg'),
  'data-integrity-consulting': img('1797234526', 'skillbee/services/detail/data-research.jpg'),
  'equipment-qualification-iq-oq-pq': img('1797234553', 'skillbee/services/detail/industrial-equipment.jpg'),
  'critical-utility-system-validation': img('1797234530', 'skillbee/services/detail/engineer-review.jpg'),
  'hvac-validation': img('1797234553', 'skillbee/services/detail/industrial-equipment.jpg'),
  'water-system-validation-pw-wfi': img('1797234559', 'skillbee/services/detail/lab-technician.jpg'),
  'compressed-air-validation': img('1797234553', 'skillbee/services/detail/industrial-equipment.jpg'),
  'product-registration-support': img('1797234562', 'skillbee/services/detail/medicine-pharma.jpg'),
  'labeling-compliance': img('1797234571', 'skillbee/services/detail/pharma-packaging.jpg'),
  'renewals-and-variations': img('1797234579', 'skillbee/services/detail/regulatory-docs.jpg'),
  'quality-assurance-consulting': img('1797234577', 'skillbee/services/detail/quality-control.jpg'),
  'documentation-sop-management': img('1797234579', 'skillbee/services/detail/regulatory-docs.jpg'),
  'validation-documentation': img('1797234579', 'skillbee/services/detail/regulatory-docs.jpg'),
  'laboratory-system-validation': img('1797234618', 'skillbee/services/detail/science-lab.jpg'),
  'lims-cds-validation': img('1797234526', 'skillbee/services/detail/data-research.jpg'),
  'audit-inspection-readiness': img('1797234577', 'skillbee/services/detail/quality-control.jpg'),
};

/** Resolve the effective hero image source: CMS value first, Cloudinary fallback second. */
export function serviceHeroImage(heroImage: unknown, slug: string): unknown {
  if (heroImage) return heroImage;
  return SERVICE_HERO_FALLBACK[slug] ?? '';
}

/**
 * Secondary imagery for in-page `text-image` sections. Kept distinct from the
 * hero image so a page never repeats the same photograph.
 */
export const SERVICE_SECTION_FALLBACK: Record<string, string> = {
  'computerized-system-validations': img('1797234565', 'skillbee/services/detail/microscope-lab.jpg'),
  'process-validation': img('1797234553', 'skillbee/services/detail/industrial-equipment.jpg'),
  'analytical-method-validation': img('1797234565', 'skillbee/services/detail/microscope-lab.jpg'),
  'cleaning-validation': img('1797234559', 'skillbee/services/detail/lab-technician.jpg'),
  'regulatory-affairs-consulting': img('1797234579', 'skillbee/services/detail/regulatory-docs.jpg'),
  'gmp-compliance-consulting': img('1797234577', 'skillbee/services/detail/quality-control.jpg'),
  'clinical-trial-application-support': img('1797234582', 'skillbee/services/detail/research-science.jpg'),
  'data-integrity-consulting': img('1797234618', 'skillbee/services/detail/science-lab.jpg'),
  'equipment-qualification-iq-oq-pq': img('1797234530', 'skillbee/services/detail/engineer-review.jpg'),
  'critical-utility-system-validation': img('1797234553', 'skillbee/services/detail/industrial-equipment.jpg'),
  'hvac-validation': img('1797234530', 'skillbee/services/detail/engineer-review.jpg'),
  'water-system-validation-pw-wfi': img('1797234618', 'skillbee/services/detail/science-lab.jpg'),
  'compressed-air-validation': img('1797234534', 'skillbee/services/detail/factory-line.jpg'),
  'product-registration-support': img('1797234579', 'skillbee/services/detail/regulatory-docs.jpg'),
  'labeling-compliance': img('1797234562', 'skillbee/services/detail/medicine-pharma.jpg'),
  'renewals-and-variations': img('1797234514', 'skillbee/services/detail/compliance-office.jpg'),
  'quality-assurance-consulting': img('1797234557', 'skillbee/services/detail/lab-analysis.jpg'),
  'documentation-sop-management': img('1797234514', 'skillbee/services/detail/compliance-office.jpg'),
  'validation-documentation': img('1797234577', 'skillbee/services/detail/quality-control.jpg'),
  'laboratory-system-validation': img('1797234559', 'skillbee/services/detail/lab-technician.jpg'),
  'lims-cds-validation': img('1797234565', 'skillbee/services/detail/microscope-lab.jpg'),
  'audit-inspection-readiness': img('1797234530', 'skillbee/services/detail/engineer-review.jpg'),
};

/** Resolve a section image: CMS value first, Cloudinary fallback second. */
export function serviceSectionImage(sectionImage: unknown, slug: string): unknown {
  if (sectionImage) return sectionImage;
  return SERVICE_SECTION_FALLBACK[slug] ?? '';
}
