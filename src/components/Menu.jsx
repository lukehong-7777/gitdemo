import { useState } from 'react'
import styles from './Menu.module.css'

const MENU_DATA = {
  cocktails: [
    { name: 'Black Pearl Sour', price: 'NT$ 380', badge: { zh: '招牌', en: 'Signature' },
      desc: { zh: '煙燻波本威士忌、蜂蜜、新鮮檸檬汁、蛋白，搖盪後呈現綿密泡沫，帶有焦糖與柑橘尾韻。',
              en: 'Smoked bourbon, honey, fresh lemon, egg white — shaken to a velvet foam with caramel and citrus finish.' }},
    { name: 'Midnight Garden', price: 'NT$ 360', badge: { zh: '季節限定', en: 'Seasonal' },
      desc: { zh: '紫羅蘭琴酒、接骨木花利口酒、青蘋果汁、薰衣草糖漿，呈現迷人的漸層紫色。',
              en: 'Violet gin, elderflower liqueur, green apple, lavender syrup — a stunning purple gradient.' }},
    { name: 'Smoky Old Fashioned', price: 'NT$ 450', badge: { zh: '人氣', en: 'Popular' },
      desc: { zh: '泥煤蘇格蘭威士忌、楓糖苦精、柳橙皮，以木片煙燻杯中，呈現戲劇性的享用儀式。',
              en: 'Peated Scotch, maple bitters, orange peel — served under a dramatic wood-chip smoke cloche.' }},
    { name: 'Velvet Underground', price: 'NT$ 390', badge: { zh: '新品', en: 'New' },
      desc: { zh: '黑醋栗伏特加、荔枝利口酒、玫瑰糖漿、覆盆子汁，如天鵝絨般柔滑順口。',
              en: 'Blackcurrant vodka, lychee liqueur, rose syrup, raspberry — silky smooth to the last sip.' }},
  ],
  whisky: [
    { name: 'Yamazaki 12', price: 'NT$ 680', badge: { zh: '推薦', en: 'Recommended' },
      desc: { zh: '山崎 12 年，帶有蜂蜜、香草與輕柔橡木香，日本威士忌的入門經典。',
              en: 'Honey, vanilla and gentle oak — the quintessential introduction to Japanese whisky.' }},
    { name: 'Lagavulin 16', price: 'NT$ 720', badge: null,
      desc: { zh: '艾雷島泥煤代表作，深沉的煙燻、海水與乾果香氣，適合純飲細品。',
              en: 'The definitive Islay peat — deep smoke, sea spray, and dried fruit. Best enjoyed neat.' }},
    { name: 'Glenfarclas 25', price: 'NT$ 980', badge: { zh: '珍稀', en: 'Rare' },
      desc: { zh: '雪莉桶熟成 25 年，豐富的黑莓、肉桂與深色巧克力，餘韻悠長。',
              en: '25 years in sherry casks — blackberry, cinnamon, dark chocolate with an endlessly long finish.' }},
    { name: 'Nikka From The Barrel', price: 'NT$ 580', badge: null,
      desc: { zh: '高酒精度裝瓶，口感厚實飽滿，麥芽甜、辛香料與淡淡煙燻完美交織。',
              en: 'Cask-strength complexity — malt sweetness, spice, and gentle smoke beautifully intertwined.' }},
  ],
  gin: [
    { name: 'Pearl G&T', price: 'NT$ 340', badge: { zh: '經典', en: 'Classic' },
      desc: { zh: '自選精釀琴酒搭配 Fever-Tree 通寧水，附新鮮香草裝飾，清新怡人。',
              en: 'Craft gin of your choice with Fever-Tree tonic, garnished with fresh botanicals.' }},
    { name: "Hendrick's Martini", price: 'NT$ 420', badge: null,
      desc: { zh: "Hendrick's 琴酒與不甜苦艾酒，以薄片小黃瓜裝飾，優雅細緻。",
              en: "Hendrick's and dry vermouth — elegantly garnished with a thin slice of cucumber." }},
    { name: 'Sakura Fizz', price: 'NT$ 380', badge: { zh: '季節限定', en: 'Seasonal' },
      desc: { zh: '季節限定台灣本土琴酒，加入自製櫻花糖漿與蘇打，輕盈花香令人著迷。',
              en: 'Seasonal Taiwanese craft gin, house-made sakura syrup, soda — light floral and utterly captivating.' }},
  ],
  mocktail: [
    { name: 'Dark Horizon', price: 'NT$ 220', badge: { zh: '人氣', en: 'Popular' },
      desc: { zh: '冷萃咖啡、椰糖糖漿、燕麥奶、肉桂泡沫，層次豐富如同深夜的天空。',
              en: 'Cold brew coffee, coconut palm syrup, oat milk, cinnamon foam — as layered as the midnight sky.' }},
    { name: 'Garden Shrub', price: 'NT$ 200', badge: null,
      desc: { zh: '自製百香果醋飲、荔枝汁、薑汁啤酒，清爽酸甜，口感令人驚喜。',
              en: 'House passion fruit shrub, lychee juice, ginger beer — refreshingly tart with a surprising finish.' }},
    { name: 'Pearl Lemonade', price: 'NT$ 180', badge: null,
      desc: { zh: '手工柳橙檸檬汁、薰衣草糖漿、薄荷，搭配珍珠冰球，視覺與味覺兼備。',
              en: 'Fresh orange and lemon, lavender syrup, mint, served over a pearl ice sphere.' }},
  ],
}

const TABS = [
  { key: 'cocktails', zh: '創意調酒', en: 'Cocktails' },
  { key: 'whisky',    zh: '威士忌',   en: 'Whisky' },
  { key: 'gin',       zh: '琴酒',     en: 'Gin' },
  { key: 'mocktail',  zh: '無酒精',   en: 'Mocktail' },
]

export default function Menu({ t }) {
  const [active, setActive] = useState('cocktails')
  const lang = (obj) => t(obj.zh, obj.en)

  return (
    <div id="menu" className={styles.wrap}>
      <div className={styles.inner}>
        <span className="section-label">Cocktails &amp; Spirits</span>
        <h2>{t('精選酒單', 'Our Menu')}</h2>

        <div className={styles.tabs}>
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`${styles.tab} ${active === tab.key ? styles.active : ''}`}
              onClick={() => setActive(tab.key)}
            >
              {t(tab.zh, tab.en)}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {MENU_DATA[active].map(item => (
            <div key={item.name} className={styles.card}>
              <div className={styles.cardHeader}>
                <h4>{item.name}</h4>
                <span className={styles.price}>{item.price}</span>
              </div>
              <p>{lang(item.desc)}</p>
              {item.badge && <span className="badge">{lang(item.badge)}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
