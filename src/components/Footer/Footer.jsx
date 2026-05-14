import { FaGithub, FaWhatsapp } from 'react-icons/fa'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.socials}>
          <a
            href="https://github.com/DAVI1771"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a
            href="https://wa.me/251961951804"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="WhatsApp"
          >
            <FaWhatsapp aria-hidden="true" />
          </a>
        </div>

        <p className={styles.copyright}>Davi &copy; 2024</p>
        <p className={styles.tag}>Built with React</p>
      </div>
    </footer>
  )
}

export default Footer
