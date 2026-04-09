import styles from './Events.module.css'

const EVENTS = [
  {
    icon: '🎸',
    date: { zh: '每週五 · 21:00', en: 'Every Friday · 21:00' },
    title: 'Jazz Night',
    desc: {
      zh: '每週五邀請現場爵士樂團演出，讓音樂與美酒在此交融，打造最沉浸的夜晚體驗。',
      en: 'Live jazz every Friday — let the music and spirits flow together for the most immersive evening.',
    },
  },
  {
    icon: '🥃',
    date: { zh: '每月第一個週六 · 19:00', en: '1st Saturday · 19:00' },
    title: 'Whisky Masterclass',
    desc: {
      zh: '由首席調酒師帶領，深入了解威士忌的產區風味、製程工藝，每次品鑑 5 款精選酒款。',
      en: 'Led by our head bartender — explore regional flavors and craftsmanship across 5 curated drams.',
    },
  },
  {
    icon: '🌙',
    date: { zh: '4月 20日 · 20:00', en: 'Apr 20 · 20:00' },
    title: 'Spring Cocktail Launch',
    desc: {
      zh: '春季新酒單發布派對，全新 8 款調酒首次亮相，歡迎入場品鑑並與調酒師交流。',
      en: 'Spring menu debut party — 8 new cocktails unveiled. Come taste and chat with the creators.',
    },
  },
]

export default function Events({ t }) {
  return (
    <section id="events" className={styles.section}>
      <span className="section-label">Events</span>
      <h2>{t('近期活動', 'Upcoming Events')}</h2>
      <div className={styles.grid}>
        {EVENTS.map(ev => (
          <div key={ev.title} className={styles.card}>
            <div className={styles.img}>{ev.icon}</div>
            <div className={styles.body}>
              <p className={styles.date}>{t(ev.date.zh, ev.date.en)}</p>
              <h4>{ev.title}</h4>
              <p>{t(ev.desc.zh, ev.desc.en)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
