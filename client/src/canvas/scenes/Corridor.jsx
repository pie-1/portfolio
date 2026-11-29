import { useMemo } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

const WALL_X_OUTER = 3.5
const WALL_X_INNER = 1.7
const DOOR_Z_SPAN = 4
const WALL_LENGTH = Math.sqrt(Math.pow(WALL_X_OUTER - WALL_X_INNER, 2) + Math.pow(DOOR_Z_SPAN, 2))
const WALL_ANGLE = Math.atan2(WALL_X_OUTER - WALL_X_INNER, DOOR_Z_SPAN)
const WALL_HEIGHT = 3.5

export default function Corridor() {
  const floorTex = useTexture('/textures/corridor/floor-wood.webp')
  const wallTex = useTexture('/textures/corridor/wall-texture.webp')
  const ceilingTex = useTexture('/textures/corridor/ceiling-texture.webp')

  useMemo(() => {
    [floorTex, wallTex, ceilingTex].forEach(tex => {
      if(tex) {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping
        tex.colorSpace = THREE.SRGBColorSpace
      }
    })
    if(floorTex) floorTex.repeat.set(2, 20)
    if(ceilingTex) ceilingTex.repeat.set(2, 20)
  }, [floorTex, wallTex, ceilingTex])

  // We will hardcode the door positions for the math to work
  const doorZs = [-15, -35] // Gallery, About
  const leftWallSegments = []
  const rightWallSegments = []

  // Generate wall segments (Simulating the sawtooth)
  // This is a simplified version of ITom's logic
  let currentZ = 5
  
  // Start with a flat wall leading up to the first door
  leftWallSegments.push({ z: (5 + -11) / 2, length: 16, rot: Math.PI / 2, x: -WALL_X_OUTER })
  rightWallSegments.push({ z: (5 + -31) / 2, length: 36, rot: -Math.PI / 2, x: WALL_X_OUTER })

  // Add the angled door sections
  leftWallSegments.push({ z: -15, length: WALL_LENGTH, rot: Math.PI / 2 - WALL_ANGLE, x: -(WALL_X_OUTER + WALL_X_INNER) / 2 })
  leftWallSegments.push({ z: -25, length: 16, rot: Math.PI / 2, x: -WALL_X_OUTER })
  
  rightWallSegments.push({ z: -35, length: WALL_LENGTH, rot: -Math.PI / 2 + WALL_ANGLE, x: (WALL_X_OUTER + WALL_X_INNER) / 2 })
  rightWallSegments.push({ z: -45, length: 16, rot: -Math.PI / 2, x: WALL_X_OUTER })

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -WALL_HEIGHT / 2, -40]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[WALL_X_OUTER * 2, 100]} />
        <meshStandardMaterial map={floorTex} color="#ffffff" />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, WALL_HEIGHT / 2, -40]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[WALL_X_OUTER * 2, 100]} />
        <meshStandardMaterial map={ceilingTex} color="#ffffff" />
      </mesh>

      {/* Left Walls */}
      {leftWallSegments.map((seg, i) => (
        <mesh key={`l-${i}`} position={[seg.x, 0, seg.z]} rotation={[0, seg.rot, 0]} receiveShadow>
          <planeGeometry args={[seg.length, WALL_HEIGHT]} />
          <meshStandardMaterial map={wallTex} color="#ffffff" />
        </mesh>
      ))}

      {/* Right Walls */}
      {rightWallSegments.map((seg, i) => (
        <mesh key={`r-${i}`} position={[seg.x, 0, seg.z]} rotation={[0, seg.rot, 0]} receiveShadow>
          <planeGeometry args={[seg.length, WALL_HEIGHT]} />
          <meshStandardMaterial map={wallTex} color="#ffffff" />
        </mesh>
      ))}
    </group>
  )
}