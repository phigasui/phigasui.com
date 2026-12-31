'use client'

import Link from 'next/link'
import Image from 'next/image'
import styles from './header.module.css'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '../../lib/navigation'

const menuItemClass = (pathname: string, path: string) => {
  return pathname.startsWith(path) ? `${styles.menu_item} ${styles.selected}` : styles.menu_item
}

export const Header = () => {
  const pathname = usePathname()

  return (
    <div className={styles.header}>
      <Link href="/" className={styles.top}>
        <Image
          className={styles.image}
          src="/images/alpagasui.png"
          alt="alpagasui"
          width={50}
          height={50}
        />
        <span className={styles.title}>phigasui.com</span>
      </Link>

      <ul className={styles.menu}>
        {NAV_ITEMS.map(({ label, href, external }) => (
          <li
            key={href}
            className={external ? styles.menu_item : menuItemClass(pathname, href)}
          >
            <Link href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
