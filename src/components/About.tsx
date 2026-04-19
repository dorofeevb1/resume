import { useReveal } from '../hooks/useReveal'
import './About.css'

const STATS = [
  { value: '5+', label: 'лет опыта' },
  { value: '5', label: 'компаний' },
  { value: 'ERP', label: 'с нуля' },
  { value: 'RT', label: 'WebSocket' },
]

export function About() {
  const ref = useReveal()

  return (
    <section id="about" className="about" ref={ref as React.RefObject<HTMLElement>}>
      <h2 className="section-title reveal">О себе</h2>
      <div className="about__body reveal">
        <p>
          Frontend-разработчик с пятилетним опытом в создании веб-приложений и
          корпоративных систем. Основной стек —{' '}
          <strong>Angular (14+)</strong>, уверенно работаю с{' '}
          <strong>RxJS, NgRx</strong> и компонентными библиотеками.
        </p>
        <p>
          Дополнительно владею <strong>Python (Django/FastAPI)</strong> и
          DevOps-инструментами (Docker, CI/CD). Опыт полного цикла — от
          архитектуры до оптимизации производительности и real-time функционала.
        </p>
        <p className="about__note">
          Этот лендинг сделан на React — как демонстрация кроссфреймворкового опыта и работы с React-экосистемой.
        </p>
      </div>
      <div className="about__stats reveal-stagger">
        {STATS.map((s) => (
          <div key={s.label} className="about__stat reveal">
            <span className="about__stat-value">{s.value}</span>
            <span className="about__stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
