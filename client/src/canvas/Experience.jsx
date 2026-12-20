import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import CorridorWalls from './scenes/CorridorWalls'
import DoorSection from './systems/DoorSection'
import Painting from './systems/Painting'
import GalleryScene from './scenes/GalleryScene'
import useScrollCamera from './hooks/useScrollCamera'
import { useStore } from '../store/useStore'

function Scene() {
  useScrollCamera()
  const currentRoom = useStore((state) => state.currentRoom)

  if (currentRoom !== 'corridor') {
    return <GalleryScene /> 
  }

  return (
    <group>
      {/* Walls & Floor */}
      <CorridorWalls zStart={10} length={80} />
      
      {/* Gallery Door (Left) */}
      <DoorSection 
        position={[0, 0, -18]} 
        side="left" 
        label="THE GALLERY" 
        roomId="gallery" 
        sketchName="door-gallery"
        paintedName="door-gallery_painted" 
      />
      
      {/* About Door (Right) */}
      <DoorSection 
        position={[0, 0, -32]} 
        side="right" 
        label="THE ABOUT" 
        roomId="about" 
        sketchName="door-about"
        paintedName="door-about_painted" 
      />

      {/* Paintings */}
      <Painting 
        position={[3.4, 0.3, -10]} 
        rotation={[0, -Math.PI / 2, 0]} 
        sketchName="drawing-1"
        paintedName="drawing-1" 
      />
      <Painting 
        position={[-3.4, 0.2, -25]} 
        rotation={[0, Math.PI / 2, 0]} 
        sketchName="drawing-3"
        paintedName="drawing-3" 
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