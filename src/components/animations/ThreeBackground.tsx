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

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 9, 23);
    camera.lookAt(0, -1.5, 0);

    // 2. High-performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 3. Realistic Scene Lighting
    let isLightMode = document.documentElement.classList.contains("light");

    const ambientLight = new THREE.AmbientLight(
      isLightMode ? 0xffffff : 0x0f172a,
      isLightMode ? 1.8 : 1.4
    );
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(
      isLightMode ? 0x0284c7 : 0x38bdf8,
      isLightMode ? 3.0 : 3.5
    );
    keyLight.position.set(12, 22, 16);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(
      isLightMode ? 0x6366f1 : 0xa855f7,
      isLightMode ? 2.0 : 2.5
    );
    fillLight.position.set(-16, -10, -10);
    scene.add(fillLight);

    const mouseLight = new THREE.PointLight(
      isLightMode ? 0x0284c7 : 0x38bdf8,
      isLightMode ? 4.5 : 5.5,
      30
    );
    mouseLight.position.set(0, -2, 5);
    scene.add(mouseLight);

    // 4. Realistic 3D Fluid Wave Mesh (Liquid Silk Surface)
    const segX = 75;
    const segY = 75;
    const planeGeo = new THREE.PlaneGeometry(42, 42, segX, segY);
    planeGeo.rotateX(-Math.PI / 2.3);

    const posAttr = planeGeo.attributes.position;
    const vertexCount = posAttr.count;
    const initialPositions = new Float32Array(vertexCount * 3);

    for (let i = 0; i < vertexCount * 3; i++) {
      initialPositions[i] = posAttr.array[i];
    }

    const planeMat = new THREE.MeshStandardMaterial({
      color: isLightMode ? 0xe0f2fe : 0x030712,
      roughness: isLightMode ? 0.35 : 0.22,
      metalness: isLightMode ? 0.2 : 0.85,
      transparent: true,
      opacity: isLightMode ? 0.4 : 0.96,
      flatShading: true,
    });

    const fluidMesh = new THREE.Mesh(planeGeo, planeMat);
    fluidMesh.position.set(0, isLightMode ? -3.8 : -6.5, -2);
    scene.add(fluidMesh);

    // Dynamic contrast wireframe overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: isLightMode ? 0x0284c7 : 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: isLightMode ? 0.48 : 0.14,
    });
    const wireMesh = new THREE.Mesh(planeGeo, wireMat);
    wireMesh.position.copy(fluidMesh.position);
    scene.add(wireMesh);

    // 5. Realistic Fluid Stardust Mist (Floating Ambient Particles with Fluid Drag)
    const mistCount = 500;
    const mistGeo = new THREE.BufferGeometry();
    const mistPositions = new Float32Array(mistCount * 3);
    const mistVelocities = new Float32Array(mistCount * 3);
    const mistColors = new Float32Array(mistCount * 3);

    const mistMat = new THREE.PointsMaterial({
      size: isLightMode ? 0.32 : 0.24,
      vertexColors: true,
      transparent: true,
      opacity: isLightMode ? 0.92 : 0.88,
    });

    const updateColors = () => {
      isLightMode = document.documentElement.classList.contains("light");

      // In white mode, raise the wave mesh so it is clearly visible in the hero as well as below
      fluidMesh.position.y = isLightMode ? -3.8 : -6.5;
      wireMesh.position.y = fluidMesh.position.y;

      const mc1 = isLightMode ? new THREE.Color(0x0284c7) : new THREE.Color(0x38bdf8);
      const mc2 = isLightMode ? new THREE.Color(0x4338ca) : new THREE.Color(0xa855f7);

      for (let i = 0; i < mistCount; i++) {
        const c = i % 2 === 0 ? mc1 : mc2;
        mistColors[i * 3] = c.r;
        mistColors[i * 3 + 1] = c.g;
        mistColors[i * 3 + 2] = c.b;
      }
      mistGeo.setAttribute("color", new THREE.BufferAttribute(mistColors, 3));
      mistGeo.attributes.color.needsUpdate = true;

      // Update materials for light vs dark mode contrast
      planeMat.color.setHex(isLightMode ? 0xe0f2fe : 0x030712);
      planeMat.opacity = isLightMode ? 0.4 : 0.96;
      planeMat.metalness = isLightMode ? 0.2 : 0.85;

      wireMat.color.setHex(isLightMode ? 0x0284c7 : 0x38bdf8);
      wireMat.opacity = isLightMode ? 0.48 : 0.14;

      mistMat.size = isLightMode ? 0.32 : 0.24;
      mistMat.opacity = isLightMode ? 0.92 : 0.88;

      ambientLight.color.setHex(isLightMode ? 0xffffff : 0x0f172a);
      keyLight.color.setHex(isLightMode ? 0x0284c7 : 0x38bdf8);
      mouseLight.color.setHex(isLightMode ? 0x0284c7 : 0x38bdf8);
    };

    for (let i = 0; i < mistCount; i++) {
      mistPositions[i * 3] = (Math.random() - 0.5) * 48;
      mistPositions[i * 3 + 1] = Math.random() * 22 - 6;
      mistPositions[i * 3 + 2] = (Math.random() - 0.5) * 38;

      mistVelocities[i * 3] = (Math.random() - 0.5) * 0.015;
      mistVelocities[i * 3 + 1] = (Math.random() - 0.5) * 0.012;
      mistVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.015;
    }

    mistGeo.setAttribute("position", new THREE.BufferAttribute(mistPositions, 3));
    updateColors();

    const mistParticles = new THREE.Points(mistGeo, mistMat);
    scene.add(mistParticles);

    // 6. Theme Mutation Observer (Real-time responsiveness to dark/light toggles)
    const observer = new MutationObserver(() => {
      updateColors();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // 7. Interactive Cursor Ripple & Wave Physics
    const mouse = { x: 0, y: 0, worldX: 0, worldZ: 0 };
    let targetCameraX = 0;
    let targetCameraY = 9;

    const onMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;

      mouse.x = normX;
      mouse.y = normY;
      mouse.worldX = normX * 18;
      mouse.worldZ = -normY * 14;

      mouseLight.position.x = mouse.worldX;
      mouseLight.position.z = mouse.worldZ + 3;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", onResize, { passive: true });

    // 8. Continuous Realistic Simulation Loop (60 FPS) with Scroll Integration
    let animId: number;
    const startTime = performance.now();
    let scrollY = 0;

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = (performance.now() - startTime) * 0.001;

      // Calculate scroll progress factor
      const scrollFactor = scrollY * 0.004;

      // Multi-Harmonic Fluid Swell Equation
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i < vertexCount; i++) {
        const u = initialPositions[i * 3];
        const v = initialPositions[i * 3 + 1];
        const w = initialPositions[i * 3 + 2];

        // Multi-layered ocean wave swell modulated by scroll
        const wave1 = Math.sin(u * 0.32 + time * 1.5 + scrollFactor) * 1.25;
        const wave2 = Math.cos(w * 0.28 + time * 1.3) * 1.05;
        const wave3 = Math.sin((u + w) * 0.22 + time * 1.8) * 0.75;

        // Dynamic mouse wake ripple
        const dx = u - mouse.worldX;
        const dz = w - mouse.worldZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        let ripple = 0;
        if (dist < 8.5) {
          ripple = Math.sin(dist * 1.6 - time * 6.5) * (1 - dist / 8.5) * 1.4;
        }

        posArr[i * 3 + 1] = v + wave1 + wave2 + wave3 + ripple;
      }
      posAttr.needsUpdate = true;
      planeGeo.computeVertexNormals();

      // Fluid Mist Motion (Drift & Buoyancy)
      const mPos = mistGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < mistCount; i++) {
        mPos[i * 3] += mistVelocities[i * 3];
        mPos[i * 3 + 1] += mistVelocities[i * 3 + 1] + Math.sin(time + i) * 0.006;
        mPos[i * 3 + 2] += mistVelocities[i * 3 + 2];

        if (mPos[i * 3] > 24) mPos[i * 3] = -24;
        if (mPos[i * 3] < -24) mPos[i * 3] = 24;
        if (mPos[i * 3 + 1] > 16) mPos[i * 3 + 1] = -6;
        if (mPos[i * 3 + 1] < -6) mPos[i * 3 + 1] = 16;
        if (mPos[i * 3 + 2] > 20) mPos[i * 3 + 2] = -20;
        if (mPos[i * 3 + 2] < -20) mPos[i * 3 + 2] = 20;
      }
      mistGeo.attributes.position.needsUpdate = true;

      // Camera inertia damping with gentle scroll parallax
      const targetYOffset = Math.sin(scrollFactor * 0.5) * 2;
      targetCameraX += (mouse.x * 2.8 - targetCameraX) * 0.04;
      targetCameraY += (9 + mouse.y * 1.6 + targetYOffset - targetCameraY) * 0.04;

      camera.position.x = targetCameraX;
      camera.position.y = targetCameraY;
      camera.lookAt(0, -2, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      planeGeo.dispose();
      planeMat.dispose();
      wireMat.dispose();
      mistGeo.dispose();
      mistMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
