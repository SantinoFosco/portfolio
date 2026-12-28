import { useTranslation } from 'react-i18next'
import { skills } from '../data/skills'

export default function Skills() {
  const { t } = useTranslation()
  return (
    <section id="skills">
      <h2>{t('skills.title')}</h2>
      <div className="grid">
        {skills.map((group) => (
          <div key={group.id} className="card">
            <h3>{t(`skills.${group.id}`)}</h3>
            <ul className="tags">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
