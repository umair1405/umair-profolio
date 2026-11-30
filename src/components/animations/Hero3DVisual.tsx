"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, Cpu, Database } from "lucide-react";

export function Hero3DVisual() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 440;
    const height = mount.clientHeight || 440;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6.2;

    // 2. High performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 3. Holographic Fibonacci Particle Sphere with 3D Depth
    const particleCount = 1800;
    const sphereRadius = 1.65;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const basePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorTop = new THREE.Color(0x38bdf8); // Sky blue
    const colorMid = new THREE.Color(0x818cf8); // Indigo
    const colorBottom = new THREE.Color(0xc084fc); // Purple

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      positions[i * 3] = x * sphereRadius;
      positions[i * 3 + 1] = y * sphereRadius;
      positions[i * 3 + 2] = z * sphereRadius;

      basePositions[i * 3] = positions[i * 3];
      basePositions[i * 3 + 1] = positions[i * 3 + 1];
      basePositions[i * 3 + 2] = positions[i * 3 + 2];

      // Vertical color gradient
      const normY = (y + 1) / 2; // 0 to 1
      const c = new THREE.Color();
      if (normY > 0.5) {
        c.lerpColors(colorMid, colorTop, (normY - 0.5) * 2);
      } else {
        c.lerpColors(colorBottom, colorMid, normY * 2);
      }

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Particle Material with additive blending
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    const particleSphere = new THREE.Points(geometry, particleMaterial);
    rootGroup.add(particleSphere);

    // 4. Inner Luminous Polyhedron Core
    const innerGeo = new THREE.IcosahedronGeometry(0.9, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerCore);

    // 5. Outer Sleek Cyber Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.015, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.8;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.7, 0.012, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3.2;
    ring2.rotation.x = -Math.PI / 4;
    rootGroup.add(ring2);

    // Orbital satellite data packet
    const satGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const satMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const satellite = new THREE.Mesh(satGeo, satMat);
    rootGroup.add(satellite);

    // 6. Interactive Drag & Mouse Velocity
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    const mouseVelocity = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      setIsInteracting(true);
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;

      mouseVelocity.x = deltaX * 0.005;
      mouseVelocity.y = deltaY * 0.005;

      rootGroup.rotation.y += deltaX * 0.008;
      rootGroup.rotation.x += deltaY * 0.008;

      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        setIsInteracting(true);
        prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - prevMousePos.x;
      const deltaY = e.touches[0].clientY - prevMousePos.y;

      coreRotation(deltaX * 0.008, deltaY * 0.008);
      prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const coreRotation = (dx: number, dy: number) => {
      rootGroup.rotation.y += dx;
      rootGroup.rotation.x += dy;
    };

    const onTouchEnd = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    dom.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    // Resize
    const handleResize = () => {
      if (!mount) return;
      const newWidth = mount.clientWidth;
      const newHeight = mount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    // 7. Animation Loop with Organic Surface Undulation
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Continuous 3D rotation with inertia
      if (!isDragging) {
        rootGroup.rotation.y += 0.004 + mouseVelocity.x;
        rootGroup.rotation.x += 0.002 + mouseVelocity.y;
        mouseVelocity.x *= 0.94;
        mouseVelocity.y *= 0.94;
      }

      innerCore.rotation.y = -time * 0.35;
      innerCore.rotation.z = time * 0.2;

      ring1.rotation.z = time * 0.2;
      ring2.rotation.z = -time * 0.16;

      // Orbit satellite
      const satAngle = time * 0.95;
      const satR = 2.35;
      satellite.position.x = Math.cos(satAngle) * satR;
      satellite.position.y = Math.sin(satAngle) * satR * Math.cos(Math.PI / 2.8);
      satellite.position.z = Math.sin(satAngle) * satR * Math.sin(Math.PI / 2.8);

      // Morphing particle wave displacement
      const posAttr = geometry.attributes.position;
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const bx = basePositions[i * 3];
        const by = basePositions[i * 3 + 1];
        const bz = basePositions[i * 3 + 2];

        // 3D Harmonic wave
        const wave =
          Math.sin(bx * 2.2 + time * 1.8) *
          Math.cos(by * 2.2 + time * 1.5) *
          0.09;

        posArr[i * 3] = bx * (1 + wave);
        posArr[i * 3 + 1] = by * (1 + wave);
        posArr[i * 3 + 2] = bz * (1 + wave);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      dom.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", handleResize);

      if (mount.contains(dom)) {
        mount.removeChild(dom);
      }

      geometry.dispose();
      particleMaterial.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Volumetric background glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-purple-500/20 blur-[80px] pointer-events-none" />

      {/* Floating telemetry badge 1: Deployments */}
      <div className="absolute top-4 left-0 sm:-left-4 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black/80 backdrop-blur-xl border border-white/[0.12] shadow-2xl animate-float">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <div>
          <p className="text-[10px] uppercase font-mono text-zinc-400 leading-none">Production Scale</p>
          <p className="text-xs font-semibold text-white mt-0.5">10+ Live Projects</p>
        </div>
      </div>

      {/* Floating telemetry badge 2: Tech Stack */}
      <div className="absolute bottom-6 left-2 sm:-left-2 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black/80 backdrop-blur-xl border border-white/[0.12] shadow-2xl animate-float [animation-delay:1.5s]">
        <Database size={14} className="text-sky-400" />
        <div>
          <p className="text-[10px] uppercase font-mono text-zinc-400 leading-none">Database & Cloud</p>
          <p className="text-xs font-semibold text-white mt-0.5">Postgres • MongoDB • AWS</p>
        </div>
      </div>

      {/* Floating telemetry badge 3: Performance */}
      <div className="absolute top-12 right-0 sm:-right-4 z-20 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black/80 backdrop-blur-xl border border-white/[0.12] shadow-2xl animate-float [animation-delay:2.5s]">
        <Sparkles size={14} className="text-purple-400" />
        <div>
          <p className="text-[10px] uppercase font-mono text-zinc-400 leading-none">Engineering Standard</p>
          <p className="text-xs font-semibold text-white mt-0.5">9.08 CGPA (BE CompSci)</p>
        </div>
      </div>

      {/* Drag interaction hint */}
      <div className="absolute bottom-1 right-2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-400 pointer-events-none">
        <Cpu size={11} className="text-sky-400" />
        <span>{isInteracting ? "ROTATING 3D CORE" : "INTERACTIVE 3D • DRAG TO EXPLORE"}</span>
      </div>

      {/* Three.js Canvas Container (Frameless, Pure 3D) */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
        title="Interactive 3D Hologram"
      />
    </div>
  );
}
