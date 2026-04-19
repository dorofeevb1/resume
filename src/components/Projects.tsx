import { useReveal } from '../hooks/useReveal'
import './Projects.css'

interface Project {
  title: string
  desc: string
  stack: string[]
  link?: string
  linkLabel?: string
  color: string
}

const PROJECTS: Project[] = [
  {
    title: 'Медицинская платформа',
    desc: 'Линейка приложений для ведения смен медсестёр, учёта пациентов и планирования работы персонала. Real-time синхронизация между рабочими местами.',
    stack: ['Angular 14+', 'NgRx', 'WebSocket', 'Angular Material', 'Tailwind CSS'],
    color: '#7c6aff',
  },
  {
    title: 'ERP-система для производства',
    desc: 'Модульная система автоматизации завода: отслеживание оборудования, управление заказами, Kanban-доска, внутренний мессенджер. Полный цикл от архитектуры до деплоя.',
    stack: ['Angular 16', 'RxJS', 'WebSocket', 'Docker', 'CI/CD'],
    link: 'https://github.com/dorofeevb1',
    linkLabel: 'GitHub',
    color: '#f472b6',
  },
  {
    title: 'Аналитический дашборд',
    desc: 'Интерфейс визуализации больших объёмов данных с оптимизированным UX для высоконагруженных сценариев.',
    stack: ['Angular', 'RxJS', 'REST API'],
    color: '#60a5fa',
  },
]

export function Projects() {
  const ref = useReveal()

  return (
    <section id="projects" className="projects section--elevated" ref={ref as React.RefObject<HTMLElement>}>
      <h2 className="section-title reveal">Проекты</h2>
      <p className="projects__note reveal">
        Основные проекты выполнены под NDA. Исходный код доступен по запросу.
      </p>
      <div className="projects__grid reveal-stagger">
        {PROJECTS.map((project, i) => (
          <div
            key={i}
            className="projects__card reveal"
            style={{ '--proj-color': project.color } as React.CSSProperties}
          >
            <div className="projects__card-header">
              <h3 className="projects__card-title">{project.title}</h3>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects__card-link"
                >
                  {project.linkLabel || 'Ссылка'}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </a>
              )}
            </div>
            <p className="projects__card-desc">{project.desc}</p>
            <div className="projects__card-stack">
              {project.stack.map((tech) => (
                <span key={tech} className="projects__card-tech">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
