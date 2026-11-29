import { useMemo } from 'react'
import * as THREE from 'three'
import { useTexture } from '@react-three/drei'
import { projects } from '../../data/projects'
import HangingCard from '../systems/HangingCard' // The clean version we wrote

export default function GalleryScene() {
  const housesTexture = useTexture('/textures/gallery/domki.webp')
  const cityTexture = useTexture('/textures/gallery/miastotlo.webp')

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-10, 3.5, -5),
      new THREE.Vector3(0, 2.5, -4),
      new THREE.Vector3(10, 3.5, -5),
    ])
  }, [])

  return (
    <group>
      {/* Background Sky */}
      <color attach="background" args={['#f5f5f5']} />

      {/* City & Houses Background Layers (Like ITom's) */}
      <mesh position={[0, -1, -15]}>
        <planeGeometry args={[40, 15]} />
        <meshBasicMaterial map={housesTexture} transparent alphaTest={0.1} />
      </mesh>
      <mesh position={[0, 2, -20]}>
        <planeGeometry args={[50, 20]} />
        <meshBasicMaterial map={cityTexture} transparent alphaTest={0.1} />
      </mesh>

      {/* The Hanging Cards */}
      {projects.map((project, index) => {
        const t = 0.1 + (index * 0.8) / (projects.length - 1)
        const pos = curve.getPoint(t)
        return <HangingCard key={project.id} position={[pos.x, pos.y, pos.z]} project={project} />
      })}
    </group>
  )
}