"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, RotateCcw } from "lucide-react";

export function Hero3DVisual() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Dimensions
    const width = mount.clientWidth || 360;
    const height = mount.clientHeight || 360;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 7.5;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // 3. Central 3D Tech Core (Icosahedron + Wireframe)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner wireframe sphere
    const sphereGeo = new THREE.SphereGeometry(1.6, 20, 20);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8, // Sky 400
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    coreGroup.add(sphereMesh);

    // Inner glowing solid geometric polyhedron
    const polyGeo = new THREE.IcosahedronGeometry(1.1, 0);
    const polyMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8, // Indigo 400
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const polyMesh = new THREE.Mesh(polyGeo, polyMat);
    coreGroup.add(polyMesh);

    // Glowing vertex points
    const pointsGeo = new THREE.IcosahedronGeometry(1.65, 1);
    const pointsMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.08,
      transparent: true,
      opacity: 0.85,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    coreGroup.add(pointsMesh);

    // 4. Orbital 3D Rings
    const ring1Geo = new THREE.TorusGeometry(2.4, 0.02, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.8, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7, // Purple 500
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 5;
    scene.add(ring2);

    // Floating micro satellite node along ring
    const satelliteGeo = new THREE.SphereGeometry(0.09, 8, 8);
    const satelliteMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const satellite = new THREE.Mesh(satelliteGeo, satelliteMat);
    scene.add(satellite);

    // 5. Mouse Interaction / Dragging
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

      coreGroup.rotation.y += deltaX * 0.008;
      coreGroup.rotation.x += deltaY * 0.008;

      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    // Touch support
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

      coreGroup.rotation.y += deltaX * 0.008;
      coreGroup.rotation.x += deltaY * 0.008;

      prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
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

    // 6. Animation loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Continuous autonomous 3D rotation
      if (!isDragging) {
        coreGroup.rotation.y += 0.008 + mouseVelocity.x;
        coreGroup.rotation.x += 0.005 + mouseVelocity.y;
        mouseVelocity.x *= 0.94;
        mouseVelocity.y *= 0.94;
      }

      polyMesh.rotation.y = -time * 0.3;
      polyMesh.rotation.z = time * 0.2;

      // Pulse vertex scale slightly
      const scale = 1 + Math.sin(time * 2) * 0.03;
      pointsMesh.scale.set(scale, scale, scale);

      // Rotate orbital rings
      ring1.rotation.z = time * 0.25;
      ring2.rotation.z = -time * 0.2;

      // Orbit satellite node
      const satAngle = time * 0.9;
      const satRadius = 2.4;
      satellite.position.x = Math.cos(satAngle) * satRadius;
      satellite.position.y = Math.sin(satAngle) * satRadius * Math.cos(Math.PI / 3);
      satellite.position.z = Math.sin(satAngle) * satRadius * Math.sin(Math.PI / 3);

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

      sphereGeo.dispose();
      sphereMat.dispose();
      polyGeo.dispose();
      polyMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satelliteGeo.dispose();
      satelliteMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="relative w-full max-w-[380px] aspect-square mx-auto flex items-center justify-center group"
    >
      {/* Outer ambient glow */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-transparent blur-2xl pointer-events-none transition-all duration-500 group-hover:scale-110 group-hover:from-sky-500/25" />

      {/* Cyber HUD Corner Accents */}
      <div className="absolute top-2 left-2 flex items-center gap-1.5 text-[10px] font-mono text-zinc-600 dark:text-zinc-500 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>3D_ENGINE // WEBGL</span>
      </div>

      <div className="absolute top-2 right-2 text-[10px] font-mono text-zinc-600 dark:text-zinc-500 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08] flex items-center gap-1">
        <Sparkles size={11} className="text-sky-400" />
        <span>60 FPS</span>
      </div>

      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono text-zinc-500 dark:text-zinc-400 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 pointer-events-none transition-opacity duration-300">
        <RotateCcw size={10} className="text-sky-400 animate-spin" style={{ animationDuration: "8s" }} />
        <span>{isInteracting ? "DRAGGING 3D VIEW" : "DRAG OR HOVER TO ROTATE"}</span>
      </div>

      {/* Three.js Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
        title="Interactive 3D Full Stack Core"
      />
    </div>
  );
}
