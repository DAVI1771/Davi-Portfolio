import { useState, useEffect } from 'react'
import { FaGithub, FaWhatsapp } from 'react-icons/fa'
import styles from './Hero.module.css'

const PHRASES = [
  'React Developer building modern web experiences for businesses',
  'Turning ideas into clean, functional digital experiences',
  'Building fast, responsive web applications',
]

function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = PHRASES[phraseIndex]
    let timeout

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 45)
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 22)
    } else {
      setIsDeleting(false)
      setPhraseIndex((i) => (i + 1) % PHRASES.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, phraseIndex])

  const displayedText = PHRASES[phraseIndex].slice(0, charIndex)

  return (
    <section id="home" className={styles.hero}>
      {/* Animated background shapes */}
      <div className={styles.background} aria-hidden="true">
        <span className={`${styles.shape} ${styles.shape1}`} />
        <span className={`${styles.shape} ${styles.shape2}`} />
        <span className={`${styles.shape} ${styles.shape3}`} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.greeting}>Hello, world 👋</p>

          <h1 className={styles.heading}>
            Hi, I&apos;m <span className={styles.accent}>Biruk</span>
          </h1>

          <p className={styles.subtitle}>
            <span>{displayedText}</span>
            <span className={styles.cursor} aria-hidden="true">|</span>
          </p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.btnPrimary}>
              View My Work
            </a>
            <a href="#contact" className={styles.btnSecondary}>
              Hire Me
            </a>
          </div>

          <div className={styles.socials}>
            <a
              href="https://github.com/DAVI1771"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub profile"
            >
              <FaGithub />
            </a>
            <a
              href="https://wa.me/251961951804"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="WhatsApp contact"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
