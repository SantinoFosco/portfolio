import { useTranslation } from 'react-i18next'
import Timeline from './Timeline'

export default function About() {
  const { t } = useTranslation()
  return (
    <section id="about">
      <h2>{t('about.title')}</h2>
      <p>{t('about.p1')}</p>
      <p>{t('about.p2')}</p>
      <Timeline />
    </section>
  )
}
