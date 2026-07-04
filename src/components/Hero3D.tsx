import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, ContactShadows } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function FoodPlate() {
  const groupRef = useRef<THREE.Group>(null)
  const plateRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003
    }
    if (plateRef.current) {
      const t = state.clock.elapsedTime
      plateRef.current.position.y = Math.sin(t * 0.5) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      {/* Plate */}
      <mesh ref={plateRef} position={[0, 0, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.2, 2.4, 0.15, 64]} />
        <meshStandardMaterial
          color="#1A120D"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Plate rim */}
      <mesh position={[0, 0.08, 0]}>
        <torusGeometry args={[2.3, 0.05, 16, 64]} />
        <meshStandardMaterial
          color="#C89B3C"
          metalness={1}
          roughness={0.1}
          emissive="#C89B3C"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Food items on plate - stylized */}
      {/* Central dome */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.6}
          metalness={0.3}
        />
      </mesh>

      {/* Garnish spheres */}
      {useMemo(() => {
        const items = []
        const colors = ['#C89B3C', '#DAA520', '#B8860B', '#CD7F32']
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2
          const radius = 1.2
          items.push(
            <mesh
              key={i}
              position={[Math.cos(angle) * radius, 0.25, Math.sin(angle) * radius]}
              castShadow
            >
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color={colors[i % colors.length]}
                roughness={0.4}
                metalness={0.5}
                emissive={colors[i % colors.length]}
                emissiveIntensity={0.1}
              />
            </mesh>
          )
        }
        return items
      }, [])}

      {/* Steam particles */}
      {useMemo(() => {
        const steam = []
        for (let i = 0; i < 5; i++) {
          steam.push(
            <mesh
              key={`steam-${i}`}
              position={[
                (Math.random() - 0.5) * 0.8,
                1 + Math.random() * 0.5,
                (Math.random() - 0.5) * 0.8,
              ]}
            >
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial
                color="#F5F5F5"
                transparent
                opacity={0.15}
              />
            </mesh>
          )
        }
        return steam
      }, [])}
    </group>
  )
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 200
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return positions
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += 0.005
        if (positions[i + 1] > 3) positions[i + 1] = -3
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={200}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#C89B3C"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 2, 6], fov: 45 }}
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#C89B3C" castShadow />
      <pointLight position={[-5, 3, -5]} intensity={1} color="#ff6b35" />
      <spotLight position={[0, 8, 0]} intensity={0.5} angle={0.5} penumbra={1} color="#C89B3C" />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <FoodPlate />
      </Float>

      <FloatingParticles />

      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.3}
        scale={10}
        blur={2.5}
        far={4}
        color="#C89B3C"
      />

      <Environment preset="sunset" />
    </Canvas>
  )
}
