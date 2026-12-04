"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import * as THREE from "three";

type RoutePreset = {
  camX: number;
  camY: number;
  camZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  intensity: number;
};

function getRoutePreset(pathname: string): RoutePreset {
  if (pathname === "/") {
    return {
      camX: 0,
      camY: 0.45,
      camZ: 11.4,
      rotX: 0.28,
      rotY: -0.08,
      rotZ: -0.14,
      intensity: 1.0,
    };
  }
  if (pathname.startsWith("/biography")) {
    return {
      camX: 1.1,
      camY: 0.85,
      camZ: 10.6,
      rotX: 0.36,
      rotY: 0.18,
      rotZ: -0.06,
      intensity: 0.62,
    };
  }
  if (pathname.startsWith("/contact")) {
    return {
      camX: -0.85,
      camY: 0.25,
      camZ: 10.4,
      rotX: 0.22,
      rotY: -0.22,
      rotZ: -0.2,
      intensity: 0.88,
    };
  }
  if (pathname.startsWith("/videos")) {
    return {
      camX: 0.55,
      camY: -0.2,
      camZ: 12.6,
      rotX: 0.18,
      rotY: 0.1,
      rotZ: -0.08,
      intensity: 0.48,
    };
  }
  // Gallery & other routes: whisper-subtle depth so photography leads
  return {
    camX: 0,
    camY: 0.2,
    camZ: 13.0,
    rotX: 0.2,
    rotY: 0.05,
    rotZ: -0.1,
    intensity: 0.42,
  };
}

