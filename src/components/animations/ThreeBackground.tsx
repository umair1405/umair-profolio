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

    let isLightMode = document.documentElement.classList.contains("light");

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    // Camera framed so the massive 80x80 wave covers the entire screen in all sections
    camera.position.set(0, isLightMode ? 4 : 7, 24);
    camera.lookAt(0, isLightMode ? 0 : -1.5, 0);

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

    // 3. Scene Lighting
    const ambientLight = new THREE.AmbientLight(
      isLightMode ? 0xffffff : 0x0f172a,
      isLightMode ? 1.0 : 1.4
    );
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(
      isLightMode ? 0x0284c7 : 0x38bdf8,
      isLightMode ? 0 : 3.5
    );
    keyLight.position.set(12, 22, 16);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(
      isLightMode ? 0x4f46e5 : 0xa855f7,
      isLightMode ? 0 : 2.5
    );
    fillLight.position.set(-16, -10, -10);
    scene.add(fillLight);

    const mouseLight = new THREE.PointLight(
      isLightMode ? 0x0284c7 : 0x38bdf8,
      isLightMode ? 3.5 : 5.5,
      35
    );
    mouseLight.position.set(0, -1, 5);
    scene.add(mouseLight);

    // 4. Massive 80x80 3D Fluid Wave Mesh (Covers Entire Viewport in All Sections)
    const segX = 85;
    const segY = 85;
    const planeGeo = new THREE.PlaneGeometry(80, 80, segX, segY);
    planeGeo.rotateX(-Math.PI / 3.0); // Balanced angle covering top-to-bottom

    const posAttr = planeGeo.attributes.position;
    const vertexCount = posAttr.count;
    const initialPositions = new Float32Array(vertexCount * 3);

    for (let i = 0; i < vertexCount * 3; i++) {
      initialPositions[i] = posAttr.array[i];
    }

    const planeMat = new THREE.MeshStandardMaterial({
      color: 0x030712,
      roughness: 0.22,
      metalness: 0.85,
      transparent: true,
      opacity: 0.96,
      flatShading: true,
      visible: !isLightMode, // Disabled in white mode to avoid white wash-out!
    });

    const fluidMesh = new THREE.Mesh(planeGeo, planeMat);
    fluidMesh.position.set(0, isLightMode ? -1 : -5, -3);
    scene.add(fluidMesh);

    // Dynamic contrast wireframe overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: isLightMode ? 0x0284c7 : 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: isLightMode ? 0.82 : 0.14,
    });
    const wireMesh = new THREE.Mesh(planeGeo, wireMat);
    wireMesh.position.copy(fluidMesh.position);
    scene.add(wireMesh);

    // 5. Full-Viewport Fluid Stardust Mist (Floating Ambient Particles)
    const mistCount = 600;
    const mistGeo = new THREE.BufferGeometry();
    const mistPositions = new Float32Array(mistCount * 3);
    const mistVelocities = new Float32Array(mistCount * 3);
    const mistColors = new Float32Array(mistCount * 3);

    for (let i = 0; i < mistCount; i++) {
      mistPositions[i * 3] = (Math.random() - 0.5) * 65;
      mistPositions[i * 3 + 1] = (Math.random() - 0.5) * 45; // Spans entire vertical viewport
      mistPositions[i * 3 + 2] = (Math.random() - 0.5) * 45;

      mistVelocities[i * 3] = (Math.random() - 0.5) * 0.015;
      mistVelocities[i * 3 + 1] = (Math.random() - 0.5) * 0.012;
      mistVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.015;
    }

    mistGeo.setAttribute("position", new THREE.BufferAttribute(mistPositions, 3));

    const mistMat = new THREE.PointsMaterial({
      size: isLightMode ? 0.38 : 0.24,
      vertexColors: true,
      transparent: true,
      opacity: isLightMode ? 0.95 : 0.88,
    });

    const mistParticles = new THREE.Points(mistGeo, mistMat);
    scene.add(mistParticles);

    // 6. Dynamic Theme Configuration Updater
    const updateThemeConfig = () => {
      isLightMode = document.documentElement.classList.contains("light");

      if (isLightMode) {
        // High-contrast, bold, full-screen visible 3D wave for white mode
        fluidMesh.position.set(0, -1, -3);
        wireMesh.position.set(0, -1, -3);

        planeMat.visible = false; // No white reflection wash-out!

        wireMat.color.setHex(0x0284c7); // Deep electric cyan
        wireMat.opacity = 0.82; // Bold and visible across all sections!

        mistMat.size = 0.38;
        mistMat.opacity = 0.95;

        const mc1 = new THREE.Color(0x0284c7);
        const mc2 = new THREE.Color(0x4338ca);
        for (let i = 0; i < mistCount; i++) {
          const c = i % 2 === 0 ? mc1 : mc2;
          mistColors[i * 3] = c.r;
          mistColors[i * 3 + 1] = c.g;
          mistColors[i * 3 + 2] = c.b;
        }

        ambientLight.intensity = 1.0;
        ambientLight.color.setHex(0xffffff);
        keyLight.intensity = 0;
        fillLight.intensity = 0;
        mouseLight.color.setHex(0x0284c7);
        mouseLight.intensity = 3.5;
      } else {
        // EXACT black mode that user loved ("in black background animation is good not chnage it")
        fluidMesh.position.set(0, -5, -3);
        wireMesh.position.set(0, -5, -3);

        planeMat.visible = true;
        planeMat.color.setHex(0x030712);
        planeMat.opacity = 0.96;
        planeMat.metalness = 0.85;

        wireMat.color.setHex(0x38bdf8);
        wireMat.opacity = 0.14;

        mistMat.size = 0.24;
        mistMat.opacity = 0.88;

        const mc1 = new THREE.Color(0x38bdf8);
        const mc2 = new THREE.Color(0xa855f7);
        for (let i = 0; i < mistCount; i++) {
          const c = i % 2 === 0 ? mc1 : mc2;
          mistColors[i * 3] = c.r;
          mistColors[i * 3 + 1] = c.g;
          mistColors[i * 3 + 2] = c.b;
        }

        ambientLight.intensity = 1.4;
        ambientLight.color.setHex(0x0f172a);
        keyLight.intensity = 3.5;
        keyLight.color.setHex(0x38bdf8);
        fillLight.intensity = 2.5;
        fillLight.color.setHex(0xa855f7);
        mouseLight.color.setHex(0x38bdf8);
        mouseLight.intensity = 5.5;
      }

      mistGeo.setAttribute("color", new THREE.BufferAttribute(mistColors, 3));
      mistGeo.attributes.color.needsUpdate = true;
    };

    updateThemeConfig();

    const observer = new MutationObserver(() => {
      updateThemeConfig();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // 7. Interactive Cursor Ripple & Wave Physics
    const mouse = { x: 0, y: 0, worldX: 0, worldZ: 0 };
    let targetCameraX = 0;
    let targetCameraY = isLightMode ? 4 : 7;

    const onMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = -(e.clientY / window.innerHeight) * 2 + 1;

      mouse.x = normX;
      mouse.y = normY;
      mouse.worldX = normX * 22;
      mouse.worldZ = -normY * 16;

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

    // 8. Continuous Simulation Loop (60 FPS) with Full-Page Scroll Wave Flow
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

      // Scroll modulates the wave flow continuously through all sections
      const scrollFlow = scrollY * 0.003;

      // Multi-Harmonic Fluid Swell Equation
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i < vertexCount; i++) {
        const u = initialPositions[i * 3];
        const v = initialPositions[i * 3 + 1];
        const w = initialPositions[i * 3 + 2];

        // Wave swell flowing smoothly through all sections
        const wave1 = Math.sin(u * 0.24 + time * 1.5 + scrollFlow) * 1.35;
        const wave2 = Math.cos(w * 0.22 + time * 1.3) * 1.1;
        const wave3 = Math.sin((u + w) * 0.18 + time * 1.8) * 0.8;

        // Dynamic mouse wake ripple
        const dx = u - mouse.worldX;
        const dz = w - mouse.worldZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        let ripple = 0;
        if (dist < 9.5) {
          ripple = Math.sin(dist * 1.5 - time * 6.5) * (1 - dist / 9.5) * 1.5;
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

        if (mPos[i * 3] > 32) mPos[i * 3] = -32;
        if (mPos[i * 3] < -32) mPos[i * 3] = 32;
        if (mPos[i * 3 + 1] > 22) mPos[i * 3 + 1] = -22;
        if (mPos[i * 3 + 1] < -22) mPos[i * 3 + 1] = 22;
        if (mPos[i * 3 + 2] > 22) mPos[i * 3 + 2] = -22;
        if (mPos[i * 3 + 2] < -22) mPos[i * 3 + 2] = 22;
      }
      mistGeo.attributes.position.needsUpdate = true;

      // Smooth camera damping without dipping out of view
      const baseCamY = isLightMode ? 4 : 7;
      targetCameraX += (mouse.x * 2.5 - targetCameraX) * 0.04;
      targetCameraY += (baseCamY + mouse.y * 1.4 - targetCameraY) * 0.04;

      camera.position.x = targetCameraX;
      camera.position.y = targetCameraY;
      camera.lookAt(0, isLightMode ? 0 : -1.5, 0);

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
