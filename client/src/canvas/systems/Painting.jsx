import { useState } from 'react'
import { useTexture } from '@react-three/drei'

export default function Painting({ position, rotation, sketchUrl, paintedUrl }) {
  const [hovered, setHovered] = useState(false)
  
  const sketchTex = useTexture(sketchUrl)
  const paintedTex = useTexture(paintedUrl)
  const frameTex = useTexture('/textures/corridor/door-frame.webp')

  return (
    <group position={position} rotation={rotation}>
      {/* The Wooden Frame */}
      <mesh>
        <planeGeometry args={[2.5, 2.5 / 1.785]} />
        <meshBasicMaterial map={frameTex} transparent alphaTest={0.1} />
      </mesh>

      {/* The Artwork (Swaps on hover) */}
      <mesh 
        position={[0, 0, 0.01]}
        onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
      >
        <planeGeometry args={[2.0, 2.0 / 1.785]} />
        <meshBasicMaterial map={hovered ? paintedTex : sketchTex} transparent alphaTest={0.1} />
      </mesh>
    </group>
  )
}