"use client"

import * as THREE from 'three'
import { Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls, useGLTF, useTexture } from '@react-three/drei'
import type { GLTF, OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { ObjectMap } from '@react-three/fiber'
import { useLanguage } from './LanguageProvider'

const GLTF_URL = 'https://assets.vercel.com/image/upload/contentful/image/e5382hct74si/5huRVDzcoDwnbgrKUo1Lzs/53b6dd7d6b4ffcdbd338fa60265949e1/tag.glb'

type BadgeGLTF = GLTF & ObjectMap & {
  nodes: ObjectMap['nodes'] & {
    card: THREE.Mesh
    clip: THREE.Mesh
    clamp: THREE.Mesh
  }
  materials: ObjectMap['materials'] & {
    metal: THREE.MeshStandardMaterial
  }
}

export default function BadgeComponent({ compact = false }: { compact?: boolean }) {
  const { language, copy } = useLanguage()
  const textureUrl = language === 'en'
    ? '/Badge-Mateo-Texture-EN.jpg'
    : '/Badge-Mateo-Texture.jpg'
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const resetAnimationRef = useRef<number | null>(null)
  const hasMovedRef = useRef(false)

  const clearResetTimer = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current)
      resetTimerRef.current = null
    }
  }

  const startSmoothReset = () => {
    const controls = controlsRef.current
    if (!controls) return

    if (resetAnimationRef.current !== null) {
      cancelAnimationFrame(resetAnimationRef.current)
      resetAnimationRef.current = null
    }

    const camera = controls.object as THREE.PerspectiveCamera
    const startPosition = camera.position.clone()
    const startTarget = controls.target.clone()
    const endPosition = new THREE.Vector3(0, 0, compact ? 9 : 13)
    const endTarget = new THREE.Vector3(0, -0.35, 0)
    const startDirection = startPosition.clone().sub(startTarget).normalize()
    const endDirection = endPosition.clone().sub(endTarget).normalize()
    const startDistance = startPosition.distanceTo(startTarget)
    const endDistance = endPosition.distanceTo(endTarget)
    const duration = 900
    const startedAt = performance.now()

    hasMovedRef.current = false
    controls.enabled = false

    const animateReset = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const direction = startDirection.clone().lerp(endDirection, eased).normalize()
      const distance = THREE.MathUtils.lerp(startDistance, endDistance, eased)
      const target = startTarget.clone().lerp(endTarget, eased)

      camera.position.copy(target).addScaledVector(direction, distance)
      controls.target.copy(target)
      camera.lookAt(target)
      controls.update()

      if (progress < 1) {
        resetAnimationRef.current = requestAnimationFrame(animateReset)
      } else {
        camera.position.copy(endPosition)
        controls.target.copy(endTarget)
        controls.enabled = true
        controls.update()
        controls.saveState()
        resetAnimationRef.current = null
      }
    }

    resetAnimationRef.current = requestAnimationFrame(animateReset)
  }

  const scheduleReset = () => {
    clearResetTimer()
    resetTimerRef.current = setTimeout(() => {
      if (!hasMovedRef.current) return
      resetTimerRef.current = null
      startSmoothReset()
    }, 15_000)
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => controlsRef.current?.saveState())

    return () => {
      cancelAnimationFrame(frame)
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
      if (resetAnimationRef.current !== null) cancelAnimationFrame(resetAnimationRef.current)
    }
  }, [])

  return (
    <div
      className={`relative cursor-grab touch-none active:cursor-grabbing ${
        compact
          ? 'h-52 w-52 sm:h-60 sm:w-60'
          : 'h-[min(68vh,500px)] min-h-[340px] w-full sm:h-[min(74vh,560px)] sm:min-h-[400px]'
      }`}
    >
      <Canvas
        camera={{ position: [0, 0, compact ? 9 : 13], fov: compact ? 30 : 25 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'none' }}
      >
        <ambientLight intensity={Math.PI} />
        <Suspense fallback={null}>
          <BadgeModel textureUrl={textureUrl} />
          <Environment background={false} blur={0.75}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
            <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
          </Environment>
        </Suspense>
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableRotate
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          target={[0, -0.35, 0]}
          minPolarAngle={0.15}
          maxPolarAngle={Math.PI - 0.15}
          rotateSpeed={0.7}
          onStart={() => {
            clearResetTimer()
            hasMovedRef.current = true
          }}
          onChange={() => {
            if (hasMovedRef.current) scheduleReset()
          }}
          onEnd={scheduleReset}
          mouseButtons={{ LEFT: THREE.MOUSE.ROTATE }}
          touches={{ ONE: THREE.TOUCH.ROTATE }}
        />
      </Canvas>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 flex h-8 w-auto min-w-36 max-w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-black/70 px-4 text-[9px] font-medium uppercase tracking-[0.14em] text-white sm:min-w-40 sm:text-[10px] ${
          compact ? 'hidden' : 'bottom-[12%] sm:bottom-[23.2%]'
        }`}
      >
        <svg className="h-3.5 w-3.5 animate-[spin_6s_linear_infinite] sm:h-4 sm:w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 7v5h-5M4 17v-5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5.5 9a7 7 0 0 1 12-2L20 9M4 15l2.5 2a7 7 0 0 0 12-2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>{copy.hero.dragToRotate}</span>
      </div>
    </div>
  )
}

function BadgeModel({ textureUrl }: { textureUrl: string }) {
  const { nodes, materials } = useGLTF(GLTF_URL) as BadgeGLTF
  const badgeTexture = useTexture(textureUrl, (texture) => {
    texture.flipY = false
    texture.needsUpdate = true
  })

  return (
    <group scale={2.75} position={[0, -1.05, -0.05]}>
      <mesh geometry={nodes.card.geometry}>
        <meshPhysicalMaterial
          map={badgeTexture}
          map-anisotropy={16}
          clearcoat={1}
          clearcoatRoughness={0.15}
          roughness={0.3}
          metalness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
      <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
    </group>
  )
}
