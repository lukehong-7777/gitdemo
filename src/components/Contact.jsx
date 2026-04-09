import styles from './Contact.module.css'

export default function Contact({ t }) {
  const info = [
    {
      label: t('地址', 'Address'),
      content: t(
        '台北市大安區忠孝東路四段\n216 巷 32 弄 8 號 B1',
        'B1, No.8, Alley 32, Lane 216\nSec. 4, Zhongxiao E. Rd., Da\'an, Taipei'
      ),
    },
    {
      label: t('營業時間', 'Hours'),
      content: t(
        '週二 ─ 週四　18:00 – 02:00\n週五 ─ 週六　18:00 – 03:00\n週日　18:00 – 01:00\n週一 公休',
        'Tue – Thu　18:00 – 02:00\nFri – Sat　18:00 – 03:00\nSun　18:00 – 01:00\nClosed Monday'
      ),
    },
    {
      label: t('預約訂位', 'Reservations'),
      content: '+886 2 2771-8888\nreservation@blackpearlbar.tw',
    },
  ]

  return (
    <div id="contact" className={styles.wrap}>
      <div className={styles.inner}>
        <span className="section-label">Find Us</span>
        <h2>{t('來找我們', 'Visit Us')}</h2>

        <div className={styles.grid}>
          <div>
            {info.map(item => (
              <div key={item.label} className={styles.block}>
                <h4>{item.label}</h4>
                <p style={{ whiteSpace: 'pre-line' }}>{item.content}</p>
              </div>
            ))}
          </div>

          <div className={styles.map}>
            <span>📍</span>
            <p>{t('台北市大安區\n忠孝東路四段 216 巷', 'Lane 216, Sec. 4\nZhongxiao E. Rd., Taipei')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
