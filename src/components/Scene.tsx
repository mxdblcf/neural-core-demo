import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { useRef } from 'react'
import { SpotLight } from 'three'
import NeuralObject from './NeuralObject'

function MovingLight() {
    const lightRef = useRef<SpotLight>(null!)

    useFrame((state) => {
        if (!lightRef.current) return
        const { x, y } = state.pointer
        // Light follows mouse position to create dynamic shadows/highlights
        lightRef.current.position.x = x * 8
        lightRef.current.position.y = y * 8
    })

    return (
        <spotLight
            ref={lightRef}
            position={[0, 0, 10]}
            angle={0.6}
            penumbra={0.5}
            intensity={150}
            color="#d8b4fe" // Light Purple
            distance={30}
            castShadow
        />
    )
}

export default function Scene() {
    return (
        <div className="w-full h-full absolute inset-0 z-0">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={45} />

                {/* Base Lighting */}
                <ambientLight intensity={0.2} />
                <pointLight position={[-5, -5, -5]} intensity={30} color="#22d3ee" /> {/* Cyan backlight */}
                <pointLight position={[5, 5, -5]} intensity={30} color="#c084fc" />   {/* Purple backlight */}

                {/* Interactive Light */}
                <MovingLight />

                {/* The Core 3D Object */}
                <NeuralObject />
            </Canvas>
        </div>
    )
}
