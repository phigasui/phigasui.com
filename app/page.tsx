import Link from 'next/link'
import Image from 'next/image'
import styles from './index.module.css'

import { Card } from '../components/Card/Card'
import { pageMetadata } from '../lib/metadata'

export const metadata = pageMetadata({ path: '/' })

const HomePage = () => {
  return (
    <>
      <Card className={styles.card}>
      <div>
        <Image
          className={styles.image}
          src="/images/alpagasui.png"
          alt="alpagasui"
          width={160}
          height={160}
          priority
        />
      </div>
      <div className={styles.top}>
        <h1 className={styles.title}>phigasui.com</h1>
        <ul className={styles.menu}>
          <li className={styles.menu_item}>
            <Link href="/abstract">
              ABSTRACT
            </Link>
          </li>
          <li className={styles.menu_item}>
            <Link href="/goods">
              GOODS
            </Link>
          </li>
          <li className={styles.menu_item}>
            <Link href="/sounds">
              SOUNDS
            </Link>
          </li>
          <li className={styles.menu_item}>
            <Link href="/accounts">
              ACCOUNTS
            </Link>
          </li>
          <li className={styles.menu_item}>
            <Link href="/gallery">
              GALLERY
            </Link>
          </li>
          <li className={styles.menu_item}>
            <Link href="https://blog.phigasui.com">
              BLOG
            </Link>
          </li>
        </ul>
      </div>
    </Card>
    </>
  )
}

export default HomePage
