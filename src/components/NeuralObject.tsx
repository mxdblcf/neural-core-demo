import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh, MathUtils } from 'three'

export default function NeuralObject() {
    const meshRef = useRef<Mesh>(null!)

    useFrame((state) => {
        if (!meshRef.current) return

        const { x, y } = state.pointer
        const time = state.clock.getElapsedTime()

        // Interactive Rotation Targets (Mouse influence)
        // Intensity of rotation
        const rotateIntensity = 0.5
        const targetX = -y * rotateIntensity
        const targetY = x * rotateIntensity

        // Continuous Idle Rotation
        // specific idle speed
        const idleSpeed = 0.2

        // Smoothly interpolate current rotation to target (Mouse + Idle)
        // Note: We interpolate to (mouse influence + time * idle)
        // This allows the user to "push" the object while it keeps spinning

        meshRef.current.rotation.x = MathUtils.lerp(
            meshRef.current.rotation.x,
            targetX + Math.sin(time * 0.5) * 0.1, // Subtle breathing on X
            0.1
        )

        meshRef.current.rotation.y = MathUtils.lerp(
            meshRef.current.rotation.y,
            targetY + time * idleSpeed,
            0.1
        )

        // Parallax Position Effect (Object follows mouse slightly)
        const moveIntensity = 0.2
        meshRef.current.position.x = MathUtils.lerp(meshRef.current.position.x, x * moveIntensity, 0.1)
        meshRef.current.position.y = MathUtils.lerp(meshRef.current.position.y, y * moveIntensity, 0.1)
    })

    return (
        <mesh ref={meshRef} scale={1.5} castShadow receiveShadow>
            {/* TorusKnotGeometry: radius, tube, tubularSegments, radialSegments, p, q */}
            <torusKnotGeometry args={[1, 0.3, 128, 16]} />
            <meshStandardMaterial
                color="#00f3ff" // Cyber Blue
                emissive="#002b36"
                emissiveIntensity={0.8}
                metalness={0.9}
                roughness={0.1}
                wireframe={true}
            />
        </mesh>
    )
}
