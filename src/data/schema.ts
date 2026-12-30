/* Données structurées (schema.org) partagées par les pages et le pré-rendu. */
import { SITE, type Service } from './content';

export const AGENCE = { '@type': 'ProfessionalService', '@id': `${SITE.url}/#agence`, name: SITE.name, url: SITE.url };

export const filAriane = (...etapes: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: ([['Accueil', '/'], ...etapes] as [string, string][]).map(([name, to], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${to}` })),
});

export const serviceLd = (s: Service) => ({
  '@context': 'https://schema.org', '@type': 'Service', name: s.title, serviceType: s.title, description: s.seoDescription,
  url: `${SITE.url}/services/${s.slug}`, provider: AGENCE, areaServed: [{ '@type': 'City', name: 'Dakar' }, { '@type': 'Country', name: 'Sénégal' }],
});

export const faqLd = (faq: string[][]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
});
