import { useReveal } from '../hooks/useReveal'
import './Achievements.css'

const ITEMS = [
  {
    title: 'ERP-система за 6 месяцев',
    desc: 'Спроектировал архитектуру и с нуля реализовал модульную ERP на Angular 16 — от первого коммита до промышленной эксплуатации на заводе',
    tag: 'Архитектура',
    color: '#7c6aff',
    featured: true,
  },
  {
    title: 'Миграция без даунтайма',
    desc: 'Переписал ключевые модули с React на Angular в работающем продукте, сохранив непрерывность для пользователей',
    tag: 'Миграция',
    color: '#f472b6',
    featured: false,
  },
  {
    title: 'Real-time на 50+ устройств',
    desc: 'WebSocket-синхронизация смен и статусов между рабочими местами в медицинских и производственных системах',
    tag: 'WebSocket',
    color: '#60a5fa',
    featured: false,
  },
  {
    title: 'CI/CD с нуля',
    desc: 'Настроил полный pipeline: ESLint, commitlint, автотесты, Docker-сборка и деплой — для двух коммерческих проектов',
    tag: 'DevOps',
    color: '#fbbf24',
    featured: false,
  },
]

export function Achievements() {
  const ref = useReveal()

  return (
    <section id="achievements" className="achievements section--elevated" ref={ref as React.RefObject<HTMLElement>}>
      <h2 className="section-title reveal">Ключевые достижения</h2>
      <div className="achievements__grid reveal-stagger">
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className={`achievements__card reveal ${item.featured ? 'achievements__card--featured' : ''}`}
            style={{ '--card-color': item.color } as React.CSSProperties}
          >
            <span className="achievements__tag">{item.tag}</span>
            <h3 className="achievements__card-title">{item.title}</h3>
            <p className="achievements__card-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
