
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        // Scene Setup
        const scene = new THREE.Scene();
        // Fog for depth
        scene.fog = new THREE.FogExp2(0x050505, 0.002);

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        mountRef.current.appendChild(renderer.domElement);

        // Particles
        const geometry = new THREE.BufferGeometry();
        const particlesCount = 2000;
        const posArray = new Float32Array(particlesCount * 3);

        for(let i = 0; i < particlesCount * 3; i++) {
            // Spread particles in a wide area
            posArray[i] = (Math.random() - 0.5) * 80;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        // Creative Material
        const material = new THREE.PointsMaterial({
            size: 0.15,
            color: 0x8b5cf6, // Brand Accent (Violet)
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
        });

        // Add a secondary particle system for contrast
        const geometry2 = new THREE.BufferGeometry();
        const particlesCount2 = 500;
        const posArray2 = new Float32Array(particlesCount2 * 3);
        for(let i = 0; i < particlesCount2 * 3; i++) {
            posArray2[i] = (Math.random() - 0.5) * 60;
        }
        geometry2.setAttribute('position', new THREE.BufferAttribute(posArray2, 3));
        const material2 = new THREE.PointsMaterial({
            size: 0.2,
            color: 0x06b6d4, // Brand Secondary (Cyan)
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
        });

        const particlesMesh = new THREE.Points(geometry, material);
        const particlesMesh2 = new THREE.Points(geometry2, material2);
        
        scene.add(particlesMesh);
        scene.add(particlesMesh2);

        // Mouse Interaction
        let mouseX = 0;
        let mouseY = 0;

        const animateParticles = (event: MouseEvent) => {
            mouseX = event.clientX;
            mouseY = event.clientY;
        };

        document.addEventListener('mousemove', animateParticles);

        // Animation Loop
        const clock = new THREE.Clock();

        const animate = () => {
            const elapsedTime = clock.getElapsedTime();

            // Rotate entire system slowly
            particlesMesh.rotation.y = elapsedTime * 0.05;
            particlesMesh.rotation.x = elapsedTime * 0.02;
            
            particlesMesh2.rotation.y = elapsedTime * 0.03 + 1;
            particlesMesh2.rotation.x = -elapsedTime * 0.02;

            // Interactive movement based on mouse
            // Smooth lerping could be added here, but direct mapping is fine for simple effect
            particlesMesh.rotation.y += mouseX * 0.00005;
            particlesMesh.rotation.x += mouseY * 0.00005;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };

        animate();

        // Resize Handler
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            document.removeEventListener('mousemove', animateParticles);
            window.removeEventListener('resize', handleResize);
            if (mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
            geometry.dispose();
            material.dispose();
            geometry2.dispose();
            material2.dispose();
        };
    }, []);

    return (
        <div 
            ref={mountRef} 
            className="fixed top-0 left-0 w-full h-full -z-10 bg-[#050505]"
            style={{ pointerEvents: 'none' }}
        />
    );
};

export default ThreeBackground;
