"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface DataGlobeCanvasProps {
  targetRotation: { x: number; y: number };
  activeIndex: number;
}

function createCircleSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.45, "rgba(255,255,255,0.85)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function DataGlobeCanvas({
  targetRotation,
  activeIndex,
}: DataGlobeCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef(targetRotation);
  const activeIndexRef = useRef(activeIndex);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    targetRef.current = targetRotation;
  }, [targetRotation]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 5.2);

    const globeGroup = new THREE.Group();
    globeGroup.rotation.set(targetRef.current.x, targetRef.current.y, 0.12);
    scene.add(globeGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const RADIUS = 1.68;

    // 1. Dark inner core sphere so back-side particles softly recede in depth
    const coreGeo = new THREE.SphereGeometry(RADIUS * 0.96, 36, 36);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0d0e11,
      transparent: true,
      opacity: 0.88,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);
    disposables.push(coreGeo, coreMat);

    // 2. Subtle geodesic wireframe shell
    const wireGeo = new THREE.IcosahedronGeometry(RADIUS * 0.985, 2);
    const wireEdges = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x2e3340,
      transparent: true,
      opacity: 0.42,
    });
    const wireLines = new THREE.LineSegments(wireEdges, wireMat);
    globeGroup.add(wireLines);
    disposables.push(wireGeo, wireEdges, wireMat);

    // 3. Fibonacci-sphere distributed surface data particles (240 nodes)
    const NODE_COUNT = 240;
    const nodePositions: THREE.Vector3[] = [];
    const positionsArray = new Float32Array(NODE_COUNT * 3);
    const colorsArray = new Float32Array(NODE_COUNT * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY * RADIUS;
      const z = Math.sin(theta) * rAtY * RADIUS;
      const py = y * RADIUS;

      nodePositions.push(new THREE.Vector3(x, py, z));
      positionsArray[i * 3] = x;
      positionsArray[i * 3 + 1] = py;
      positionsArray[i * 3 + 2] = z;

      // Crisp white & silver particles with sparse ice-cyan signal nodes
      const isSignalNode = i % 19 === 0;
      if (isSignalNode) {
        colorsArray[i * 3] = 0.22;
        colorsArray[i * 3 + 1] = 0.74;
        colorsArray[i * 3 + 2] = 0.97;
      } else {
        const shade = i % 3 === 0 ? 1.0 : 0.72;
        colorsArray[i * 3] = shade;
        colorsArray[i * 3 + 1] = shade;
        colorsArray[i * 3 + 2] = shade;
      }
    }

    const spriteTexture = createCircleSpriteTexture();
    if (spriteTexture) disposables.push(spriteTexture);

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positionsArray, 3)
    );
    particleGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(colorsArray, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      map: spriteTexture ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    globeGroup.add(particles);
    disposables.push(particleGeo, particleMat);

    // 4. Nearest-neighbor network links across the globe
    const linkCoords: number[] = [];
    const maxDist = 0.56;
    for (let i = 0; i < NODE_COUNT; i++) {
      let connections = 0;
      for (let j = i + 1; j < NODE_COUNT && connections < 3; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < maxDist) {
          linkCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          connections++;
        }
      }
    }

    const linksGeo = new THREE.BufferGeometry();
    linksGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linkCoords, 3)
    );
    const linksMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
    });
    const networkLines = new THREE.LineSegments(linksGeo, linksMat);
    globeGroup.add(networkLines);
    disposables.push(linksGeo, linksMat);

    // 5. Curved high-altitude data-signal arcs + animated pulse packets
    const arcPairs: Array<[number, number]> = [
      [18, 95],
      [42, 168],
      [75, 205],
      [112, 224],
      [30, 145],
    ];
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const packetMeshes: THREE.Mesh[] = [];
    const packetGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const arcLineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55,
    });
    disposables.push(packetGeo, packetMat, arcLineMat);

    arcPairs.forEach(([aIdx, bIdx]) => {
      const start = nodePositions[aIdx];
      const end = nodePositions[bIdx];
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(RADIUS * 1.32);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      arcCurves.push(curve);

      const curvePoints = curve.getPoints(36);
      const curveGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);
      const arcLine = new THREE.Line(curveGeo, arcLineMat);
      globeGroup.add(arcLine);
      disposables.push(curveGeo);

      const packet = new THREE.Mesh(packetGeo, packetMat);
      packet.position.copy(start);
      globeGroup.add(packet);
      packetMeshes.push(packet);
    });

    // 6. Crisp outer equatorial telemetry ring
    const ringGeo = new THREE.RingGeometry(RADIUS * 1.24, RADIUS * 1.252, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3a3f4c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    outerRing.rotation.x = Math.PI / 2.25;
    globeGroup.add(outerRing);
    disposables.push(ringGeo, ringMat);

    // Drag-to-orbit + subtle cursor parallax
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isVisible = true;
    let rafId = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.28;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
      }
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragOffsetY += dx * 0.007;
      dragOffsetX = Math.max(-0.65, Math.min(0.65, dragOffsetX + dy * 0.006));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    renderer.domElement.style.cursor = prefersReducedMotion ? "default" : "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 200);
      const h = Math.max(entry.contentRect.height, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    if (prefersReducedMotion) {
      globeGroup.rotation.set(targetRef.current.x, targetRef.current.y, 0.12);
      packetMeshes.forEach((packet, idx) => {
        packet.position.copy(arcCurves[idx].getPoint(0.5));
      });
      renderer.render(scene, camera);
    } else {
      let elapsed = 0;
      let prevTime = performance.now();

      const tick = (now: number) => {
        rafId = window.requestAnimationFrame(tick);
        if (!isVisible) {
          prevTime = now;
          return;
        }
        const dt = Math.min((now - prevTime) / 1000, 0.05);
        prevTime = now;
        elapsed += dt;

        const desiredX = targetRef.current.x + dragOffsetX + pointerY;
        const desiredY =
          targetRef.current.y + dragOffsetY + pointerX + elapsed * 0.16;

        globeGroup.rotation.x += (desiredX - globeGroup.rotation.x) * 0.07;
        globeGroup.rotation.y += (desiredY - globeGroup.rotation.y) * 0.07;

        // Animate data packets flowing smoothly along the orbital arcs
        const activeBoost = 0.24 + activeIndexRef.current * 0.03;
        packetMeshes.forEach((packet, idx) => {
          const t = (elapsed * activeBoost + idx * 0.21) % 1;
          packet.position.copy(arcCurves[idx].getPoint(t));
        });

        renderer.render(scene, camera);
      };

      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center p-8">
        <svg
          viewBox="0 0 260 260"
          className="h-56 w-56 text-ink"
          role="img"
          aria-label="Data network globe illustration"
        >
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45">
            <circle cx="130" cy="130" r="88" />
            <ellipse cx="130" cy="130" rx="88" ry="34" />
            <ellipse cx="130" cy="130" rx="40" ry="88" />
          </g>
          <path
            d="M 65 95 Q 130 28 195 100"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <circle cx="65" cy="95" r="3.5" fill="#38BDF8" />
          <circle cx="195" cy="100" r="3.5" fill="#38BDF8" />
          <circle cx="130" cy="165" r="3.5" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full touch-none select-none"
      aria-label="Interactive 3D data network particle globe representing data analytics, workflow automation, and SQL systems. Drag to orbit."
      role="img"
    />
  );
}
