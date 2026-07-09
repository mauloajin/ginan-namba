const store = {
  name: "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波",
  shortName: "ぎん庵 難波",
  englishName: "Ginan Namba",
  romajiName: "Odashi de taberu kushikatsu to kamameshi no senmonten Ginan Namba",
  businessType: "串揚げ・釜飯・居酒屋",
  area: "大阪市中央区難波千日前・難波",
  address: "〒542-0075 大阪府大阪市中央区難波千日前5-8",
  phone: "06-6964-8085",
  reservationPhone: "050-5600-7310",
  officialUrl: "https://www.antique-dining.com/namba.html",
  reservationUrl: "https://tabelog.com/osaka/A2701/A270202/27135450/",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%E3%81%8A%E5%87%BA%E6%B1%81%E3%81%A7%E9%A3%9F%E3%81%B9%E3%82%8B%E4%B8%B2%E3%81%8B%E3%81%A4%E3%81%A8%E9%87%9C%E3%82%81%E3%81%97%E3%81%AE%E5%B0%82%E9%96%80%E5%BA%97%20%E3%81%8E%E3%82%93%E5%BA%B5%20%E9%9B%A3%E6%B3%A2",
  hours: [
    "月・火・木・金・日 17:00-23:30（L.O. 23:00）",
    "土 16:30-23:30（L.O. 23:00）",
  ],
  closed: "水曜日",
  access: [
    "南海電鉄本線・高野線 なんば駅から徒歩4分",
    "大阪メトロ千日前線・近鉄線 日本橋駅 5番出口から徒歩5分",
    "難波駅（南海）から約290m",
  ],
};

const features = [
  {
    title: "お出汁で味わう串かつ",
    text: "北海道産の真昆布とかつお節から引いた出汁をもとに、吉野本葛でとろみをつけた特製出汁で串かつを楽しめます。",
  },
  {
    title: "炊きたての釜めし",
    text: "釜めしは注文後に炊き上げ、そのまま味わった後に出汁をかけてお茶漬けのように楽しめます。",
  },
  {
    title: "難波千日前の店舗",
    text: "なんば駅・日本橋駅から歩きやすい難波千日前エリアにある、30席の店舗です。",
  },
  {
    title: "カウンター席とテーブル席",
    text: "公式情報ではカウンター8席、テーブル22席。7から9名の予約ではテーブル席を半個室として使える案内があります。",
  },
];

const menuItems = [
  "串揚げ 10本セット 2,800円",
  "天使の海老 1本 380円",
  "黒毛和牛 1本 380円",
  "豚肉（ヒレ肉） 280円",
  "ささみ（梅しそ巻き） 280円",
  "うずら玉子（半熟） 280円",
  "アスパラ（肉巻き） 280円",
  "蓮根（海老すり身詰め） 280円",
  "椎茸（魚すり身詰め） 280円",
  "山芋（海苔巻き） 280円",
  "チーズ（生ハム巻き） 280円",
  "デザート串 180円",
  "釜めし（二人前）各1,500円から",
  "鯛釜めし",
  "鶏釜めし",
  "たこ釜めし",
  "竹の子釜めし",
  "鮭といくらの釜めし 1,800円",
  "黒毛和牛たたき 980円",
  "生ゆばのお造り 680円",
  "トマトスライス 580円",
  "ぎん庵・串揚げ釜めしコース 4,500円",
  "レディース・串揚げ釜めしコース 4,500円",
  "厳選食材・串揚げ釜めしコース 6,500円",
];

const seatItems = [
  {
    title: "カウンター席",
    text: "全8席のカウンター席。公式ページでは、オープンキッチンで調理の様子や揚げる音、香りを楽しめる席として紹介されています。",
  },
  {
    title: "テーブル席",
    text: "テーブル席は22席。公式ページでは、7から9名の予約で半個室として使える案内があります。",
  },
];

