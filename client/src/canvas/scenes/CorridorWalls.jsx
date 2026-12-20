import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const WALL_X_OUTER = 3.5
const WALL_X_INNER = 1.7

export default function CorridorWalls({ zStart = 10, length = 80, doorPositions = [] }) {
  const corridorHeight = 3.5

  // Using your exact translated filenames
  const floorTexture = useTexture('/textures/corridor/floor_wood.webp')
  const wallTexture = useTexture('/textures/corridor/wall_texture.webp')
  const ceilingTexture = useTexture('/textures/corridor/ceiling_texture.webp')

  // Repeat textures
  useMemo(() => {
    if (wallTexture) {
      wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping
      wallTexture.repeat.set(2, 1)
    }
  }, [wallTexture])

  const generateWallSegments = (side) => {
    const segments = []
    const isLeft = side === 'left'
    const baseX = isLeft ? -WALL_X_OUTER : WALL_X_OUTER
    const innerX = isLeft ? -WALL_X_INNER : WALL_X_INNER

    let currentZ = zStart
    const endZ = zStart - length

    const sideDoors = doorPositions.filter(d => d.side === side).sort((a, b) => b.z - a.z)

    sideDoors.forEach(door => {
      const doorStartZ = door.z + 2.0
      const doorEndZ = door.z - 2.0

      // 1. Filler before door
      if (currentZ > doorStartZ) {
        const segLength = currentZ - doorStartZ
        segments.push({
          position: [baseX, 0, currentZ - segLength / 2],
          rotation: [0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0],
          width: segLength
        })
      }

      // 2. Hidden connector
      const connWidth = Math.abs(baseX - innerX)
      const connX = (innerX + baseX) / 2
      segments.push({
        position: [connX, 0, doorEndZ],
        rotation: [0, Math.PI, 0], 
        width: connWidth
      })

      currentZ = doorEndZ
    })

    // Final filler
    if (currentZ > endZ) {
      const segLength = currentZ - endZ
      segments.push({
        position: [baseX, 0, currentZ - segLength / 2],
        rotation: [0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0],
        width: segLength
      })
    }

    return segments
  }

  const leftSegments = useMemo(() => generateWallSegments('left'), [zStart, length, doorPositions])
  const rightSegments = useMemo(() => generateWallSegments('right'), [zStart, length, doorPositions])

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -corridorHeight / 2, zStart - length / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[WALL_X_OUTER * 2, length]} />
        <meshStandardMaterial map={floorTexture} color="#ffffff" />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, corridorHeight / 2, zStart - length / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[WALL_X_OUTER * 2, length]} />
        <meshStandardMaterial map={ceilingTexture} color="#ffffff" />
      </mesh>

      {/* Walls */}
      {[...leftSegments, ...rightSegments].map((seg, i) => (
        <mesh key={i} position={seg.position} rotation={seg.rotation} receiveShadow>
          <planeGeometry args={[seg.width, corridorHeight]} />
          <meshStandardMaterial map={wallTexture} color="#ffffff" />
        </mesh>
      ))}
    </group>
  )
}