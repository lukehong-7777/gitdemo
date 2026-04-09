import styles from './Hero.module.css'

export default function Hero({ t }) {
  const smoothTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.subtitle}>Since 2018 · Taipei</p>
        <h1>The <span>Black</span><br />Pearl Bar</h1>
        <p className={styles.desc}>{t('在喧囂城市中，為您保留一席寧靜的黑暗角落', 'A quiet corner of darkness reserved for you in the bustling city')}</p>
        <div className={styles.divider}><span>◆</span></div>
        <button className="btn" onClick={() => smoothTo('menu')}>
          {t('探索酒單', 'Explore Menu')}
        </button>
      </div>
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        Scroll
      </div>
    </div>
  )
}
