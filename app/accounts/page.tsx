import { ContentLayout } from '../../components/Layouts/ContentLayout'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata({ title: 'Accounts', path: '/accounts' })

const Accounts = () => {
  return (
    <ContentLayout>
      <div>
        <p><a href="https://twitter.com/phigasui">Twitter</a></p>
        <p><a href="https://instagram.com/phigasui">Instagram</a></p>
        <p><a href="https://phigasui.tumblr.com">Tumblr</a></p>
        <p><a href="https://soundcloud.com/phigasui">SoundCloud</a></p>
        <p><a href="https://github.com/phigasui">GitHub</a></p>
        <p><a href="https://qiita.com/phigasui">Qiita</a></p>
        <p><a href="https://scrapbox.io/phigasui">Scrapbox</a></p>
      </div>
    </ContentLayout>
  )
}

export default Accounts
