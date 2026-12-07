import { websiteNotices } from '../legal/website-notices';
import partnerNotices from '../legal/partner-notices.json';

export const siteOrigin = 'https://www.wirrox.com';

const pages = [
  { path: '/', title: 'B2B Technology and Provider Access' },
  { path: '/capabilities', title: 'Provider Supported Platform Capabilities' },
  { path: '/for-businesses', title: 'Business Service Eligibility' },
  { path: '/about', title: 'Swiss Fintech Forum AG' },
  { path: '/security', title: 'Platform Security and Safe Use' },
  { path: '/partners', title: 'Partner Programme' },
  { path: '/partners/apply', title: 'Partner Application' },
  { path: '/partners/introduction', title: 'Business Introduction' },
  { path: '/partners/verify', title: 'Verify Partner Email', noindex: true },
  ...Object.entries(partnerNotices.documents).map(([slug, doc]) => ({
    path: '/partners/' + slug, title: doc.title,
  })),
  { path: '/legal', title: 'Website information' },
  ...websiteNotices.map(doc => ({ path: '/legal/' + doc.slug, title: doc.title })),
  { path: '/legal/platform-terms', title: 'Platform Terms and Conditions v1.2' },
  { path: '/legal/platform-terms-v1-2', title: 'Platform Terms and Conditions v1.2', canonical: '/legal/platform-terms' },
];

export const pagePaths = pages.map(page => page.path);
export function pageMetadata(pathname) {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const page = pages.find(item => item.path === path);
  return {
    title: (page?.title ?? 'Page not found') + ' | WIRROX',
    description: path.startsWith('/legal')
      ? 'WIRROX legal information, customer platform terms, company details, privacy and browser storage.'
      : 'WIRROX, operated by Swiss Fintech Forum AG, coordinates B2B onboarding and access to provider-supported financial services. Availability is subject to approval.',
    robots: !page || page.noindex ? 'noindex, follow' : 'index, follow',
    canonical: page && !page.noindex ? siteOrigin + (page.canonical ?? path) : null,
  };
}
