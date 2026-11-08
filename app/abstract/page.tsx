import { ContentLayout } from '../../components/Layouts/ContentLayout'
import { pageMetadata } from '../../lib/metadata'

export const metadata = pageMetadata({ title: 'Abstract', path: '/abstract' })

const Abstract = () => {
  return (
    <ContentLayout>
      <p>
        phigasui (<a href="https://www.deepl.com/ja/translator#es/ja/phigasui">fəgəsui</a>)
      </p>
      <p>
        山口県出身，1992年3月5日生まれ，身長175センチメートル，体重68キログラム，足のサイズは27.5センチメートル，視力は0.5(落ちた)(2019.07現在)
        <br/>
        2012-2014年は主に 狂酔RECORDS(<a href="https://twitter.com/kyosuirecords">Twitter</a>) のBASSとして地元山口県を中心に，福岡，京都，埼玉等遠方の地でもライブを敢行
    <br/>
    2014年以降は山口を脱し，研究活動のため茨城県へ移住．2015年になると主にルネオタとして現場周りを開始
    2016年からは名古屋で過ごす
    <br/>
    その後神奈川へと身を移し，現在，WEBエンジニアとしてIT企業に従事する傍ら，タンドーリチキンの研究活動に勤しむ
      </p>
    </ContentLayout>
  )
}

export default Abstract
