import styles from './About.module.css'

export default function About({ t }) {
  return (
    <section id="about" className={styles.section}>
      <span className="section-label">Our Story</span>
      <h2>{t('不只是一杯酒', 'More Than a Drink')}</h2>

      <div className={styles.grid}>
        <div className={styles.visual}>
          <div className={styles.box}>🥃</div>
          <div className={styles.accent} />
        </div>

        <div className={styles.text}>
          <h3>{t('每一杯，都是一段故事的起點', 'Every glass is where a story begins')}</h3>
          <p>{t(
            'Black Pearl Bar 坐落於台北東區巷弄之中，是一間以精緻威士忌與創意調酒為核心的私密酒吧。',
            'Nestled in the alleys of Taipei\'s East District, Black Pearl Bar is an intimate venue centered around fine whisky and creative cocktails.'
          )}</p>
          <p>{t(
            '我們相信，好的酒不只是飲料，而是一種體驗。每一瓶酒背後都有其產地的風土、職人的工藝，以及那個年份的記憶。',
            'We believe a great drink is more than a beverage — it\'s an experience shaped by terroir, craftsmanship, and the memory of a vintage year.'
          )}</p>

          <div className={styles.stats}>
            {[
              { num: '300+', label: t('酒款收藏', 'Bottles') },
              { num: '6',    label: t('年資歷', 'Years') },
              { num: '50+',  label: t('創意調酒', 'Cocktails') },
            ].map(s => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.num}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
