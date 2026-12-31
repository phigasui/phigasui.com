export interface NavItem {
  label: string
  href: string
  // External links never match the current pathname, so they are never marked active.
  external?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'ABSTRACT', href: '/abstract' },
  { label: 'GOODS', href: '/goods' },
  { label: 'SOUNDS', href: '/sounds' },
  { label: 'ACCOUNTS', href: '/accounts' },
  { label: 'GALLERY', href: '/gallery' },
  { label: 'BLOG', href: 'https://blog.phigasui.com', external: true },
]
