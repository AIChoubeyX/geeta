import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const SudarshanChakra3D = React.forwardRef(({ stateProxy }, ref) => {
    const chakraGroupRef = useRef();

    // Expose the refs to parent via forwardRef for GSAP to animate
    React.useImperativeHandle(ref, () => ({
        group: chakraGroupRef.current,
    }));

    // Create a bump map procedurally for "Sanskrit engravings" look
    const bumpTexture = useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, 1024, 128);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ॐ नमो भगवते वासुदेवाय ॐ     योगस्थः कुरु कर्माणि', 512, 64);

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(3, 1);
        return tex;
    }, []);

    useFrame((state, delta) => {
        if (chakraGroupRef.current && stateProxy?.current) {
            // Base slow rotation + any extra speed from stateProxy
            chakraGroupRef.current.rotation.z -= delta * stateProxy.current.speed;

            // Gentle floating/wobble effect
            chakraGroupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
            // chakraGroupRef.current.rotation.x is controlled by GSAP, or we can set a base tilt
        }
    });

    return (
        <group ref={chakraGroupRef} rotation={[Math.PI / 2 - 0.2, 0, 0]}>
            {/* Center of the Chakra */}
            <mesh>
                <cylinderGeometry args={[0.3, 0.3, 0.15, 32]} />
                <meshStandardMaterial
                    color="#FFC850"
                    metalness={0.9}
                    roughness={0.1}
                    emissive="#FFD700"
                    emissiveIntensity={0.5}
                />
            </mesh>

            {/* Spoke lines (108 is a sacred number, let's use 12 main spokes for performance/visuals) */}
            {[...Array(12)].map((_, i) => (
                <mesh key={`spoke-${i}`} rotation={[0, 0, (Math.PI * 2 / 12) * i]}>
                    <boxGeometry args={[4.2, 0.08, 0.08]} />
                    <meshStandardMaterial
                        color="#FFD700"
                        metalness={0.9}
                        roughness={0.1}
                        emissive="#FFC850"
                        emissiveIntensity={0.3}
                    />
                </mesh>
            ))}

            {/* Main Ring Container with Sanskrit Engravings */}
            <mesh>
                <torusGeometry args={[2.5, 0.4, 32, 100]} />
                <meshStandardMaterial
                    color="#FFD700"
                    metalness={0.9}
                    roughness={0.2}
                    bumpMap={bumpTexture}
                    bumpScale={0.08}
                    emissive="#FFD700"
                    emissiveIntensity={0.2}
                />
            </mesh>

            {/* Inner Ring */}
            <mesh>
                <torusGeometry args={[2.0, 0.05, 16, 50]} />
                <meshStandardMaterial color="#FFC850" emissive="#FFD700" emissiveIntensity={0.8} />
            </mesh>

            {/* Outer Saw Blades (symbolic 108 points) */}
            {[...Array(108)].map((_, i) => {
                const angle = (Math.PI * 2 / 108) * i;
                const radius = 2.95;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                return (
                    <mesh key={`blade-${i}`} position={[x, y, 0]} rotation={[0, 0, angle - Math.PI / 2]}>
                        {/* Pyramid-like sharp edges */}
                        <coneGeometry args={[0.08, 0.25, 4]} />
                        <meshStandardMaterial color="#FFD700" metalness={1} roughness={0.1} />
                    </mesh>
                );
            })}

            {/* Center Light */}
            <pointLight
                color="#FFD700"
                intensity={10}
                distance={15}
                decay={2}
            />

            <Sparkles
                count={300}
                scale={8}
                size={4}
                speed={0.4}
                opacity={0.8}
                color="#FFD700"
            />
        </group>
    );
});

export default SudarshanChakra3D;
