import { useReveal } from '../hooks/useReveal'
import './Skills.css'

interface SkillGroup {
  title: string
  color: string
  items: { name: string; level: 'core' | 'strong' | 'familiar' }[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    color: '#7c6aff',
    items: [
      { name: 'Angular 14+', level: 'core' },
      { name: 'TypeScript', level: 'core' },
      { name: 'RxJS', level: 'core' },
      { name: 'NgRx', level: 'core' },
      { name: 'JavaScript', level: 'strong' },
      { name: 'Angular Material', level: 'strong' },
      { name: 'PrimeNG', level: 'strong' },
      { name: 'Tailwind CSS', level: 'strong' },
      { name: 'HTML5 / CSS3', level: 'strong' },
      { name: 'React', level: 'familiar' },
    ],
  },
  {
    title: 'Интеграции',
    color: '#f472b6',
    items: [
      { name: 'WebSocket', level: 'core' },
      { name: 'REST API', level: 'core' },
      { name: 'gRPC', level: 'familiar' },
    ],
  },
  {
    title: 'Backend',
    color: '#34d399',
    items: [
      { name: 'Python', level: 'strong' },
      { name: 'Django', level: 'strong' },
      { name: 'FastAPI', level: 'strong' },
    ],
  },
  {
    title: 'Базы данных',
    color: '#fbbf24',
    items: [
      { name: 'PostgreSQL', level: 'strong' },
      { name: 'Redis', level: 'familiar' },
      { name: 'SQL', level: 'strong' },
    ],
  },
  {
    title: 'DevOps',
    color: '#60a5fa',
    items: [
      { name: 'Docker', level: 'strong' },
      { name: 'GitLab CI', level: 'strong' },
      { name: 'GitHub Actions', level: 'strong' },
      { name: 'Linux', level: 'strong' },
      { name: 'Nginx', level: 'familiar' },
    ],
  },
  {
    title: 'Дополнительно',
    color: '#a78bfa',
    items: [
      { name: 'IoT / Raspberry Pi', level: 'familiar' },
      { name: 'Telegram API', level: 'strong' },
      { name: 'Парсинг данных', level: 'strong' },
    ],
  },
]

const LEVEL_LABELS: Record<string, string> = {
  core: 'Основной',
  strong: 'Уверенный',
  familiar: 'Знакомство',
}

export function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="skills section--elevated" ref={ref as React.RefObject<HTMLElement>}>
      <h2 className="section-title reveal">Технические навыки</h2>
      <div className="skills__legend reveal">
        <span className="skills__legend-item">
          <span className="skills__legend-dot skills__legend-dot--core" /> Основной стек
        </span>
        <span className="skills__legend-item">
          <span className="skills__legend-dot skills__legend-dot--strong" /> Уверенное владение
        </span>
        <span className="skills__legend-item">
          <span className="skills__legend-dot skills__legend-dot--familiar" /> Знакомство
        </span>
      </div>
      <div className="skills__grid reveal-stagger">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.title}
            className="skills__group reveal"
            style={{ '--group-color': group.color } as React.CSSProperties}
          >
            <h3 className="skills__group-title">{group.title}</h3>
            <div className="skills__tags">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className={`skills__tag skills__tag--${item.level}`}
                  title={LEVEL_LABELS[item.level]}
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
