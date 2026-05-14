import profilePhoto from '../../assets/profile-photo.svg'
import styles from './About.module.css'

const STATS = [
  { value: '3', label: 'Projects' },
  { value: '2+', label: 'Years Learning' },
  { value: '1', label: 'Internship' },
]

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        {/* Photo */}
        <div className={styles.imageWrapper}>
          <img src={profilePhoto} alt="Biruk Tefera" className={styles.photo} />
          <span className={styles.imageBorder} aria-hidden="true" />
        </div>

        {/* Bio */}
        <div className={styles.content}>
          <span className={styles.sectionLabel}>Get to know me</span>
          <h2 className={styles.heading}>About Me</h2>
          <p className={styles.bio}>
            I&apos;m a React Developer based in Bishoftu, Ethiopia. I specialize in building
            modern, fast, and responsive web applications for businesses. I turn ideas into
            clean, functional digital experiences.
          </p>

          <div className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>

          <a href="/cv.pdf" download className={styles.btnDownload}>
            Download CV
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
