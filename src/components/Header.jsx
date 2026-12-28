import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'
import LanguageSelector from './LanguageSelector'

const sections = ['about', 'skills', 'projects', 'contact']

export default function Header() {
  const { t } = useTranslation()
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand">{profile.name}</a>
        <nav>
          {sections.map((id) => (
            <a key={id} href={`#${id}`}>{t(`nav.${id}`)}</a>
          ))}
        </nav>
        <LanguageSelector />
      </div>
    </header>
  )
}
