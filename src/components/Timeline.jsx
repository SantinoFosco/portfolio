import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

// En pantallas chicas o con animaciones reducidas, la línea queda vertical.
const QUERY = '(min-width: 721px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)'
const HEADER = 64

export default function Timeline() {
  const { t } = useTranslation()
  const [horizontal, setHorizontal] = useState(() => window.matchMedia(QUERY).matches)
  const wrapper = useRef(null)
  const sticky = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const media = window.matchMedia(QUERY)
    const update = () => setHorizontal(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!horizontal) return
    const box = wrapper.current
    const list = track.current
    let distance = 0

    // Avance del scroll (0 a 1) traducido a desplazamiento horizontal.
    const move = () => {
      const scrolled = HEADER - box.getBoundingClientRect().top
      const progress = distance ? Math.min(Math.max(scrolled / distance, 0), 1) : 1
      list.style.transform = `translateX(${-progress * distance}px)`
      bar.current.style.transform = `scaleX(${progress})`
    }

    // El alto extra del contenedor es el scroll que "dura" la línea de tiempo.
    const measure = () => {
      distance = Math.max(list.scrollWidth - sticky.current.clientWidth, 0)
      box.style.height = `${sticky.current.offsetHeight + distance}px`
      move()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(list)
    observer.observe(sticky.current)
    window.addEventListener('scroll', move, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', move)
      box.style.height = ''
      list.style.transform = ''
    }
  }, [horizontal])

  return (
    <div ref={wrapper} className={horizontal ? 'horizontal' : undefined}>
      <div ref={sticky} className="timeline-sticky">
        <h3 className="timeline-title">{t('about.timelineTitle')}</h3>
        <ol ref={track} className="timeline">
          {t('about.timeline', { returnObjects: true }).map((item) => (
            <li key={item.place} className={`step ${item.type}`}>
              <div className="step-card">
                <span className="type">{t(`about.types.${item.type}`)}</span>
                <span className="period">{item.period}</span>
                <h4>{item.title}</h4>
                <span className="place">{item.place}</span>
                <ul>
                  {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        {horizontal && <div className="progress"><span ref={bar} /></div>}
      </div>
    </div>
  )
}
