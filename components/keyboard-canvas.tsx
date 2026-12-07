"use client";

import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  Scene,
  SpotLight,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/*
  A full 88-key keyboard seen from the player's seat.

  One white key is one unit wide. Keys hinge at the back (z = 0) and run
  toward the viewer (+z). The fallboard stands at z = 0; its reflection is a
  mirrored copy of the keys behind a dark, partly transparent sheet, which
  costs nothing extra to light or animate.
*/

const WHITE_LENGTH = 6.2;
const BLACK_LENGTH = 3.9;
const WHITE_DIP = 0.066; // radians of travel at the hinge
const BLACK_DIP = 0.095;
const FELT_BASE = 0.54; // height of the fallboard's lower edge
const FIRST_MIDI = 21; // A0
const LAST_MIDI = 108; // C8

// Where each black key sits relative to the gap between its neighbours.
const BLACK_OFFSET: Record<number, number> = {
  1: -0.12,
  3: 0.12,
  6: -0.16,
  8: 0,
  10: 0.16,
};

// Opening bars of Bach's Prelude in C major, BWV 846. Each bar is one
// five-note chord, broken the same way twice.
const PRELUDE: number[][] = [
  [60, 64, 67, 72, 76],
  [60, 62, 69, 74, 77],
  [59, 62, 67, 74, 77],
  [60, 64, 67, 72, 76],
  [60, 64, 69, 76, 81],
  [60, 62, 66, 69, 74],
  [59, 62, 67, 74, 79],
  [59, 60, 64, 67, 72],
  [57, 60, 64, 67, 72],
];
const SIXTEENTH = 0.2; // seconds

type Key = {
  midi: number;
  x: number;
  black: boolean;
  slot: number; // index inside its instanced mesh
  position: number; // current travel, 0 (up) to 1 (down)
  from: number; // a scheduled press starts here ...
  until: number; // ... and ends here
  level: number; // how far that press goes
};

type NoteEvent = { time: number; midi: number; length: number };

function buildKeys(): Key[] {
  const keys: Key[] = [];
  let whiteCount = 0;
  let blackCount = 0;

  for (let midi = FIRST_MIDI; midi <= LAST_MIDI; midi++) {
    const pitchClass = midi % 12;
    const black = pitchClass in BLACK_OFFSET;

    keys.push({
      midi,
      // A black key sits over the gap before the next white key.
      x: black ? whiteCount - 0.5 + BLACK_OFFSET[pitchClass] : whiteCount,
      black,
      slot: black ? blackCount : whiteCount,
      position: 0,
      from: 0,
      until: 0,
      level: 0,
    });

    if (black) blackCount += 1;
    else whiteCount += 1;
  }

  // Centre the keyboard on the origin.
  const shift = (whiteCount - 1) / 2;
  for (const key of keys) key.x -= shift;

  return keys;
}

function buildPrelude(): { events: NoteEvent[]; length: number } {
  const events: NoteEvent[] = [];

  PRELUDE.forEach((bar, barIndex) => {
    for (let half = 0; half < 2; half++) {
      const start = (barIndex * 16 + half * 8) * SIXTEENTH;
      // The two lowest notes are held under the rest of the figure.
      events.push({ time: start, midi: bar[0], length: 7.5 * SIXTEENTH });
      events.push({
        time: start + SIXTEENTH,
        midi: bar[1],
        length: 6.5 * SIXTEENTH,
      });
      [bar[2], bar[3], bar[4], bar[2], bar[3], bar[4]].forEach((midi, i) => {
        events.push({
          time: start + (2 + i) * SIXTEENTH,
          midi,
          length: 0.9 * SIXTEENTH,
        });
      });
    }
  });

  return { events, length: PRELUDE.length * 16 * SIXTEENTH + 2.4 };
}

