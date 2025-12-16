import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import * as math from 'mathjs';
import { useEquationStore } from '../state/useEquationStore';

interface SurfaceMeshProps {
    expression: string;
    color: string;
    range: number;
}

const SurfaceMesh: React.FC<SurfaceMeshProps> = ({ expression, color, range }) => {
    const { geometry, isValid } = useMemo(() => {
        const resolution = 50; // Grid size
        const step = (range * 2) / resolution;

        // Create a plain BufferGeometry
        const geom = new THREE.BufferGeometry();
        const vertices: number[] = [];
        const indices: number[] = [];

        // Grid of points
        // We map (i, j) to (x, z)
        // x goes from -range to +range
        // z goes from -range to +range
        // y = f(x, z)

        try {
            const compiled = math.compile(expression);

            for (let i = 0; i <= resolution; i++) {
                for (let j = 0; j <= resolution; j++) {
                    const x = -range + (i * step);
                    const z = -range + (j * step);

                    // Map z to 'y' variable for expected math notation implicitly
                    // Or explicit f(x, y). Let's assume user types f(x, y). 
                    // So we pass { x, y: z } where z is the "depth" coordinate in 3D world but "y" in equation variable
                    let yVal = 0;
                    try {
                        yVal = compiled.evaluate({ x, y: z });
                    } catch {
                        yVal = NaN;
                    }

                    if (!isFinite(yVal) || isNaN(yVal)) {
                        yVal = 0; // Flatten errors or handle generic gap (simpler to flatten for mesh)
                    }

                    // In Three.js, Y is UP. So point is (x, yVal, z)
                    vertices.push(x, yVal, z);
                }
            }

            // Generate Indices (Quads -> 2 Triangles)
            for (let i = 0; i < resolution; i++) {
                for (let j = 0; j < resolution; j++) {
                    const a = i * (resolution + 1) + j;
                    const b = i * (resolution + 1) + j + 1;
                    const c = (i + 1) * (resolution + 1) + j;
                    const d = (i + 1) * (resolution + 1) + j + 1;

                    // Triangle 1: a, c, b
                    indices.push(a, c, b);
                    // Triangle 2: b, c, d
                    indices.push(b, c, d);
                }
            }

            geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
            geom.setIndex(indices);
            geom.computeVertexNormals();

            return { geometry: geom, isValid: true };
        } catch (e) {
            return { geometry: new THREE.BufferGeometry(), isValid: false };
        }
    }, [expression, range]);

    if (!isValid) return null;

    return (
        <mesh geometry={geometry}>
            {/* DoubleSide to see from bottom too */}
            <meshStandardMaterial color={color} side={THREE.DoubleSide} wireframe={false} flatShading />
        </mesh>
    );
};

export const ThreeDimensionalPlot = () => {
    const equations = useEquationStore(state => state.equations);
    // Filter for first visible equation or handle multiple (multiple meshes might be chaotic but supported)
    // For 3D, usually we render one surface clearly, or multiple if they don't intersect too much.
    // We'll render ALL visible equations.

    return (
        <div className="h-[500px] w-full bg-gray-900 rounded-lg shadow-md overflow-hidden relative">
            <Canvas camera={{ position: [8, 8, 8], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 15, 10]} intensity={1} />
                <directionalLight position={[-5, 5, -5]} intensity={0.5} />

                {equations.map(eq => (
                    eq.isVisible && (
                        <SurfaceMesh
                            key={eq.id}
                            expression={eq.expression}
                            color={eq.color}
                            range={10}
                        />
                    )
                ))}

                <OrbitControls />
                <gridHelper args={[20, 20, 0x444444, 0x222222]} />
                <axesHelper args={[5]} />
                <Text position={[5.2, 0, 0]} fontSize={0.5} color="red">X</Text>
                <Text position={[0, 5.2, 0]} fontSize={0.5} color="green">Y</Text>
                <Text position={[0, 0, 5.2]} fontSize={0.5} color="blue">Z</Text>
            </Canvas>
            <div className="absolute top-4 left-4 text-white/70 text-sm pointer-events-none">
                Left Click: Rotate | Right Click: Pan | Scroll: Zoom
            </div>
        </div>
    );
};
