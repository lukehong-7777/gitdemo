import { useState, useEffect } from 'react'
import './App.css'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Events from './components/Events'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [lang, setLang]   = useState('zh')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const toggleLang  = () => setLang(l => l === 'zh' ? 'en' : 'zh')

  const t = (zh, en) => lang === 'zh' ? zh : en

  return (
    <>
      <Nav theme={theme} lang={lang} onToggleTheme={toggleTheme} onToggleLang={toggleLang} t={t} />
      <Hero t={t} />
      <About t={t} />
      <Menu t={t} />
      <Events t={t} />
      <Contact t={t} />
      <Footer />
    </>
  )
}
