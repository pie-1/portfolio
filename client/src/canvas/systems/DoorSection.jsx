import { useRef, useState } from 'react'
import { useTexture, Html } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'
import { useStore } from '../../store/useStore'

const WALL_X_OUTER = 3.5
const WALL_X_INNER = 1.7
const WALL_ANGLE = Math.atan2(WALL_X_OUTER - WALL_X_INNER, 4)

export default function DoorSection({ position, side, label, roomId, sketchName, paintedName }) {
  const { camera } = useThree()
  const setRoom = useStore((state) => state.setRoom)
  const setTransitioning = useStore((state) => state.setTransitioning)
  
  const doorRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  // Using your exact translated filenames
  const sketchTex = useTexture(`/textures/corridor/doors/${sketchName}.webp`)
  const paintedTex = useTexture(`/textures/corridor/doors/${paintedName}.webp`)
  const frameTex = useTexture('/textures/corridor/doors/door-frame.webp')
  const handleTex = useTexture('/textures/corridor/doors/door-handle.webp')
  
  // Sign and Arrow are in the main corridor folder
  const signTex = useTexture('/textures/corridor/sign-blank.webp')
  const arrowTex = useTexture('/textures/corridor/arrow.webp')

  const doorHeight = 2.5
  const doorWidth = doorHeight * 0.376 * 1.12

  const xBase = (WALL_X_OUTER + WALL_X_INNER) / 2
  const xPos = side === 'left' ? -xBase : xBase
  const finalRotation = (side === 'left' ? Math.PI / 2 : -Math.PI / 2) + (side === 'left' ? -WALL_ANGLE : WALL_ANGLE)

  // Tilt effect when close
  useFrame(() => {
    if (!doorRef.current) return
    const distance = Math.abs(camera.position.z - position[2])
    
    if (distance < 8) {
      const targetRot = (side === 'left' ? Math.PI / 2 : -Math.PI / 2) + (side === 'left' ? -0.2 : 0.2)
      doorRef.current.parent.rotation.y = THREE.MathUtils.lerp(doorRef.current.parent.rotation.y, targetRot, 0.05)
    } else {
      doorRef.current.parent.rotation.y = THREE.MathUtils.lerp(doorRef.current.parent.rotation.y, finalRotation, 0.05)
    }
  })

  const handleClick = () => {
    if (isOpen) return
    setIsOpen(true)
    setTransitioning(true)
    
    gsap.to(doorRef.current.rotation, {
      y: side === 'left' ? Math.PI * 0.6 : -Math.PI * 0.6,
      duration: 0.8,
      ease: 'power2.out',
      onComplete: () => {
        const direction = new THREE.Vector3()
        camera.getWorldDirection(direction)
        gsap.to(camera.position, {
          x: camera.position.x + direction.x * 8,
          z: camera.position.z + direction.z * 8,
          duration: 1.5,
          ease: 'power2.inOut',
          onComplete: () => {
            setRoom(roomId)
            setTransitioning(false)
          }
        })
      }
    })
  }

  return (
    <group position={[xPos, position[1], position[2]]} rotation={[0, finalRotation, 0]}>
      
      {/* Door Frame */}
      <mesh position={[0, -0.4, 0.01]}>
        <planeGeometry args={[doorWidth + 0.2, doorHeight + 0.1]} />
        <meshBasicMaterial map={frameTex} transparent alphaTest={0.1} />
      </mesh>

      {/* Door Itself */}
      <group ref={doorRef} position={[-doorWidth / 2, -0.4, 0.02]}>
        <mesh 
          position={[doorWidth / 2, 0, 0]} 
          onClick={handleClick}
          onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
        >
          <planeGeometry args={[doorWidth, doorHeight]} />
          <meshBasicMaterial map={hovered ? paintedTex : sketchTex} transparent alphaTest={0.1} />
        </mesh>

        {/* Handle */}
        <mesh position={[doorWidth - 0.15, 0, 0.01]}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshBasicMaterial map={handleTex} transparent alphaTest={0.1} />
        </mesh>
      </group>

      {/* Sign above door */}
      <group position={[0, 1.2, 0.01]}>
        <mesh>
          <planeGeometry args={[1.5, 0.8]} />
          <meshBasicMaterial map={signTex} transparent alphaTest={0.1} />
        </mesh>
        <Html position={[0, 0, 0.01]} center transform occlude>
          <div style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '24px', color: '#111', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
            {label}
          </div>
        </Html>
      </group>

      {/* Arrow */}
      <mesh position={[0, -0.5, 0.01]}>
        <planeGeometry args={[0.8, 0.4]} />
        <meshBasicMaterial map={arrowTex} transparent alphaTest={0.1} />
      </mesh>
    </group>
  )
}