import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './locales/es.json'
import en from './locales/en.json'

// Idioma inicial: el que eligió antes el visitante o, si no, el de su navegador.
function initialLanguage() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // localStorage puede estar bloqueado: seguimos con el del navegador.
  }
  return navigator.language?.startsWith('es') ? 'es' : 'en'
}

i18n.on('languageChanged', (lang) => {
  document.documentElement.lang = lang
  try {
    localStorage.setItem('lang', lang)
  } catch {
    // Sin persistencia, el selector igual funciona.
  }
})

i18n.use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  lng: initialLanguage(),
  fallbackLng: 'es',
  interpolation: { escapeValue: false }, // React ya escapa el texto
})

export default i18n
