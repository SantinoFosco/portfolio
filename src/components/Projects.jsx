import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'

export default function Projects() {
  const { t } = useTranslation()
  return (
    <section id="projects">
      <h2>{t('projects.title')}</h2>
      {projects.map((project) => {
        const key = `projects.${project.id}`
        return (
          <article key={project.id} className="card project">
            <p className="eyebrow">{t(project.id === 'credit' ? 'projects.solo' : 'projects.team')}</p>
            <h3>{project.name}</h3>
            <p>{t(`${key}.summary`)}</p>

            <h4>{t('projects.problem')}</h4>
            <p>{t(`${key}.problem`)}</p>

            <h4>{t('projects.highlights')}</h4>
            <ul>
              {t(`${key}.h`, { returnObjects: true }).map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h4>{t('projects.architecture')}</h4>
            <ol className="flow">
              {project.flow.map((step) => <li key={step}>{step}</li>)}
            </ol>

            <ul className="tags">
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href={project.repo} target="_blank" rel="noreferrer">{t('projects.code')} →</a>
          </article>
        )
      })}
    </section>
  )
}
