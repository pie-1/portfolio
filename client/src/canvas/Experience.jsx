import { Canvas } from '@react-three/fiber'
import { Suspense, useMemo } from 'react'
import CorridorWalls from './scenes/CorridorWalls'
import DoorSection from './systems/DoorSection'
import Painting from './systems/Painting'
import GalleryScene from './scenes/GalleryScene'
import useScrollCamera from './hooks/useScrollCamera'
import { useStore } from '../store/useStore'

function Scene() {
  useScrollCamera()
  const currentRoom = useStore((state) => state.currentRoom)

  // Define doors exactly like ITom
  const doors = useMemo(() => [
    { id: 'gallery', side: 'left', z: -18, label: 'THE GALLERY', roomId: 'gallery' },
    { id: 'studio', side: 'right', z: -32, label: 'THE STUDIO', roomId: 'studio' },
    { id: 'about', side: 'left', z: -48, label: 'THE ABOUT', roomId: 'about' },
    { id: 'contact', side: 'right', z: -62, label: "LET'S CONNECT", roomId: 'contact' },
  ], [])

  if (currentRoom !== 'corridor') {
    // We will build the rooms later, for now just return null to see the corridor
    return null; 
  }

  return (
    <group>
      {/* 1. Build the walls around the doors */}
      <CorridorWalls zStart={10} length={80} doorPositions={doors} />
      
      {/* 2. Place the doors */}
      {doors.map(door => (
        <DoorSection 
          key={door.id}
          zPosition={door.z} 
          side={door.side} 
          label={door.label} 
          roomId={door.roomId}
          sketchUrl={`/textures/corridor/doors/${door.id}-sketch.webp`}
          paintedUrl={`/textures/corridor/doors/${door.id}-painted.webp`}
        />
      ))}

      {/* 3. Add the paintings (between the doors) */}
      <Painting 
        position={[3.4, 0.3, -10]} 
        rotation={[0, -Math.PI / 2, 0]} 
        sketchUrl="/textures/corridor/rysuneknaobraz1.webp"
        paintedUrl="/textures/corridor/rysuneknaobraz1.webp" // Replace with painted if you have it
      />
      <Painting 
        position={[-3.4, 0.2, -25]} 
        rotation={[0, Math.PI / 2, 0]} 
        sketchUrl="/textures/corridor/rysuneknaobrazek3.webp"
        paintedUrl="/textures/corridor/rysuneknaobrazek3.webp"
      />
    </group>
  )
}

export default function Experience() {
  return (
    <Canvas camera={{ position: [0, 0.2, 8], fov: 60 }}>
      <color attach="background" args={['#f5f5f5']} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}