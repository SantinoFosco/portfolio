import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()
  return (
    <section id="about">
      <h2>{t('about.title')}</h2>
      <div className="about-grid">
        <div>
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>
        <ol className="timeline">
          {t('about.timeline', { returnObjects: true }).map((item) => (
            <li key={item.title}>
              <span className="period">{item.period}</span>
              <strong>{item.title}</strong>
              <span className="place">{item.place}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
