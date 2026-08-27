import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function OrbAssistant3D({ isThinking = false }: { isThinking?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 3.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // Inner core
    const coreGeo = new THREE.SphereGeometry(0.75, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.8
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    orbGroup.add(coreMesh);

    // Outer aura
    const auraGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    orbGroup.add(auraMesh);

    // Orbiting particle ring
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const r = 1.25 + (Math.random() - 0.5) * 0.2;
      particlePos[i * 3] = Math.cos(angle) * r;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 0.3;
      particlePos[i * 3 + 2] = Math.sin(angle) * r;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.05,
      transparent: true,
      opacity: 0.9
    });
    const particleMesh = new THREE.Points(particleGeo, particleMat);
    orbGroup.add(particleMesh);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const speed = isThinking ? 2.5 : 1.0;

      orbGroup.rotation.y = elapsed * 0.8 * speed;
      orbGroup.rotation.x = Math.sin(elapsed * 0.5 * speed) * 0.4;

      const scale = 1 + Math.sin(elapsed * 3 * speed) * (isThinking ? 0.12 : 0.05);
      coreMesh.scale.set(scale, scale, scale);

      particleMesh.rotation.y = -elapsed * 1.2 * speed;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isThinking]);

  return (
    <div 
      ref={containerRef} 
      className="w-16 h-16 relative flex items-center justify-center pointer-events-none"
    />
  );
}