const faqs = [
  {
    question: "営業時間は何時ですか？",
    answer:
      "月・火・木・金・日は17:00から23:30、土曜日は16:30から23:30です。ラストオーダーは23:00です。",
  },
  {
    question: "定休日はありますか？",
    answer: "定休日は水曜日です。祝日と祝前日の水曜日は営業する場合があります。",
  },
  {
    question: "最寄り駅からのアクセスは？",
    answer:
      "南海電鉄本線・高野線なんば駅から徒歩4分、日本橋駅5番出口から徒歩5分です。",
  },
  {
    question: "予約はできますか？",
    answer:
      "食べログでネット予約に対応しています。店舗へのお問い合わせ電話番号は06-6964-8085です。",
  },
  {
    question: "英語メニューはありますか？",
    answer:
      "食べログ掲載情報では、複数言語メニュー（英語、中国語繁体字、中国語簡体字）と写真付きメニューが確認できます。",
  },
];

const keywords = [
  "お出汁で食べる串かつと釜めしの専門店 ぎん庵 難波",
  "ぎん庵 難波",
  "ぎん庵なんば",
  "ぎん庵 難波千日前",
  "Ginan Namba",
  "Namba Ginan",
  "難波 串かつ",
  "難波 串揚げ",
  "難波 釜めし",
  "難波 居酒屋",
  "難波千日前 串揚げ",
  "難波千日前 釜飯",
  "なんば 串かつ",
  "なんば 串揚げ",
  "なんば 釜めし",
  "裏なんば 串かつ",
  "裏なんば 釜めし",
  "大阪 串揚げ",
  "大阪 釜飯",
  "大阪 居酒屋",
  "日本橋駅 串揚げ",
  "日本橋駅 釜めし",
  "南海難波 串かつ",
  "南海なんば 串揚げ",
  "難波駅 ディナー",
  "なんば駅 ディナー",
  "串かつ 出汁",
  "出汁 串かつ",
  "お出汁 串揚げ",
  "釜めし 出汁",
  "炊きたて釜めし",
  "天使の海老 串かつ",
  "黒毛和牛 串揚げ",
  "うずら 串かつ",
  "アスパラ肉巻き 串揚げ",
  "梅しそ ささみ 串揚げ",
  "蓮根 海老すり身 串揚げ",
  "鮭といくらの釜めし",
  "鯛釜めし",
  "鶏釜めし",
  "たこ釜めし",
  "串揚げ 10本セット",
  "串揚げ釜めしコース",
  "難波 食事",
  "難波 夜ご飯",
  "難波 予約",
  "なんば 予約",
  "難波 グルメ",
  "大阪難波 グルメ",
  "難波千日前 グルメ",
  "なんばグランド花月 周辺 食事",
  "千日前道具屋筋 周辺 食事",
  "なんばCITY 周辺 食事",
  "Namba kushikatsu",
  "Namba kushiage",
  "Namba kamameshi",
  "Namba izakaya",
  "Kushikatsu near Namba station",
  "Kamameshi near Namba station",
  "Japanese restaurant Namba",
  "Kushiage restaurant Osaka",
  "Kamameshi restaurant Osaka",
  "Osaka kushikatsu dinner",
  "Namba restaurant reservation",
  "Japanese dinner in Namba",
  "local dining Namba",
  "near Nankai Namba station",
  "near Nipponbashi station",
  "English menu Namba restaurant",
  "photo menu Namba restaurant",
  "大阪市中央区難波千日前5-8",
  "06-6964-8085",
  "050-5600-7310",
  "難波 水曜定休 居酒屋",
  "土曜 16時30分 開店 難波",
  "難波 17時 オープン",
  "カウンター席 串揚げ 難波",
  "テーブル席 難波 居酒屋",
  "30席 難波 串揚げ",
  "全席禁煙 難波 居酒屋",
  "カード可 難波 居酒屋",
  "QRコード決済可 難波",
  "電子マネー可 難波",
  "お出汁 釜めし 専門店",
  "串かつ 釜めし 専門店",
  "北海道産真昆布 出汁",
  "吉野本葛 出汁 串かつ",
  "自家製ソース 串かつ",
  "岩塩 串かつ",
  "釜めし お茶漬け",
  "生ゆば 串揚げコース",
  "海鮮釜めし 難波",
  "串揚げ 日本酒 難波",
  "串揚げ 焼酎 難波",
  "串揚げ ワイン 難波",
  "スーパードライ SUPER COLD 認定店",
  "ぎん庵 食べログ",
  "ぎん庵 公式サイト",
  "難波 串かつ 予約",
  "難波 釜飯 予約",
  "Namba Japanese izakaya",
  "Osaka local restaurant Namba",
  "ぎん庵 難波 店舗情報",
  "ぎん庵 難波 営業時間",
  "ぎん庵 難波 定休日",
  "ぎん庵 難波 住所",
  "ぎん庵 難波 電話番号",
  "ぎん庵 難波 メニュー",
  "ぎん庵 難波 コース",
  "ぎん庵 難波 予約",
  "ぎん庵 難波 アクセス",
  "ぎん庵 難波 カウンター",
  "ぎん庵 難波 テーブル",
  "難波 半個室 テーブル席",
  "難波 カウンター 串かつ",
  "日本橋 なんば 串かつ",
  "Namba dashi kushikatsu",
  "Dashi kushikatsu Osaka",
  "Kamameshi dinner Namba",
  "Kushikatsu reservation Namba",
  "Ginan Namba reservation",
  "Ginan Namba menu",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: store.name,
  alternateName: [store.shortName, store.englishName, store.romajiName],
  servesCuisine: ["串揚げ", "串かつ", "釜飯", "居酒屋"],
  address: {
    "@type": "PostalAddress",
    postalCode: "542-0075",
    addressRegion: "大阪府",
    addressLocality: "大阪市中央区",
    streetAddress: "難波千日前5-8",
    addressCountry: "JP",
  },
  telephone: store.phone,
  url: "https://ginan-namba.vercel.app/",
  sameAs: [store.officialUrl, store.reservationUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Thursday", "Friday", "Sunday"],
      opens: "17:00",
      closes: "23:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "16:30",
      closes: "23:30",
    },
  ],
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "複数言語メニュー",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "写真付きメニュー",
      value: true,
    },
  ],
  menu: store.officialUrl,
  acceptsReservations: true,
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="hero">
        <nav className="nav" aria-label="ページ内ナビゲーション">
          <a href="#features">特徴</a>
          <a href="#seats">席</a>
          <a href="#info">店舗情報</a>
          <a href="#access">アクセス</a>
          <a href="#faq">FAQ</a>
          <a href="#english">English Guide</a>
        </nav>
        <div className="heroInner">
          <p className="eyebrow">難波千日前の串揚げ・釜飯</p>
          <h1>{store.name}</h1>
          <p className="lead">
            お出汁で味わう串かつと、炊きたての釜めしを楽しめる難波の専門店です。
            なんば駅・日本橋駅から歩きやすい場所にあります。
          </p>
          <div className="actions">
            <a className="button primary" href={store.reservationUrl}>
              予約ページを見る
            </a>
            <a className="button" href={`tel:${store.phone}`}>
              電話する
            </a>
            <a className="button" href={store.mapUrl}>
              Googleマップで見る
            </a>
          </div>
        </div>
      </header>

      <section className="section intro" aria-label="店舗概要">
        <div>
          <p className="label">Store Name</p>
          <h2>{store.englishName}</h2>
          <p>{store.romajiName}</p>
        </div>
        <div>
          <p className="label">Area</p>
          <h2>{store.area}</h2>
          <p>{store.businessType}</p>
        </div>
      </section>

      <section id="features" className="section">
        <div className="sectionHead">
          <p className="label">Features</p>
          <h2>特徴</h2>
        </div>
        <div className="grid">
          {features.map((feature) => (
            <article className="card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="seats" className="section">
        <div className="sectionHead">
          <p className="label">Seats</p>
          <h2>お席の紹介</h2>
          <p>
            公式ページに掲載されている難波店の席情報を、店舗単体の情報として整理しています。
          </p>
        </div>
        <div className="grid two">
          {seatItems.map((seat) => (
            <article className="card" key={seat.title}>
              <h3>{seat.title}</h3>
              <p>{seat.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section menu">
        <div className="sectionHead">
          <p className="label">Menu</p>
          <h2>お品書き</h2>
          <p>
            公式サイトに掲載されている串かつ、釜めし、コース、一品料理の内容から抜粋しています。価格は税込表記です。
          </p>
        </div>
        <ul className="menuList">
          {menuItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="info" className="section info">
        <div className="sectionHead">
          <p className="label">Information</p>
          <h2>店舗基本情報</h2>
        </div>
        <dl>
          <div>
            <dt>店舗名</dt>
            <dd>{store.name}</dd>
          </div>
          <div>
            <dt>業態</dt>
            <dd>{store.businessType}</dd>
          </div>
          <div>
            <dt>住所</dt>
            <dd>{store.address}</dd>
          </div>
          <div>
            <dt>電話番号</dt>
            <dd>{store.phone}</dd>
          </div>
          <div>
            <dt>予約・お問い合わせ</dt>
            <dd>{store.reservationPhone}</dd>
          </div>
          <div>
            <dt>営業時間</dt>
            <dd>{store.hours.join(" / ")}</dd>
          </div>
          <div>
            <dt>定休日</dt>
            <dd>{store.closed}</dd>
          </div>
          <div>
            <dt>席数</dt>
            <dd>30席（テーブル22席、カウンター8席）</dd>
          </div>
          <div>
            <dt>席の案内</dt>
            <dd>7から9名の予約では、テーブル席を半個室として利用できる案内があります。</dd>
          </div>
          <div>
            <dt>支払い方法</dt>
            <dd>カード可、電子マネー可、QRコード決済可</dd>
          </div>
          <div>
            <dt>公式サイト</dt>
            <dd>
              <a href={store.officialUrl}>{store.officialUrl}</a>
            </dd>
          </div>
        </dl>
      </section>

      <section id="access" className="section access">
        <div className="sectionHead">
          <p className="label">Access</p>
          <h2>アクセス</h2>
        </div>
        <ul>
          {store.access.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <a className="textLink" href={store.mapUrl}>
          Googleマップで店舗名検索を開く
        </a>
      </section>

      <section id="faq" className="section faq">
        <div className="sectionHead">
          <p className="label">FAQ</p>
          <h2>よくある質問</h2>
        </div>
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>

      <section id="english" className="section english">
        <div className="sectionHead">
          <p className="label">English Guide</p>
          <h2>English Guide</h2>
        </div>
        <p>
          {store.englishName} is a kushiage, kushikatsu and kamameshi restaurant
          in Namba Sennichimae, Osaka. The restaurant is known for kushikatsu
          served with Japanese dashi and freshly cooked kamameshi. It is about a
          4-minute walk from Nankai Namba Station and about a 5-minute walk from
          Nipponbashi Station.
        </p>
        <p>
          Address: {store.address}. Phone: {store.phone}. Opening hours are
          17:00-23:30 on Monday, Tuesday, Thursday, Friday and Sunday, and
          16:30-23:30 on Saturday. Closed on Wednesday.
        </p>
      </section>

      <section className="section keywords">
        <div className="sectionHead">
          <p className="label">Related Keywords</p>
          <h2>関連キーワード</h2>
        </div>
        <div className="chips">
          {keywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
      </section>

      <footer className="footer">
        <strong>{store.name}</strong>
        <span>{store.address}</span>
        <span>{store.phone}</span>
      </footer>
    </main>
  );
}
