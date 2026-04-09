import { useState, useEffect } from 'react'
import styles from './Nav.module.css'

export default function Nav({ theme, lang, onToggleTheme, onToggleLang, t }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const smoothTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
    document.body.style.overflow = ''
  }

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  const links = [
    { id: 'about',   label: t('關於我們', 'About') },
    { id: 'menu',    label: t('酒單', 'Menu') },
    { id: 'events',  label: t('活動', 'Events') },
    { id: 'contact', label: t('聯絡', 'Contact') },
  ]

  return (
    <>
      {/* Mobile fullscreen menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        {links.map(l => (
          <button key={l.id} className={styles.mobileLink} onClick={() => smoothTo(l.id)}>
            {l.label}
          </button>
        ))}
        <div className={styles.mobileControls}>
          <button className={styles.toggleBtn} onClick={onToggleLang}>
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
        </div>
      </div>

      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.logo}>The Black Pearl</div>

        <ul className={styles.links}>
          {links.map(l => (
            <li key={l.id}>
              <button className={styles.link} onClick={() => smoothTo(l.id)}>{l.label}</button>
            </li>
          ))}
        </ul>

        <div className={styles.controls}>
          <button className={styles.toggleBtn} onClick={onToggleLang}>
            {lang === 'zh' ? 'EN' : '中文'}
          </button>

          {/* Theme switch */}
          <label className={styles.themeSwitch} title="切換明暗模式">
            <input type="checkbox" checked={theme === 'light'} onChange={onToggleTheme} />
            <div className={styles.track} />
            <div className={styles.thumb}>{theme === 'dark' ? '🌙' : '☀️'}</div>
          </label>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hOpen : ''}`}
            onClick={toggleMenu}
            aria-label="menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </>
  )
}
