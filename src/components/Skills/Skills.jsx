import { frontendSkills, toolsSkills } from '../../data/skills'
import styles from './Skills.module.css'

function SkillBadge({ skill }) {
  const Icon = skill.icon
  return (
    <div className={styles.badge} style={{ '--icon-color': skill.color }}>
      <Icon className={styles.badgeIcon} aria-hidden="true" />
      <span className={styles.badgeName}>{skill.name}</span>
    </div>
  )
}

function SkillColumn({ title, skills }) {
  return (
    <div className={styles.column}>
      <h3 className={styles.columnTitle}>{title}</h3>
      <div className={styles.badges}>
        {skills.map((skill) => (
          <SkillBadge key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>What I work with</span>
          <h2 className={styles.heading}>My Skills</h2>
        </div>

        <div className={styles.grid}>
          <SkillColumn title="Frontend" skills={frontendSkills} />
          <SkillColumn title="Tools" skills={toolsSkills} />
        </div>
      </div>
    </section>
  )
}

export default Skills