export default function PianoStringsCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const presetRef = useRef<RoutePreset>(getRoutePreset(pathname));
  const triggerRippleRef = useRef<((nx: number, ny: number) => void) | null>(
    null
  );

  // Smoothly glide the 3D camera & trigger a gentle harmonic shimmer on route change
  useEffect(() => {
    presetRef.current = getRoutePreset(pathname);
    triggerRippleRef.current?.(0, 0);
  }, [pathname]);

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
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.058);

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 65);
    const initPreset = presetRef.current;
    camera.position.set(initPreset.camX, initPreset.camY, initPreset.camZ);

    // Subtle warm & cool lights strictly for the instanced brass tuning pins
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(0xf3d48c, 1.6);
    keyLight.position.set(5, 8, 9);
    scene.add(keyLight);

    // Master 3D Grand Piano Harp Group
    const harpGroup = new THREE.Group();
    harpGroup.rotation.set(initPreset.rotX, initPreset.rotY, initPreset.rotZ);
    scene.add(harpGroup);

    type StringRecord = {
      geometry: THREE.BufferGeometry;
      material: THREE.LineBasicMaterial;
      start: THREE.Vector3;
      end: THREE.Vector3;
      baseColor: number;
      excitedColor: number;
      baseOpacity: number;
      freq: number;
      phase: number;
      energy: number;
      worldY: number;
    };

    const strings: StringRecord[] = [];
    const SEGMENTS = 44;

    const trebleBridgePts: THREE.Vector3[] = [];
    const bassBridgePts: THREE.Vector3[] = [];
    const pinPositions: THREE.Vector3[] = [];

    // -----------------------------------------------------------------
    // LAYER 1: 22 Fine Silver-Ivory Treble Strings (Lower 3D Plane)
    // -----------------------------------------------------------------
    const TREBLE_COUNT = 22;
    for (let i = 0; i < TREBLE_COUNT; i++) {
      const t = i / (TREBLE_COUNT - 1);
      const y = (t - 0.5) * 6.8;
      const z = -2.4 + Math.sin(t * Math.PI) * 1.9;
      const leftX = -9.2 + t * 2.1;
      const rightX = 8.4 - t * 2.6;

      const start = new THREE.Vector3(leftX, y, z);
      const end = new THREE.Vector3(rightX, y - 0.35, z + 0.25);

      const positions = new Float32Array((SEGMENTS + 1) * 3);
      for (let s = 0; s <= SEGMENTS; s++) {
        const u = s / SEGMENTS;
        positions[s * 3] = THREE.MathUtils.lerp(start.x, end.x, u);
        positions[s * 3 + 1] = THREE.MathUtils.lerp(start.y, end.y, u);
        positions[s * 3 + 2] = THREE.MathUtils.lerp(start.z, end.z, u);
      }

      // Curved Steinway S-bridge anchor + tuning pin positions
      const bridgeU = 0.72 - Math.sin(t * Math.PI) * 0.08;
      trebleBridgePts.push(
        new THREE.Vector3(
          THREE.MathUtils.lerp(start.x, end.x, bridgeU),
          THREE.MathUtils.lerp(start.y, end.y, bridgeU),
          THREE.MathUtils.lerp(start.z, end.z, bridgeU) + 0.05
        )
      );
      pinPositions.push(
        new THREE.Vector3(
          THREE.MathUtils.lerp(start.x, end.x, 0.14),
          THREE.MathUtils.lerp(start.y, end.y, 0.14),
          THREE.MathUtils.lerp(start.z, end.z, 0.14) + 0.04
        )
      );

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const baseOpacity = 0.075 + Math.sin(t * Math.PI) * 0.145;
      const material = new THREE.LineBasicMaterial({
        color: 0xf0efe9,
        transparent: true,
        opacity: baseOpacity,
      });

      harpGroup.add(new THREE.Line(geometry, material));

      strings.push({
        geometry,
        material,
        start,
        end,
        baseColor: 0xf0efe9,
        excitedColor: 0xe3be72,
        baseOpacity,
        freq: 0.85 + t * 1.65,
        phase: i * 0.42,
        energy: 0,
        worldY: y,
      });
    }

    // -----------------------------------------------------------------
    // LAYER 2: 10 Overstrung Copper-Brass Bass Strings (Upper 3D Plane!)
    // Crosses diagonally in front of the treble strings for genuine 3D parallax
    // -----------------------------------------------------------------
    const BASS_COUNT = 10;
    for (let i = 0; i < BASS_COUNT; i++) {
      const t = i / (BASS_COUNT - 1);
      const start = new THREE.Vector3(
        -8.2 + t * 2.4,
        -3.5 + t * 1.7,
        0.55 + t * 0.65
      );
      const end = new THREE.Vector3(
        5.8 + t * 2.2,
        2.9 - t * 1.9,
        -0.35 + t * 0.55
      );

      const positions = new Float32Array((SEGMENTS + 1) * 3);
      for (let s = 0; s <= SEGMENTS; s++) {
        const u = s / SEGMENTS;
        positions[s * 3] = THREE.MathUtils.lerp(start.x, end.x, u);
        positions[s * 3 + 1] = THREE.MathUtils.lerp(start.y, end.y, u);
        positions[s * 3 + 2] = THREE.MathUtils.lerp(start.z, end.z, u);
      }

      bassBridgePts.push(
        new THREE.Vector3(
          THREE.MathUtils.lerp(start.x, end.x, 0.78),
          THREE.MathUtils.lerp(start.y, end.y, 0.78),
          THREE.MathUtils.lerp(start.z, end.z, 0.78) + 0.05
        )
      );
      pinPositions.push(
        new THREE.Vector3(
          THREE.MathUtils.lerp(start.x, end.x, 0.16),
          THREE.MathUtils.lerp(start.y, end.y, 0.16),
          THREE.MathUtils.lerp(start.z, end.z, 0.16) + 0.05
        )
      );

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );

      const baseOpacity = 0.11 + Math.sin(t * Math.PI) * 0.13;
      const material = new THREE.LineBasicMaterial({
        color: 0xc69536,
        transparent: true,
        opacity: baseOpacity,
      });

      harpGroup.add(new THREE.Line(geometry, material));

      strings.push({
        geometry,
        material,
        start,
        end,
        baseColor: 0xc69536,
        excitedColor: 0xf7e1a8,
        baseOpacity,
        freq: 0.48 + t * 0.55,
        phase: i * 0.7 + 1.2,
        energy: 0,
        worldY: (start.y + end.y) * 0.5,
      });
    }

    // Two sculptural 3D brass soundboard bridge arcs
    const trebleBridgeGeo = new THREE.BufferGeometry().setFromPoints(
      new THREE.CatmullRomCurve3(trebleBridgePts).getPoints(48)
    );
    const trebleBridgeMat = new THREE.LineBasicMaterial({
      color: 0xc69536,
      transparent: true,
      opacity: 0.28,
    });
    harpGroup.add(new THREE.Line(trebleBridgeGeo, trebleBridgeMat));

    const bassBridgeGeo = new THREE.BufferGeometry().setFromPoints(
      new THREE.CatmullRomCurve3(bassBridgePts).getPoints(32)
    );
    const bassBridgeMat = new THREE.LineBasicMaterial({
      color: 0xe6c173,
      transparent: true,
      opacity: 0.32,
    });
    harpGroup.add(new THREE.Line(bassBridgeGeo, bassBridgeMat));

    // Single InstancedMesh draw call for gleaming miniature brass tuning pins
    const pinGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.22, 8);
    pinGeo.rotateX(Math.PI / 2);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xc69536,
      roughness: 0.32,
      metalness: 0.78,
      transparent: true,
      opacity: 0.65,
    });
    const pinsMesh = new THREE.InstancedMesh(pinGeo, pinMat, pinPositions.length);
    const dummy = new THREE.Object3D();
    pinPositions.forEach((pos, idx) => {
      dummy.position.copy(pos);
      dummy.updateMatrix();
      pinsMesh.setMatrixAt(idx, dummy.matrix);
    });
    pinsMesh.instanceMatrix.needsUpdate = true;
    harpGroup.add(pinsMesh);

    // -----------------------------------------------------------------
    // LAYER 3: Pooled 3D Expanding Acoustic Soundwave Rings (Zero GC)
    // -----------------------------------------------------------------
    const RING_POOL_SIZE = 3;
    const RING_SEGMENTS = 64;
    const unitRingPts: THREE.Vector3[] = [];
    for (let i = 0; i < RING_SEGMENTS; i++) {
      const a = (i / RING_SEGMENTS) * Math.PI * 2;
      unitRingPts.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
    }
    const sharedRingGeo = new THREE.BufferGeometry().setFromPoints(unitRingPts);

    type RippleRing = {
      line: THREE.LineLoop;
      material: THREE.LineBasicMaterial;
      age: number;
      maxAge: number;
      active: boolean;
    };

    const rippleRings: RippleRing[] = [];
    for (let i = 0; i < RING_POOL_SIZE; i++) {
      const material = new THREE.LineBasicMaterial({
        color: 0xd9b05d,
        transparent: true,
        opacity: 0,
      });
      const line = new THREE.LineLoop(sharedRingGeo, material);
      line.visible = false;
      harpGroup.add(line);
      rippleRings.push({
        line,
        material,
        age: 0,
        maxAge: 2.2,
        active: false,
      });
    }
    let nextRingCursor = 0;

    function spawnRipple(nx: number, ny: number) {
      const ring = rippleRings[nextRingCursor % RING_POOL_SIZE];
      nextRingCursor += 1;
      ring.active = true;
      ring.age = 0;
      ring.line.visible = true;
      ring.line.position.set(nx * 4.2, ny * 2.6, 0.25);
      ring.line.scale.setScalar(0.18);

      // Gently excite strings near the acoustic impulse
      const worldY = ny * 3.4;
      for (let i = 0; i < strings.length; i++) {
        const dist = Math.abs(strings[i].worldY - worldY);
        if (dist < 2.2) {
          const boost = (1 - dist / 2.2) * 0.85;
          strings[i].energy = Math.min(1, Math.max(strings[i].energy, boost));
        }
      }
    }

    triggerRippleRef.current = spawnRipple;

    // -----------------------------------------------------------------
    // LAYER 4: Soft Floating Concert-Hall Dust Motes
    // -----------------------------------------------------------------
    const PARTICLE_COUNT = 44;
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    const particleSeeds = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 20;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 0.8;
      particleSeeds[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xe9cf96,
      size: 0.044,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    scene.add(new THREE.Points(particleGeo, particleMat));

    // Smooth camera / pointer / scroll state
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0, lastY: 0 };
    const scrollState = { progress: 0, smooth: 0 };
    const currentPreset: RoutePreset = { ...initPreset };

    function updateScroll() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollState.progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    }

    function handlePointerMove(e: PointerEvent) {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w) * 2 - 1;
      const ny = -((e.clientY / h) * 2 - 1);

      pointer.x = nx;
      pointer.y = ny;

      const speed = Math.min(Math.abs(ny - pointer.lastY) * 15, 1);
      pointer.lastY = ny;

      const worldY = ny * 3.6;
      for (let i = 0; i < strings.length; i++) {
        const dist = Math.abs(strings[i].worldY - worldY);
        if (dist < 0.78) {
          const boost = (1 - dist / 0.78) * (0.28 + speed * 0.58);
          strings[i].energy = Math.min(1, Math.max(strings[i].energy, boost));
        }
      }
    }

    function handlePointerDown(e: PointerEvent) {
      // Ignore clicks on buttons/inputs/links/iframes so UI clicks stay quiet
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, summary, iframe")) {
        return;
      }
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w) * 2 - 1;
      const ny = -((e.clientY / h) * 2 - 1);
      spawnRipple(nx, ny);
    }

    function resize() {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      updateScroll();
    }

    resize();

    let isTabActive = document.visibilityState === "visible";
    let rafId = 0;
    const clock = new THREE.Clock();
    const colorA = new THREE.Color();
    const colorB = new THREE.Color();

    function renderFrame(elapsed: number, dt: number) {
      const target = presetRef.current;

      // Smoothly interpolate route presets for silky page transitions
      currentPreset.camX += (target.camX - currentPreset.camX) * 0.04;
      currentPreset.camY += (target.camY - currentPreset.camY) * 0.04;
      currentPreset.camZ += (target.camZ - currentPreset.camZ) * 0.04;
      currentPreset.rotX += (target.rotX - currentPreset.rotX) * 0.04;
      currentPreset.rotY += (target.rotY - currentPreset.rotY) * 0.04;
      currentPreset.rotZ += (target.rotZ - currentPreset.rotZ) * 0.04;
      currentPreset.intensity +=
        (target.intensity - currentPreset.intensity) * 0.045;

      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.045;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.045;
      scrollState.smooth += (scrollState.progress - scrollState.smooth) * 0.055;

      const scrollFade = 1 - scrollState.smooth * 0.25;
      const effectiveIntensity = currentPreset.intensity * scrollFade;

      // Scroll-driven 3D camera sweep around the overstrung grand piano harp
      camera.position.x =
        currentPreset.camX +
        pointer.smoothX * 0.85 -
        Math.sin(scrollState.smooth * Math.PI * 0.75) * 1.4;
      camera.position.y =
        currentPreset.camY +
        pointer.smoothY * 0.5 -
        scrollState.smooth * 1.05;
      camera.position.z =
        currentPreset.camZ - Math.sin(scrollState.smooth * Math.PI) * 1.1;
      camera.lookAt(0, -scrollState.smooth * 0.35, -0.7);

      harpGroup.rotation.x = currentPreset.rotX + scrollState.smooth * 0.14;
      harpGroup.rotation.y = currentPreset.rotY + scrollState.smooth * 0.22;
      harpGroup.rotation.z = currentPreset.rotZ + scrollState.smooth * 0.12;

      // Update standing waves & brass resonance shimmer on all 32 strings
      for (let i = 0; i < strings.length; i++) {
        const s = strings[i];
        s.energy *= 0.962;

        const attr = s.geometry.getAttribute("position") as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const amp = 0.055 + s.energy * 0.26;

        for (let k = 0; k <= SEGMENTS; k++) {
          const u = k / SEGMENTS;
          const envelope = Math.sin(u * Math.PI);
          const fundamental =
            Math.sin(u * Math.PI * 2 + elapsed * s.freq + s.phase) * amp;
          const overtone =
            Math.sin(u * Math.PI * 4 - elapsed * (s.freq * 1.8) + s.phase) *
            (amp * 0.28);

          const baseX = THREE.MathUtils.lerp(s.start.x, s.end.x, u);
          const baseY = THREE.MathUtils.lerp(s.start.y, s.end.y, u);
          const baseZ = THREE.MathUtils.lerp(s.start.z, s.end.z, u);

          arr[k * 3] = baseX;
          arr[k * 3 + 1] = baseY + (fundamental + overtone) * envelope;
          arr[k * 3 + 2] =
            baseZ +
            Math.cos(u * Math.PI * 2 + elapsed * (s.freq * 0.8) + s.phase) *
              (0.08 + s.energy * 0.18) *
              envelope;
        }
        attr.needsUpdate = true;

        colorA.setHex(s.baseColor);
        colorB.setHex(s.excitedColor);
        s.material.color.copy(colorA).lerp(colorB, Math.min(1, s.energy * 1.2));
        s.material.opacity =
          Math.min(0.5, s.baseOpacity + s.energy * 0.28) * effectiveIntensity;
      }

      trebleBridgeMat.opacity = 0.28 * effectiveIntensity;
      bassBridgeMat.opacity = 0.34 * effectiveIntensity;
      pinMat.opacity = 0.68 * effectiveIntensity;
      particleMat.opacity = 0.24 * effectiveIntensity;

      // Update expanding 3D acoustic ripple rings
      for (let i = 0; i < rippleRings.length; i++) {
        const ring = rippleRings[i];
        if (!ring.active) continue;
        ring.age += dt;
        const p = ring.age / ring.maxAge;
        if (p >= 1) {
          ring.active = false;
          ring.line.visible = false;
          ring.material.opacity = 0;
        } else {
          const eased = 1 - Math.pow(1 - p, 3);
          ring.line.scale.setScalar(0.2 + eased * 4.4);
          ring.material.opacity = Math.sin(p * Math.PI) * 0.34 * effectiveIntensity;
        }
      }

      // Gentle drift for ambient stage motes
      const pAttr = particleGeo.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const pArr = pAttr.array as Float32Array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        pArr[i * 3 + 1] += Math.sin(elapsed * 0.28 + particleSeeds[i]) * 0.0014;
      }
      pAttr.needsUpdate = true;

      renderer.render(scene, camera);
    }

    function animate() {
      if (!isTabActive) {
        rafId = 0;
        return;
      }
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      renderFrame(clock.elapsedTime, dt);
    }

    function startIfReady() {
      if (prefersReducedMotion) {
        renderFrame(0, 0);
        return;
      }
      if (isTabActive && rafId === 0) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(animate);
      }
    }

    function handleVisibility() {
      isTabActive = document.visibilityState === "visible";
      if (isTabActive) startIfReady();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibility);

    startIfReady();

    return () => {
      triggerRippleRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("visibilitychange", handleVisibility);

      for (const s of strings) {
        s.geometry.dispose();
        s.material.dispose();
      }
      trebleBridgeGeo.dispose();
      trebleBridgeMat.dispose();
      bassBridgeGeo.dispose();
      bassBridgeMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      sharedRingGeo.dispose();
      for (const r of rippleRings) {
        r.material.dispose();
      }
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
