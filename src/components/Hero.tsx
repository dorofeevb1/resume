import { useEffect, useState } from 'react'
import './Hero.css'

export function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className={`hero ${visible ? 'hero--visible' : ''}`}>
      <div className="hero__bg">
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
        <div className="hero__glow hero__glow--3" />
        <div className="hero__grid-pattern" />
      </div>
      <div className="hero__content">
        <p className="hero__greeting">Привет, я</p>
        <h1 className="hero__name">
          Богдан{' '}
          <span className="hero__accent">Дорофеев</span>
        </h1>
        <p className="hero__role">Middle+ Frontend Developer</p>
        <p className="hero__sub">
          5 лет опыта &middot; Angular &middot; TypeScript &middot; Real-time системы
        </p>
        <div className="hero__actions">
          <a href="#contact" className="hero__btn hero__btn--primary">
            Связаться со мной
          </a>
          <a
            href="/Dorofeev_Bogdan_Resume.docx"
            download
            className="hero__btn hero__btn--ghost"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Скачать резюме
          </a>
        </div>
      </div>
      <a href="#about" className="hero__scroll-arrow" aria-label="Вниз">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  )
}
