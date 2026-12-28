import { useTranslation } from 'react-i18next'

export default function LanguageSelector() {
  const { t, i18n } = useTranslation()
  return (
    <div className="lang" role="group" aria-label={t('nav.language')}>
      {['es', 'en'].map((lang) => (
        <button
          key={lang}
          type="button"
          aria-pressed={i18n.resolvedLanguage === lang}
          onClick={() => i18n.changeLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
