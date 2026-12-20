import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CapsuleCollider } from '@react-three/rapier'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useScrollDirection } from './useScrollDirection'

const SPEED = 6        // units per second while scrolling
const MODEL_URL = '/models/character.glb'  // <- your Mixamo export

export default function Player() {
  const rigidBody = useRef()
  const scrollDir = useScrollDirection()

  const group = useRef()
  const { scene, animations } = useGLTF(MODEL_URL)
  const { actions } = useAnimations(animations, group)

  // Start in idle
  useEffect(() => {
    actions.idle?.play()
    return () => {
      Object.values(actions).forEach((a) => a?.stop())
    }
  }, [actions])

  useFrame((_, delta) => {
    if (!rigidBody.current) return

    const dir = scrollDir.current
    const moving = dir !== 0

    // ---- 1. Move the physics body (position only, NEVER rotation) ----
    if (moving) {
      const pos = rigidBody.current.translation()
      rigidBody.current.setTranslation(
        { x: pos.x, y: pos.y, z: pos.z - dir * SPEED * delta },
        true // wake the body
      )
    }

    // ---- 2. Switch animation (run vs idle) ----
    if (moving && actions.run && actions.idle) {
      if (!actions.run.isRunning()) {
        actions.idle.fadeOut(0.15)
        actions.run.reset().fadeIn(0.15).play()
      }
    } else if (actions.idle && actions.run) {
      if (!actions.idle.isRunning()) {
        actions.run.fadeOut(0.15)
        actions.idle.reset().fadeIn(0.15).play()
      }
    }
  })

  return (
    <RigidBody
      ref={rigidBody}
      position={[0, 1, 0]}
      enabledRotations={[false, false, false]} // 🔑 prevents the spin bug
      lockRotations
      colliders={false}
      mass={1}
      type="kinematicPosition"
    >
      <CapsuleCollider args={[0.5, 0.4]} />
      <group ref={group}>
        <primitive object={scene} />
      </group>
    </RigidBody>
  )
}