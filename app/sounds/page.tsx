import styles from './sounds.module.css'
import { ContentLayout } from '../../components/Layouts/ContentLayout'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata({ title: 'Sounds', path: '/sounds' })

const trackIds = [241113779, 94333477, 92816817]

const Sounds = () => {
  return (
    <ContentLayout>
      <div className={styles.sounds}>
        {trackIds.map(trackId => <SoundCloudContent key={trackId} trackId={trackId} />)}
      </div>
    </ContentLayout>
  )
}

const SoundCloudContent = ({ trackId }: { trackId: number }) => (
  <div className={styles.sounds_item}>
    <iframe className={styles.sounds_player} title={`SoundCloud プレーヤー（トラック ${trackId}）`} loading="lazy" allow="autoplay" src={`https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/${trackId}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true`}></iframe>
  </div>
)

export default Sounds
