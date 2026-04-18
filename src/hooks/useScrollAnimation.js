import { useInView } from 'react-intersection-observer'

export function useScrollAnimation(options = {}) {
  const { delay = 0, duration = 0.65, y = 32, ...inViewOptions } = options
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
    ...inViewOptions,
  })

  return {
    ref,
    isInView: inView,
    initial: { opacity: 0, y },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration, delay, ease: 'easeOut' },
  }
}
