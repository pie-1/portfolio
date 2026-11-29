import { useRef, useState } from 'react'
import { useTexture, Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function HangingCard({ position, project }) {
  const groupRef = useRef()
  const [texture] = useTexture([project.image])
  const [hovered, setHovered] = useState(false)

  // Add a gentle sway
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime + position.x) * 0.05
    }
  })

  return (
    <group position={position}>
      {/* Hanger String */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 1]} />
        <meshBasicMaterial color="#333" />
      </mesh>

      {/* Card Group (Swaying) */}
      <group ref={groupRef} position={[0, -1.5, 0]}>
        {/* Paper Frame */}
        <mesh castShadow>
          <planeGeometry args={[2, 2.5]} />
          <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
        </mesh>
        
        {/* Project Image */}
        <mesh position={[0, 0.3, 0.01]}>
          <planeGeometry args={[1.6, 1.2]} />
          <meshBasicMaterial map={texture} />
        </mesh>

        {/* Project Details (HTML) */}
        <Html position={[0, -0.6, 0.02]} center transform occlude distanceFactor={6}>
          <div 
            onPointerEnter={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
            onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
            style={{ 
              textAlign: 'center', 
              fontFamily: 'monospace', 
              width: '200px',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.2s'
            }}
          >
            <h3 style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '8px', color: '#111' }}>
              {project.title}
            </h3>
            <p style={{ fontSize: '12px', color: '#555', marginBottom: '12px' }}>
              {project.description}
            </p>
            
            {/* Action Links */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <a href={project.github} target="_blank" rel="noreferrer" style={{ 
                padding: '6px 12px', background: '#333', color: 'white', 
                textDecoration: 'none', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold'
              }}>
                GitHub
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" style={{ 
                  padding: '6px 12px', background: '#4CAF50', color: 'white', 
                  textDecoration: 'none', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold'
                }}>
                  Live Site
                </a>
              )}
            </div>
          </div>
        </Html>
      </group>
    </group>
  )
}