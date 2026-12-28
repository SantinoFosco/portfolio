import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'

export default function Contact() {
  const { t } = useTranslation()
  return (
    <section id="contact">
      <h2>{t('contact.title')}</h2>
      <p>{t('contact.text')}</p>
      <div className="actions">
        {profile.email && <a className="button primary" href={`mailto:${profile.email}`}>{t('contact.email')}</a>}
        {profile.linkedin && <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        <a className="button" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </section>
  )
}
