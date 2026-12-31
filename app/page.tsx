import Link from 'next/link'
import Image from 'next/image'
import styles from './index.module.css'

import { Card } from '../components/Card/Card'
import { pageMetadata } from '../lib/metadata'
import { NAV_ITEMS } from '../lib/navigation'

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
          {NAV_ITEMS.map(({ label, href }) => (
            <li key={href} className={styles.menu_item}>
              <Link href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Card>
    </>
  )
}

export default HomePage
