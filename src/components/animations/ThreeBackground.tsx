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

    const isLightMode = document.documentElement.classList.contains("light");

    // 1. Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 24;

    // 2. High performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Dynamic Wave Particle Mesh (Undulating 3D wave plane)
    const cols = 36;
    const rows = 36;
    const count = cols * rows;
    const spacing = 1.6;

    const waveGeo = new THREE.BufferGeometry();
    const wavePositions = new Float32Array(count * 3);
    const waveColors = new Float32Array(count * 3);

    // Theme-aware colors: rich electric indigo/cyan for light mode, luminous sky/violet for dark mode
    const c1 = isLightMode ? new THREE.Color(0x0284c7) : new THREE.Color(0x38bdf8); // Cyan
    const c2 = isLightMode ? new THREE.Color(0x4f46e5) : new THREE.Color(0x818cf8); // Indigo
    const c3 = isLightMode ? new THREE.Color(0x7c3aed) : new THREE.Color(0xc084fc); // Purple

    let pIdx = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = (i - cols / 2) * spacing;
        const z = (j - rows / 2) * spacing;
        const y = -8; // Positioned below content as an undulating 3D floor

        wavePositions[pIdx * 3] = x;
        wavePositions[pIdx * 3 + 1] = y;
        wavePositions[pIdx * 3 + 2] = z;

        const mixed = (i + j) % 3 === 0 ? c1 : (i + j) % 3 === 1 ? c2 : c3;
        waveColors[pIdx * 3] = mixed.r;
        waveColors[pIdx * 3 + 1] = mixed.g;
        waveColors[pIdx * 3 + 2] = mixed.b;

        pIdx++;
      }
    }

    waveGeo.setAttribute("position", new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute("color", new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: isLightMode ? 0.22 : 0.25,
      vertexColors: true,
      transparent: true,
      opacity: isLightMode ? 0.75 : 0.85,
      blending: THREE.NormalBlending,
    });

    const waveMesh = new THREE.Points(waveGeo, waveMat);
    waveMesh.rotation.x = -Math.PI / 4.2;
    scene.add(waveMesh);

    // 4. Floating 3D Starfield Nodes (Z-depth particles continuously drifting)
    const starCount = 300;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starVelocities = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 60;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      starVelocities[i * 3] = (Math.random() - 0.5) * 0.025;
      starVelocities[i * 3 + 1] = (Math.random() - 0.5) * 0.025;
      starVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.03;

      const sc = i % 2 === 0 ? c1 : c2;
      starColors[i * 3] = sc.r;
      starColors[i * 3 + 1] = sc.g;
      starColors[i * 3 + 2] = sc.b;
    }

    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: isLightMode ? 0.24 : 0.28,
      vertexColors: true,
      transparent: true,
      opacity: isLightMode ? 0.65 : 0.8,
      blending: THREE.NormalBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 5. Dynamic Constellation Line Connections
    const lineMat = new THREE.LineBasicMaterial({
      color: isLightMode ? 0x0284c7 : 0x38bdf8,
      transparent: true,
      opacity: isLightMode ? 0.22 : 0.18,
    });

    const maxLineSegments = 120;
    const linePositions = new Float32Array(maxLineSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));

    const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineMesh);

    // 6. Mouse Parallax & Dynamic Flow
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0008;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0008;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize, { passive: true });

    // 7. Continuous 60 FPS Render Loop (Always visibly moving)
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Undulate 3D Wave Floor
      const wavePosArr = waveGeo.attributes.position.array as Float32Array;
      let idx = 0;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = wavePosArr[idx * 3];
          const z = wavePosArr[idx * 3 + 2];
          // Dynamic 3D Harmonic Sine & Cosine Wave
          wavePosArr[idx * 3 + 1] =
            -6 +
            Math.sin(x * 0.28 + time * 1.6) * 1.4 +
            Math.cos(z * 0.28 + time * 1.4) * 1.4;
          idx++;
        }
      }
      waveGeo.attributes.position.needsUpdate = true;

      // Drift Starfield Nodes
      const starPosArr = starGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < starCount; i++) {
        starPosArr[i * 3] += starVelocities[i * 3];
        starPosArr[i * 3 + 1] += starVelocities[i * 3 + 1];
        starPosArr[i * 3 + 2] += starVelocities[i * 3 + 2];

        if (starPosArr[i * 3] > 30) starPosArr[i * 3] = -30;
        if (starPosArr[i * 3] < -30) starPosArr[i * 3] = 30;
        if (starPosArr[i * 3 + 1] > 25) starPosArr[i * 3 + 1] = -25;
        if (starPosArr[i * 3 + 1] < -25) starPosArr[i * 3 + 1] = 25;
        if (starPosArr[i * 3 + 2] > 20) starPosArr[i * 3 + 2] = -20;
        if (starPosArr[i * 3 + 2] < -20) starPosArr[i * 3 + 2] = 20;
      }
      starGeo.attributes.position.needsUpdate = true;

      // Connect closest stars with lines in real-time
      const linePosArr = lineGeo.attributes.position.array as Float32Array;
      let lineIdx = 0;
      for (let i = 0; i < Math.min(starCount, 70); i++) {
        for (let j = i + 1; j < Math.min(starCount, 70); j++) {
          if (lineIdx >= maxLineSegments) break;
          const dx = starPosArr[i * 3] - starPosArr[j * 3];
          const dy = starPosArr[i * 3 + 1] - starPosArr[j * 3 + 1];
          const dz = starPosArr[i * 3 + 2] - starPosArr[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 7.5) {
            linePosArr[lineIdx * 6] = starPosArr[i * 3];
            linePosArr[lineIdx * 6 + 1] = starPosArr[i * 3 + 1];
            linePosArr[lineIdx * 6 + 2] = starPosArr[i * 3 + 2];

            linePosArr[lineIdx * 6 + 3] = starPosArr[j * 3];
            linePosArr[lineIdx * 6 + 4] = starPosArr[j * 3 + 1];
            linePosArr[lineIdx * 6 + 5] = starPosArr[j * 3 + 2];
            lineIdx++;
          }
        }
      }
      lineGeo.attributes.position.needsUpdate = true;

      // Gentle camera parallax
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX * 10;
      camera.position.y = -targetY * 10;
      camera.lookAt(0, -2, 0);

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
      waveGeo.dispose();
      waveMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-700"
      aria-hidden="true"
    />
  );
}
