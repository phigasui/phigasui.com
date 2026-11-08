import { ContentLayout } from '../../components/Layouts/ContentLayout'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata({ title: 'Goods', path: '/goods' })

const Goods = () => {
  return (
    <ContentLayout>
      <p>
        欲しい方はTwitter等各種SNSから連絡ください。パーカーは2,500yenくらい。Tシャツ1,500yenくらい。ステッカーはfreeで配ってます。
        <br/>

        最近は完全受注生産でやっておりますゆえ、お渡しまでにお時間をいただきます。手摺りのため品質に差がありますがご了承下さい。 また、お色やベースの素材、印字位置、サイズなど自由がきくため、お気軽にご相談下さい(それによって値段は変動いたします)。
        <br/>
        その他、SUZURIでもグッズを販売しております。
        <a href="https://suzuri.jp/phigasui">SUZURI</a>
      </p>
    </ContentLayout>
  )
}

export default Goods
