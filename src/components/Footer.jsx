import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2026 The Black Pearl Bar · All rights reserved</p>
      <div className={styles.social}>
        {['Instagram', 'Facebook', 'LINE'].map(s => (
          <a key={s} href="#">{s}</a>
        ))}
      </div>
    </footer>
  )
}
