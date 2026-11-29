import { useRef, useState } from 'react'
import { useTexture, Html } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'
import { useStore } from '../../store/useStore'

const WALL_X_OUTER = 3.5
const WALL_X_INNER = 1.7
const DOOR_Z_SPAN = 4
const WALL_ANGLE = Math.atan2(WALL_X_OUTER - WALL_X_INNER, DOOR_Z_SPAN)

export default function DoorSection({ zPosition, side, label, roomId, sketchUrl, paintedUrl }) {
  const setRoom = useStore((state) => state.setRoom)
  const setTransitioning = useStore((state) => state.setTransitioning)
  
  const doorRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const sketchTex = useTexture(sketchUrl)
  const paintedTex = useTexture(paintedUrl)
  const frameTex = useTexture('/textures/corridor/doors/frame.webp')
  const signTex = useTexture('/textures/corridor/slate.webp')
  const arrowTex = useTexture('/textures/corridor/arrow.webp')

  const doorHeight = 2.5
  const doorWidth = doorHeight * 0.376 * 1.12

  // Math to place the door in the angled wall
  const xBase = (WALL_X_OUTER + WALL_X_INNER) / 2
  const xPos = side === 'left' ? -xBase : xBase
  const baseRot = side === 'left' ? Math.PI / 2 : -Math.PI / 2
  const rotOffset = side === 'left' ? -WALL_ANGLE : WALL_ANGLE
  const finalRotation = baseRot + rotOffset

  const handleClick = () => {
    if (isOpen) return
    setIsOpen(true)
    setTransitioning(true)
    
    gsap.to(doorRef.current.rotation, {
      y: side === 'left' ? Math.PI * 0.6 : -Math.PI * 0.6,
      duration: 0.8,
      ease: 'power2.out',
      onComplete: () => {
        setTimeout(() => {
          setRoom(roomId)
          setTransitioning(false)
        }, 500)
      }
    })
  }

  return (
    <group position={[xPos, 0, zPosition]} rotation={[0, finalRotation, 0]}>
      
      {/* The frame */}
      <mesh position={[0, -0.4, 0.01]}>
        <planeGeometry args={[doorWidth + 0.2, doorHeight + 0.1]} />
        <meshBasicMaterial map={frameTex} transparent alphaTest={0.1} />
      </mesh>

      {/* The Door */}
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
      </group>

      {/* Sign */}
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