import { useReveal } from '../hooks/useReveal'
import './Experience.css'

interface Job {
  role: string
  company: string
  period: string
  points: string[]
}

const JOBS: Job[] = [
  {
    role: 'Frontend Developer',
    company: 'Облачные технологии',
    period: 'Сен 2025 — Мар 2026',
    points: [
      'Переписал ключевые модули продукта с React на Angular, унифицировав стек',
      'Интерфейсы для медицины: ведение смен, учёт пациентов, планирование',
      'Состояние на NgRx, UI на Angular Material и PrimeNG',
      'Real-time синхронизация через WebSocket',
      'Адаптивная вёрстка на Tailwind CSS под планшеты и десктопы',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Завод «Пластик Руси»',
    period: 'Мар 2025 — Сен 2025',
    points: [
      'С нуля модульная ERP-система на Angular 16',
      'Real-time WebSocket для отслеживания оборудования',
      'Kanban-система и внутренний мессенджер',
      'CI/CD pipeline с Docker-контейнерами',
      'Функции системного аналитика',
    ],
  },
  {
    role: 'Frontend Engineer',
    company: 'ВОТЧИТ.РУ',
    period: 'Апр — Июн 2024',
    points: [
      'Аналитическая система с визуализацией больших данных',
      'UX-оптимизация высоконагруженных дашбордов',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Фриланс',
    period: 'Июн 2022 — Апр 2024',
    points: [
      'Angular + REST API для клиентских проектов',
      'Python-автоматизация и парсинг',
      'Telegram-боты (Aiogram, Telethon)',
      'CI/CD и Docker для клиентов',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'meotyda',
    period: 'Май 2020 — Июн 2021',
    points: [
      'Аналитический интерфейс на Angular + RxJS',
      'Десктопное ПО на Python/PyQt5',
      'PostgreSQL + Docker-инфраструктура',
      'IoT с Raspberry Pi',
    ],
  },
]

export function Experience() {
  const ref = useReveal()

  return (
    <section id="experience" className="experience" ref={ref as React.RefObject<HTMLElement>}>
      <h2 className="section-title reveal">Опыт работы</h2>
      <div className="experience__timeline reveal-stagger">
        {JOBS.map((job, i) => (
          <div key={i} className="experience__item reveal">
            <div className="experience__dot">
              <span className="experience__dot-pulse" />
            </div>
            <div className="experience__card">
              <div className="experience__header">
                <div>
                  <h3 className="experience__role">{job.role}</h3>
                  <p className="experience__company">{job.company}</p>
                </div>
                <span className="experience__period">{job.period}</span>
              </div>
              <ul className="experience__list">
                {job.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
