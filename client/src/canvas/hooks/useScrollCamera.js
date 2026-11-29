import { useRef, useEffect, useCallback } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore'

export default function useScrollCamera() {
  const { camera } = useThree()
  const targetZ = useRef(8)
  const currentZ = useRef(8)
  const isTransitioning = useStore((state) => state.isTransitioning)

  const handleWheel = useCallback((e) => {
    if (isTransitioning) return
    // Scroll down = move forward (decrease Z)
    targetZ.current = THREE.MathUtils.clamp(
      targetZ.current - e.deltaY * 0.01, // Slower speed to prevent blurring
      -90, // Max depth
      8    // Start position
    )
  }, [isTransitioning])

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [handleWheel])

  useFrame(() => {
    if (isTransitioning) return
    currentZ.current = THREE.MathUtils.lerp(currentZ.current, targetZ.current, 0.1)
    camera.position.z = currentZ.current
    camera.position.y = 0.2
  })
}