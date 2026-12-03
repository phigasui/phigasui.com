import type { Metadata } from 'next'

export const SITE_NAME = 'phigasui.com'
export const SITE_URL = 'https://phigasui.com'
export const DEFAULT_DESCRIPTION = 'phigasui official website'
export const DEFAULT_OG_IMAGE = '/images/alpagasui.png'
export const LOCALE = 'ja_JP'

interface Options {
  title?: string
  description?: string
  ogImage?: string
  path?: string
  noindex?: boolean
}

// Build per-page metadata. openGraph is not merged with the layout's,
// so og:title / og:description / siteName / locale / url are set here for every page.
export const pageMetadata = ({
  title,
  description = DEFAULT_DESCRIPTION,
  ogImage = DEFAULT_OG_IMAGE,
  path,
  noindex = false,
}: Options = {}): Metadata => {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME

  return {
    title: pageTitle,
    description,
    openGraph: {
      title: pageTitle,
      description,
      siteName: SITE_NAME,
      locale: LOCALE,
      type: 'website',
      images: [ogImage],
      ...(path ? { url: path } : {}),
    },
    twitter: {
      card: 'summary',
    },
    ...(path ? { alternates: { canonical: path } } : {}),
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}
