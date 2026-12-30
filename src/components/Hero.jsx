import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'

export default function Hero() {
  const { t, i18n } = useTranslation()
  const cv = profile.cv[i18n.resolvedLanguage]
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="badge">{t('hero.role')}</p>
        <p className="greeting">{t('hero.greeting')}</p>
        <h1 className="gradient-text">{profile.name}</h1>
        <p className="tagline">{t('hero.tagline')}</p>
        <div className="actions">
          <a className="button primary" href="#projects">{t('hero.projects')}</a>
          {cv && <a className="button" href={cv} download>{t('hero.cv')}</a>}
          <a className="button" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          {profile.linkedin && <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </div>

      <figure className="portrait">
        <img src="/my-photo.webp" alt={profile.name} width="800" height="923" />
        <span className="chip chip-top">Python · FastAPI</span>
        <span className="chip chip-bottom">Java · Spring Boot</span>
      </figure>
    </section>
  )
}