export default function KeyboardCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Without WebGL the hero simply ends on the felt line.
      container.classList.add("is-failed");
      return;
    }

    const isCompactViewport = window.innerWidth < 768;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isCompactViewport ? 1.5 : 2)
    );
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(20, 1, 1, 200);

    // Keys ---------------------------------------------------------------

    const keys = buildKeys();
    const whiteKeys = keys.filter((key) => !key.black);
    const blackKeys = keys.filter((key) => key.black);
    const keyByMidi = new Map(keys.map((key) => [key.midi, key]));

    const whiteGeometry = new RoundedBoxGeometry(
      0.935,
      1,
      WHITE_LENGTH,
      4,
      0.052
    );
    whiteGeometry.translate(0, -0.5, WHITE_LENGTH / 2);

    // Black keys narrow toward the top and slope back at the front.
    const blackGeometry = new RoundedBoxGeometry(
      0.58,
      1,
      BLACK_LENGTH,
      4,
      0.068
    );
    const blackPositions = blackGeometry.attributes.position;
    for (let i = 0; i < blackPositions.count; i++) {
      const rise = blackPositions.getY(i) + 0.5;
      blackPositions.setX(i, blackPositions.getX(i) * (1 - 0.2 * rise));
      const z = blackPositions.getZ(i);
      if (z > 0) blackPositions.setZ(i, z - 0.34 * rise);
    }
    blackGeometry.translate(0, 0, BLACK_LENGTH / 2 + 0.04);
    blackGeometry.computeVertexNormals();

    const ivoryMaterial = new MeshStandardMaterial({
      color: 0xe8e1d0,
      roughness: 0.5,
    });
    const ebonyMaterial = new MeshStandardMaterial({
      color: 0x0b0b0c,
      roughness: 0.26,
    });
    const lacquerMaterial = new MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.3,
    });
    const feltMaterial = new MeshStandardMaterial({
      color: 0xb5231c,
      roughness: 1,
      emissive: 0x4a0d09,
    });
    const bedMaterial = new MeshBasicMaterial({ color: 0x020202 });

    const whiteMesh = new InstancedMesh(
      whiteGeometry,
      ivoryMaterial,
      whiteKeys.length
    );
    const blackMesh = new InstancedMesh(
      blackGeometry,
      ebonyMaterial,
      blackKeys.length
    );
    for (const mesh of [whiteMesh, blackMesh]) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      scene.add(mesh);
    }

    // Reflection: the same instances, flipped through the fallboard plane.
    const reflection = new Group();
    reflection.scale.z = -1;
    const whiteMirror = new InstancedMesh(
      whiteGeometry,
      ivoryMaterial,
      whiteKeys.length
    );
    const blackMirror = new InstancedMesh(
      blackGeometry,
      ebonyMaterial,
      blackKeys.length
    );
    whiteMirror.instanceMatrix = whiteMesh.instanceMatrix;
    blackMirror.instanceMatrix = blackMesh.instanceMatrix;
    whiteMirror.frustumCulled = false;
    blackMirror.frustumCulled = false;
    reflection.add(whiteMirror, blackMirror);
    scene.add(reflection);

    // The fallboard itself: opaque lacquer at the top, clearing toward the
    // keys so the reflection shows through near the felt.
    const sheetCanvas = document.createElement("canvas");
    sheetCanvas.width = 4;
    sheetCanvas.height = 128;
    const sheetContext = sheetCanvas.getContext("2d");
    if (sheetContext) {
      const gradient = sheetContext.createLinearGradient(0, 128, 0, 0);
      gradient.addColorStop(0, "rgb(140,140,140)");
      gradient.addColorStop(0.2, "rgb(205,205,205)");
      gradient.addColorStop(0.42, "rgb(255,255,255)");
      gradient.addColorStop(1, "rgb(255,255,255)");
      sheetContext.fillStyle = gradient;
      sheetContext.fillRect(0, 0, 4, 128);
    }
    const sheetTexture = new CanvasTexture(sheetCanvas);
    const sheetGeometry = new PlaneGeometry(80, 9);
    const sheetMaterial = new MeshBasicMaterial({
      color: 0x0a0a0b,
      alphaMap: sheetTexture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    const sheet = new Mesh(sheetGeometry, sheetMaterial);
    sheet.position.set(0, FELT_BASE + 4.5, 0);
    sheet.renderOrder = 2;
    scene.add(sheet);

    // The felt runs along the fallboard's lower edge, just clear of the
    // black keys, which carry on underneath it.
    const feltGeometry = new BoxGeometry(80, 0.42, 0.46);
    const felt = new Mesh(feltGeometry, feltMaterial);
    felt.position.set(0, FELT_BASE + 0.21, 0.1);
    felt.receiveShadow = true;
    felt.renderOrder = 3;
    scene.add(felt);

    // Case: the rail in front of the keys, the blocks at either end, and a
    // dark bed so the gaps between keys read as shadow.
    const railGeometry = new BoxGeometry(80, 1.8, 1.5);
    const rail = new Mesh(railGeometry, lacquerMaterial);
    rail.position.set(0, -1.28, WHITE_LENGTH + 0.86);
    rail.receiveShadow = true;
    scene.add(rail);

    const blockGeometry = new BoxGeometry(14, 3, WHITE_LENGTH + 1.9);
    const blockCentreX = whiteKeys.length / 2 + 0.1 + 7;
    const leftBlock = new Mesh(blockGeometry, lacquerMaterial);
    leftBlock.position.set(-blockCentreX, -0.7, (WHITE_LENGTH + 1.5) / 2);
    const rightBlock = new Mesh(blockGeometry, lacquerMaterial);
    rightBlock.position.set(blockCentreX, -0.7, (WHITE_LENGTH + 1.5) / 2);
    leftBlock.receiveShadow = true;
    rightBlock.receiveShadow = true;
    scene.add(leftBlock, rightBlock);

    const bedGeometry = new PlaneGeometry(80, 16);
    const bed = new Mesh(bedGeometry, bedMaterial);
    bed.rotation.x = -Math.PI / 2;
    bed.position.set(0, -0.98, 0);
    scene.add(bed);

    // Light ----------------------------------------------------------------

    scene.add(new HemisphereLight(0xc4cee0, 0x000000, 0.3));

    const fill = new DirectionalLight(0xa9b8d4, 0.36);
    fill.position.set(-14, 16, 18);
    scene.add(fill);

    // Dedicated overhead key light with a tight 4:1 orthographic shadow frustum
    // fitted strictly to the 88-key span so shadows stay crisp and acne-free
    // while scaling down cleanly for mobile phone GPUs.
    const maxTex = renderer.capabilities.maxTextureSize || 2048;
    const shadowW = Math.min(isCompactViewport ? 2048 : 4096, maxTex);
    const shadowH = Math.min(isCompactViewport ? 512 : 1024, maxTex);
    const shadowKey = new DirectionalLight(0xffe9cc, 1.05);
    shadowKey.position.set(-4, 15, 9.5);
    shadowKey.target.position.set(0, 0, 2.8);
    shadowKey.castShadow = true;
    shadowKey.shadow.mapSize.set(shadowW, shadowH);
    shadowKey.shadow.camera.left = -27;
    shadowKey.shadow.camera.right = 27;
    shadowKey.shadow.camera.top = 6;
    shadowKey.shadow.camera.bottom = -6;
    shadowKey.shadow.camera.near = 4;
    shadowKey.shadow.camera.far = 32;
    shadowKey.shadow.bias = -0.00015;
    shadowKey.shadow.normalBias = 0.04;
    scene.add(shadowKey, shadowKey.target);

    // One warm lamp over the keys. It follows the pointer, or the phantom
    // hands when nobody is touching the keyboard.
    const lamp = new SpotLight(0xffe9cc, 2.45);
    lamp.decay = 0;
    lamp.penumbra = 1;
    lamp.castShadow = false;
    scene.add(lamp, lamp.target);

    // Framing -----------------------------------------------------------------

    const view = { width: 52, centreX: 0, distance: 60, targetZ: 1.25 };
    const ELEVATION = MathUtils.degToRad(50);
    const probe = new Vector3();

    function aimCamera(sway: number) {
      camera.position.set(
        view.centreX + sway,
        Math.sin(ELEVATION) * view.distance,
        view.targetZ + Math.cos(ELEVATION) * view.distance
      );
      camera.lookAt(view.centreX, 0, view.targetZ);
    }

    function fit() {
      const width = container!.clientWidth || 1;
      const height = container!.clientHeight || 1;
      const aspect = width / height;

      // Narrow screens show a couple of octaves; wide ones the whole range.
      view.width = Math.min(52.6, 10.5 * aspect);
      view.distance = view.width * 1.5;
      view.centreX = MathUtils.lerp(
        2.9,
        0,
        MathUtils.smoothstep(view.width, 16, 50)
      );

      camera.aspect = aspect;
      camera.fov = MathUtils.radToDeg(
        2 * Math.atan(view.width / (2 * view.distance * aspect))
      );
      camera.updateProjectionMatrix();

      // Perspective changes with the framing, so find the aim point that
      // keeps the front edge of the keys the same distance from the bottom.
      let near = -4;
      let far = 9;
      for (let i = 0; i < 14; i++) {
        view.targetZ = (near + far) / 2;
        aimCamera(0);
        camera.updateMatrixWorld();
        probe.set(view.centreX, 0, WHITE_LENGTH).project(camera);
        if (probe.y < -0.74) near = view.targetZ;
        else far = view.targetZ;
      }

      lamp.angle = Math.atan(
        MathUtils.clamp(view.width * 0.36, 8, 18) / 17
      );

      renderer.setSize(width, height, false);
    }

    // Motion ------------------------------------------------------------------

    const matrix = new Matrix4();
    const rotation = new Quaternion();
    const place = new Vector3();
    const unitScale = new Vector3(1, 1, 1);
    const hingeAxis = new Vector3(1, 0, 0);

    function writeKey(key: Key) {
      rotation.setFromAxisAngle(
        hingeAxis,
        key.position * (key.black ? BLACK_DIP : WHITE_DIP)
      );
      place.set(key.x, 0, 0);
      matrix.compose(place, rotation, unitScale);
      (key.black ? blackMesh : whiteMesh).setMatrixAt(key.slot, matrix);
    }

    for (const key of keys) writeKey(key);

    const prelude = buildPrelude();
    const raycaster = new Raycaster();
    const pointerNdc = new Vector2();
    const keyPlane = new Plane(new Vector3(0, 1, 0), 0);
    const planeHit = new Vector3();

    const pointer = {
      inside: false,
      moved: false,
      clientX: 0,
      clientY: 0,
      worldX: 0,
      lastSeen: -10,
      hovered: null as Key | null,
    };
    const drift = { target: 0, current: 0 };
    let lampX = 0;
    let handX = 0;
    let preludeClock = -2.4; // negative: waiting to begin
    let elapsed = 0;
    let lastFrame = 0;
    let frame = 0;
    let inView = true;
    let firstFrameDone = false;

    function press(key: Key, from: number, length: number, level: number) {
      key.from = from;
      key.until = from + length;
      key.level = level;
    }

    function readPointer() {
      pointer.moved = false;
      const box = canvas.getBoundingClientRect();
      pointerNdc.set(
        ((pointer.clientX - box.left) / box.width) * 2 - 1,
        -((pointer.clientY - box.top) / box.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNdc, camera);

      const hit = raycaster.intersectObjects([whiteMesh, blackMesh], false)[0];
      pointer.hovered =
        hit && hit.instanceId !== undefined
          ? (hit.object === blackMesh ? blackKeys : whiteKeys)[hit.instanceId]
          : null;

      if (raycaster.ray.intersectPlane(keyPlane, planeHit)) {
        pointer.worldX = planeHit.x;
      }
    }

    function render(now: number) {
      const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      elapsed += dt;

      if (pointer.inside && pointer.moved) readPointer();
      if (pointer.inside) pointer.lastSeen = elapsed;

      // Phantom hands play only while the keyboard is left alone.
      const idle = elapsed - pointer.lastSeen > 1.8;
      if (!reducedMotion && idle) {
        const before = preludeClock;
        preludeClock += dt;
        if (preludeClock >= prelude.length) preludeClock -= prelude.length;

        for (const event of prelude.events) {
          const due =
            before <= preludeClock
              ? event.time > before && event.time <= preludeClock
              : event.time > before || event.time <= preludeClock;
          if (!due) continue;

          const key = keyByMidi.get(event.midi);
          if (!key) continue;
          press(key, elapsed, event.length, 0.82);
          handX += (key.x - handX) * 0.3;
        }
      }

      let moving = false;
      let whiteDirty = false;
      let blackDirty = false;

      for (const key of keys) {
        let goal =
          elapsed >= key.from && elapsed < key.until ? key.level : 0;
        if (pointer.hovered === key) goal = 1;

        const gap = goal - key.position;
        if (Math.abs(gap) < 0.0005) continue;

        // Keys go down faster than they come back up.
        const rate = gap > 0 ? 30 : 11;
        key.position += gap * (1 - Math.exp(-dt * rate));
        writeKey(key);
        moving = true;
        if (key.black) blackDirty = true;
        else whiteDirty = true;
      }

      if (whiteDirty) whiteMesh.instanceMatrix.needsUpdate = true;
      if (blackDirty) blackMesh.instanceMatrix.needsUpdate = true;

      const lampGoal = pointer.inside
        ? MathUtils.clamp(pointer.worldX, -26, 26)
        : view.centreX + (handX - view.centreX) * 0.75;
      lampX += (lampGoal - lampX) * (1 - Math.exp(-dt * 3.2));
      lamp.position.set(lampX, 14, 9.5);
      lamp.target.position.set(lampX, 0, 2.8);

      drift.current +=
        (drift.target - drift.current) * (1 - Math.exp(-dt * 2.6));
      const sway = reducedMotion ? 0 : drift.current * view.width * 0.035;
      aimCamera(sway);

      renderer.render(scene, camera);

      if (!firstFrameDone) {
        firstFrameDone = true;
        container!.classList.add("is-ready");
      }

      return moving;
    }

    function loop(now: number) {
      const moving = render(now);
      const settled =
        Math.abs(drift.target - drift.current) < 0.002 && !moving;

      // With reduced motion there is nothing to animate once keys settle.
      if (!inView || document.hidden || (reducedMotion && settled)) {
        frame = 0;
        lastFrame = 0;
        return;
      }
      frame = requestAnimationFrame(loop);
    }

    function wake() {
      if (!frame && inView && !document.hidden) {
        frame = requestAnimationFrame(loop);
      }
    }

    // Opening gesture: one soft sweep up the keyboard.
    if (!reducedMotion) {
      keys.forEach((key, index) => {
        press(key, 0.9 + index * 0.0115, 0.13, 0.5);
      });
    }

    // Events ------------------------------------------------------------------

    function onPointerMove(event: PointerEvent) {
      pointer.inside = true;
      pointer.moved = true;
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
      wake();
    }

    function onPointerLeave() {
      pointer.inside = false;
      pointer.hovered = null;
      wake();
    }

    function onWindowPointerMove(event: PointerEvent) {
      drift.target = (event.clientX / window.innerWidth) * 2 - 1;
      wake();
    }

    canvas.addEventListener("pointerdown", onPointerMove, { passive: true });
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("pointerup", (event) => {
      if (event.pointerType !== "mouse") onPointerLeave();
    });
    canvas.addEventListener("pointercancel", onPointerLeave, {
      passive: true,
    });
    window.addEventListener("pointermove", onWindowPointerMove, {
      passive: true,
    });
    document.addEventListener("visibilitychange", wake);

    const resizeObserver = new ResizeObserver(() => {
      fit();
      wake();
    });
    resizeObserver.observe(container);

    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      wake();
    });
    viewObserver.observe(container);

    fit();
    wake();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onWindowPointerMove);
      document.removeEventListener("visibilitychange", wake);

      for (const geometry of [
        whiteGeometry,
        blackGeometry,
        sheetGeometry,
        feltGeometry,
        railGeometry,
        blockGeometry,
        bedGeometry,
      ]) {
        geometry.dispose();
      }
      for (const material of [
        ivoryMaterial,
        ebonyMaterial,
        lacquerMaterial,
        feltMaterial,
        bedMaterial,
        sheetMaterial,
      ]) {
        material.dispose();
      }
      sheetTexture.dispose();
      shadowKey.shadow.map?.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="keyboard-band relative w-full touch-pan-y"
    />
  );
}
