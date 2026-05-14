import { FaEnvelope, FaGithub, FaWhatsapp } from 'react-icons/fa'
import styles from './Contact.module.css'

const CONTACTS = [
  {
    id: 'email',
    icon: FaEnvelope,
    label: 'Email',
    value: 'birukteferahunde@gmail.com',
    href: 'mailto:birukteferahunde@gmail.com',
    external: false,
  },
  {
    id: 'github',
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/DAVI1771',
    href: 'https://github.com/DAVI1771',
    external: true,
  },
  {
    id: 'whatsapp',
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+251 961 951 804',
    href: 'https://wa.me/251961951804',
    external: true,
  },
]

function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Get in touch</span>
          <h2 className={styles.heading}>Let&apos;s Work Together</h2>
          <p className={styles.subtitle}>
            Available for freelance projects and collaborations
          </p>
        </div>

        <div className={styles.cards}>
          {CONTACTS.map(({ id, icon: Icon, label, value, href, external }) => (
            <a
              key={id}
              href={href}
              className={styles.card}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              <div className={styles.cardIcon}>
                <Icon aria-hidden="true" />
              </div>
              <span className={styles.cardLabel}>{label}</span>
              <span className={styles.cardValue}>{value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact
