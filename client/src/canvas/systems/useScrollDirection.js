import { useEffect, useRef } from 'react'

/**
 * Returns a ref whose .current is:
 *   +1  scrolling forward (wheel down)
 *   -1  scrolling backward (wheel up)
 *    0  not scrolling
 * Decays to 0 after a short idle so the character stops.
 */
export function useScrollDirection(decayMs = 120) {
  const direction = useRef(0)
  const timer = useRef(null)

  useEffect(() => {
    const onWheel = (e) => {
      direction.current = e.deltaY > 0 ? 1 : -1
      clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        direction.current = 0
      }, decayMs)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      clearTimeout(timer.current)
    }
  }, [decayMs])

  return direction
}