"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export default function Sculpture({ paused }: { paused: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 12.5);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();
    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.TorusKnotGeometry(1.76, 0.56, 240, 36, 2, 3);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x9daaff,
      metalness: 0.94,
      roughness: 0.19,
      clearcoat: 1,
      clearcoatRoughness: 0.15,
      envMapIntensity: 1.8,
    });
    group.add(new THREE.Mesh(geometry, material));
    const ringGeometry = new THREE.TorusGeometry(3.65, 0.009, 8, 120);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x6574d9,
      transparent: true,
      opacity: 0.36,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.set(1.1, 0.25, -0.4);
    scene.add(ring);
    const light = new THREE.DirectionalLight(0xdce7ff, 5);
    light.position.set(-3, 5, 4);
    scene.add(light);
    const blue = new THREE.PointLight(0x3b4dff, 100, 20);
    blue.position.set(3, -2, 3);
    scene.add(blue);
    const rim = new THREE.DirectionalLight(0xffffff, 3);
    rim.position.set(3, 0, -2);
    scene.add(rim);
    const pointer = { x: 0, y: 0, currentX: 0, currentY: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.4;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.25;
    };
    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    const onMotion = () => {
      reduced = motionQuery.matches;
    };
    motionQuery.addEventListener("change", onMotion);
    window.addEventListener("pointermove", onPointer, { passive: true });
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(host);
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let ready = false;
    const render = (time: number) => {
      raf = requestAnimationFrame(render);
      const delta = Math.min((time - last) / 1000, 0.05);
      last = time;
      if (!visible || document.hidden) return;
      if (!pausedRef.current && !reduced) elapsed += delta;
      const scroll = reduced
        ? 0
        : Math.min(window.scrollY / window.innerHeight, 1.5);
      group.rotation.set(
        0.18 + Math.sin(elapsed * 0.18) * 0.14,
        elapsed * 0.13 + scroll * 0.65,
        -0.35 + scroll * 0.15,
      );
      if (!reduced && !pausedRef.current) {
        pointer.currentX = THREE.MathUtils.damp(
          pointer.currentX,
          pointer.x,
          4,
          delta,
        );
        pointer.currentY = THREE.MathUtils.damp(
          pointer.currentY,
          pointer.y,
          4,
          delta,
        );
        group.rotation.x += pointer.currentY;
        group.rotation.y += pointer.currentX;
        group.position.y = Math.sin(elapsed * 0.55) * 0.1;
      }
      renderer.render(scene, camera);
      if (!ready) {
        host.parentElement?.classList.add("sculpture-ready");
        ready = true;
      }
    };
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotion);
      window.removeEventListener("pointermove", onPointer);
      geometry.dispose();
      material.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      host.parentElement?.classList.remove("sculpture-ready");
    };
  }, []);
  return <div ref={hostRef} className="sculpture-canvas" aria-hidden="true" />;
}
