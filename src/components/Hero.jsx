import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'

export default function Hero() {
  const { t, i18n } = useTranslation()
  const cv = profile.cv[i18n.resolvedLanguage]
  return (
    <section className="hero">
      <p className="eyebrow">{t('hero.role')}</p>
      <h1>{profile.name}</h1>
      <p className="tagline">{t('hero.tagline')}</p>
      <div className="actions">
        <a className="button primary" href="#projects">{t('hero.projects')}</a>
        {cv && <a className="button" href={cv} download>{t('hero.cv')}</a>}
        <a className="button" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  )
}
