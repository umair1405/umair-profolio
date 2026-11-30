"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 28;

    // 2. High performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. 3D Always-Moving Starfield & Cosmic Particle Grid
    const particleCount = 750;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x38bdf8); // Sky 400
    const color2 = new THREE.Color(0x818cf8); // Indigo 400
    const color3 = new THREE.Color(0x06b6d4); // Cyan 400

    for (let i = 0; i < particleCount; i++) {
      // Spread across deep 3D volume
      positions[i * 3] = (Math.random() - 0.5) * 70;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 70;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      // Gentle continuous drifting velocity
      velocities[i * 3] = (Math.random() - 0.5) * 0.018;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.018;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.022;

      // Color palette
      const mixed = i % 3 === 0 ? color1 : i % 3 === 1 ? color2 : color3;
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 4. Subtle Ambient 3D Geometric Ring Waves in Deep Background
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const ringCount = 3;
    const rings: THREE.Mesh[] = [];

    for (let i = 0; i < ringCount; i++) {
      const ringGeo = new THREE.TorusGeometry(8 + i * 4.5, 0.03, 16, 120);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0x38bdf8 : i === 1 ? 0x818cf8 : 0x06b6d4,
        transparent: true,
        opacity: 0.1 - i * 0.02,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / (2.2 + i * 0.4);
      ring.rotation.y = Math.PI / (3 + i * 0.5);
      ringGroup.add(ring);
      rings.push(ring);
    }

    // 5. Mouse Parallax Interactivity
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0006;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0006;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize, { passive: true });

    // 6. Continuous 60 FPS Render Loop (Always Moving)
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Continuous movement of particles
      const posArr = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        // Continuous drifting
        posArr[i * 3] += velocities[i * 3];
        posArr[i * 3 + 1] += velocities[i * 3 + 1];
        posArr[i * 3 + 2] += velocities[i * 3 + 2];

        // Soft boundaries loop
        if (posArr[i * 3] > 35) posArr[i * 3] = -35;
        if (posArr[i * 3] < -35) posArr[i * 3] = 35;
        if (posArr[i * 3 + 1] > 35) posArr[i * 3 + 1] = -35;
        if (posArr[i * 3 + 1] < -35) posArr[i * 3 + 1] = 35;
        if (posArr[i * 3 + 2] > 25) posArr[i * 3 + 2] = -25;
        if (posArr[i * 3 + 2] < -25) posArr[i * 3 + 2] = 25;
      }
      geometry.attributes.position.needsUpdate = true;

      // Continuous slow rotation of the 3D particle universe
      particles.rotation.y = time * 0.025;
      particles.rotation.x = time * 0.012;

      // Continuous rotation of ambient rings
      rings.forEach((ring, index) => {
        ring.rotation.z = time * (0.04 + index * 0.015);
        ring.rotation.y = time * (0.02 + index * 0.01);
      });

      // Smooth camera parallax damping
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      camera.position.x = targetX * 8;
      camera.position.y = -targetY * 8;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      rings.forEach((ring) => {
        ring.geometry.dispose();
        if (Array.isArray(ring.material)) {
          ring.material.forEach((m) => m.dispose());
        } else {
          ring.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-75 dark:opacity-90 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
}
