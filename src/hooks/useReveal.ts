import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    )

    // Small delay to ensure DOM is ready after render
    const raf = requestAnimationFrame(() => {
      // Observe element itself
      if (el.classList.contains('reveal')) {
        observer.observe(el)
      }

      // Observe all .reveal children
      const children = el.querySelectorAll('.reveal')
      children.forEach((child, i) => {
        ;(child as HTMLElement).style.setProperty('--stagger', String(i))
        observer.observe(child)
      })
    })

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return ref
}
