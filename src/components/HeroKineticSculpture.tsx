import React, { useEffect, useRef } from 'react';
import { MotionValue } from 'framer-motion';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

interface HeroKineticSculptureProps {
  scrollProgress: MotionValue<number>;
  activeLayer: number | null; // 0 = Ciberseguridad (Top), 1 = Cloud (Middle), 2 = Redes (Bottom)
}

/**
 * Arquitectura 3D "El Núcleo Blindado" con mapeo exacto de frustum por viewport:
 * Calcula en tiempo real el ancho y alto visibles de cámara para ubicar el modelo
 * estrictamente dentro de su zona segura (derecha en Acto 1, izquierda en Acto 2,
 * superior en mobile/tablet), garantizando CERO superposición con textos o tarjetas
 * en cualquier resolución (360px a 2560px+).
 */
export const HeroKineticSculpture: React.FC<HeroKineticSculptureProps> = ({
  scrollProgress,
  activeLayer,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeLayerRef = useRef<number | null>(activeLayer);

  useEffect(() => {
    activeLayerRef.current = activeLayer;
  }, [activeLayer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      30,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.15, 9.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Physical Studio Environment Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Sculptural Studio Lighting (tuned for crisp edge definition against #FAFBFD)
    const ambientLight = new THREE.AmbientLight(0xf1f5f9, 0.72);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(5, 9, 6);
    scene.add(keyLight);

    const coolSideLight = new THREE.DirectionalLight(0x93c5fd, 1.4);
    coolSideLight.position.set(-6, 3, 2);
    scene.add(coolSideLight);

    const cobaltRim = new THREE.DirectionalLight(0x0057e1, 2.1);
    cobaltRim.position.set(-4, -3, -5);
    scene.add(cobaltRim);

    // Root stage container (positioned in viewport-safe world space)
    const stageAnchor = new THREE.Group();
    scene.add(stageAnchor);

    // Inner rotated isometric assembly
    const assembly = new THREE.Group();
    stageAnchor.add(assembly);

    const disposables: Array<{ dispose: () => void }> = [];

    // Soft Grounded Contact Shadow Plane (locked 1:1 beneath stageAnchor!)
    const createShadowTexture = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
        g.addColorStop(0, 'rgba(11, 20, 79, 0.22)');
        g.addColorStop(0.5, 'rgba(11, 20, 79, 0.08)');
        g.addColorStop(1, 'rgba(11, 20, 79, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
      }
      return new THREE.CanvasTexture(c);
    };
    const shadowTex = createShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.4, 1.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -1.35, -0.4);
    stageAnchor.add(shadowPlane);
    disposables.push(shadowTex, shadowGeo, shadowMat);

    // --- Refined High-Contrast Architectural Materials ---
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xeef3fb,
      roughness: 0.16,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xc5d5eb,
      roughness: 0.24,
      metalness: 0.78,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const darkSlateSocketMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.5,
    });

    const coreCobaltMat = new THREE.MeshPhysicalMaterial({
      color: 0x0057e1,
      emissive: 0x002f99,
      emissiveIntensity: 0.38,
      roughness: 0.14,
      metalness: 0.32,
      clearcoat: 1.0,
    });

    // Crisp Native-MSAA Optical Sapphire Glass (avoids blurry low-res transmission FBO downsample)
    const sapphireShieldMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d5be0,
      emissive: 0x002680,
      emissiveIntensity: 0.22,
      roughness: 0.05,
      metalness: 0.12,
      transparent: true,
      opacity: 0.44,
      reflectivity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      iridescence: 0.35,
      depthWrite: false,
    });

    const fiberLineMat = new THREE.MeshBasicMaterial({
      color: 0x0057e1,
      transparent: true,
      opacity: 0.5,
    });

    const pulsePacketMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
    });

    disposables.push(
      porcelainMat,
      titaniumMat,
      darkSlateSocketMat,
      coreCobaltMat,
      sapphireShieldMat,
      fiberLineMat,
      pulsePacketMat
    );

    // =========================================================================
    // STRATUM 2 (BOTTOM): REDES, CONECTIVIDAD & NOC 24×7
    // =========================================================================
    const networkStratum = new THREE.Group();
    assembly.add(networkStratum);

    const baseSlabGeo = new RoundedBoxGeometry(2.24, 0.12, 2.24, 5, 0.042);
    const baseSlab = new THREE.Mesh(baseSlabGeo, porcelainMat);
    networkStratum.add(baseSlab);

    const subBaseGeo = new RoundedBoxGeometry(2.08, 0.06, 2.08, 4, 0.025);
    const subBase = new THREE.Mesh(subBaseGeo, titaniumMat);
    subBase.position.y = -0.072;
    networkStratum.add(subBase);
    disposables.push(baseSlabGeo, subBaseGeo);

    const spacing = 0.58;
    const traceGeoX = new THREE.BoxGeometry(1.78, 0.012, 0.022);
    const traceGeoZ = new THREE.BoxGeometry(0.022, 0.012, 1.78);
    disposables.push(traceGeoX, traceGeoZ);

    [-spacing, 0, spacing].forEach((offset) => {
      const tx = new THREE.Mesh(traceGeoX, fiberLineMat);
      tx.position.set(0, 0.064, offset);
      networkStratum.add(tx);

      const tz = new THREE.Mesh(traceGeoZ, fiberLineMat);
      tz.position.set(offset, 0.064, 0);
      networkStratum.add(tz);
    });

    const packetGeo = new RoundedBoxGeometry(0.13, 0.02, 0.04, 2, 0.01);
    disposables.push(packetGeo);

    interface NetPacket {
      mesh: THREE.Mesh;
      axis: 'x' | 'z';
      lane: number;
      speed: number;
      phase: number;
    }
    const netPackets: NetPacket[] = [];
    const lanes = [-spacing, 0, spacing];
    for (let i = 0; i < 6; i++) {
      const axis = i % 2 === 0 ? 'x' : 'z';
      const pMesh = new THREE.Mesh(packetGeo, pulsePacketMat);
      if (axis === 'z') pMesh.rotation.y = Math.PI / 2;
      pMesh.position.y = 0.072;
      networkStratum.add(pMesh);
      netPackets.push({
        mesh: pMesh,
        axis,
        lane: lanes[i % 3],
        speed: 0.65 + (i % 3) * 0.2,
        phase: i * 0.35,
      });
    }

    // =========================================================================
    // STRATUM 1 (MIDDLE): LEVECS CLOUD & INFRAESTRUCTURA (3×3 Compute Core)
    // =========================================================================
    const cloudStratum = new THREE.Group();
    assembly.add(cloudStratum);

    const socketGeo = new RoundedBoxGeometry(0.42, 0.024, 0.42, 3, 0.01);
    disposables.push(socketGeo);

    interface ComputeTower {
      mesh: THREE.Mesh;
      baseHeight: number;
      phaseOffset: number;
    }
    const computeTowers: ComputeTower[] = [];

    for (let gx = -1; gx <= 1; gx++) {
      for (let gz = -1; gz <= 1; gz++) {
        const isCore = gx === 0 && gz === 0;
        const isCardinal = Math.abs(gx) + Math.abs(gz) === 1;

        const height = isCore ? 0.88 : isCardinal ? 0.6 : 0.42;
        const width = isCore ? 0.46 : 0.4;

        // Subtle dark slate mounting socket for crisp architectural contrast
        const socket = new THREE.Mesh(socketGeo, darkSlateSocketMat);
        socket.position.set(gx * spacing, 0.01, gz * spacing);
        cloudStratum.add(socket);

        const towerGeo = new RoundedBoxGeometry(width, height, width, 5, 0.05);
        disposables.push(towerGeo);

        const mat = isCore ? coreCobaltMat : isCardinal ? porcelainMat : titaniumMat;
        const towerMesh = new THREE.Mesh(towerGeo, mat);
        towerMesh.position.set(gx * spacing, height / 2 + 0.02, gz * spacing);

        if (isCore) {
          const capGeo = new RoundedBoxGeometry(0.3, 0.028, 0.3, 3, 0.01);
          const capMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd });
          const cap = new THREE.Mesh(capGeo, capMat);
          cap.position.y = height / 2 + 0.012;
          towerMesh.add(cap);
          disposables.push(capGeo, capMat);
        }

        cloudStratum.add(towerMesh);
        computeTowers.push({
          mesh: towerMesh,
          baseHeight: height,
          phaseOffset: (gx + 1) * 0.85 + (gz + 1) * 0.65,
        });
      }
    }

    // =========================================================================
    // STRATUM 0 (TOP): CIBERSEGURIDAD MSSP 360° (Refractive Sapphire Shield)
    // =========================================================================
    const shieldStratum = new THREE.Group();
    assembly.add(shieldStratum);

    const shieldPlateGeo = new RoundedBoxGeometry(2.3, 0.1, 2.3, 6, 0.044);
    const shieldPlate = new THREE.Mesh(shieldPlateGeo, sapphireShieldMat);
    shieldStratum.add(shieldPlate);
    disposables.push(shieldPlateGeo);

    const frameBarLong = new RoundedBoxGeometry(2.36, 0.042, 0.042, 3, 0.014);
    const frameBarLat = new RoundedBoxGeometry(0.042, 0.042, 2.36, 3, 0.014);
    disposables.push(frameBarLong, frameBarLat);

    [-1.16, 1.16].forEach((pos) => {
      const barA = new THREE.Mesh(frameBarLong, titaniumMat);
      barA.position.set(0, 0, pos);
      shieldStratum.add(barA);

      const barB = new THREE.Mesh(frameBarLat, titaniumMat);
      barB.position.set(pos, 0, 0);
      shieldStratum.add(barB);
    });

    const lensRingGeo = new THREE.TorusGeometry(0.68, 0.015, 24, 120);
    const lensRing = new THREE.Mesh(lensRingGeo, titaniumMat);
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.y = 0.058;
    shieldStratum.add(lensRing);
    disposables.push(lensRingGeo);

    // Threat Neutralization Spark & Calm Blue Shield Ripple
    const anomalyGeo = new THREE.SphereGeometry(0.04, 20, 20);
    const anomalyMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0,
    });
    const anomalySpark = new THREE.Mesh(anomalyGeo, anomalyMat);
    shieldStratum.add(anomalySpark);

    const rippleGeo = new THREE.RingGeometry(0.048, 0.082, 48);
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    });
    const shieldRipple = new THREE.Mesh(rippleGeo, rippleMat);
    shieldRipple.rotation.x = -Math.PI / 2;
    shieldRipple.position.y = 0.062;
    shieldStratum.add(shieldRipple);
    disposables.push(anomalyGeo, anomalyMat, rippleGeo, rippleMat);

    // Vertical alignment laser connecting the 3 strata when exploded
    const axisGeo = new THREE.CylinderGeometry(0.007, 0.007, 2.05, 12);
    const axisMat = new THREE.MeshBasicMaterial({
      color: 0x0057e1,
      transparent: true,
      opacity: 0,
    });
    const verticalAxis = new THREE.Mesh(axisGeo, axisMat);
    assembly.add(verticalAxis);
    disposables.push(axisGeo, axisMat);

    // Pointer Interaction (subtle & bounded so it never invades text columns)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.targetY = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Exact Viewport Frustum Metrics (recomputed on every resize)
    let viewportMetrics = {
      isDesktop: true,
      visibleWidth: 8,
      visibleHeight: 5,
    };

    const updateViewportMetrics = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const visH = 2 * Math.tan(vFov / 2) * camera.position.z;
      const visW = visH * camera.aspect;

      viewportMetrics = {
        isDesktop: w >= 1024,
        visibleWidth: visW,
        visibleHeight: visH,
      };
    };

    updateViewportMetrics();
    const resizeObserver = new ResizeObserver(updateViewportMetrics);
    resizeObserver.observe(container);

    const layerScales = [1, 1, 1];
    let rafId = 0;
    let smoothedScroll = 0;
    const clock = new THREE.Clock();

    const cycleDuration = 3.5;
    let lastCycleIndex = -1;
    let impactX = 0.32;
    let impactZ = 0.24;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const rawScroll = THREE.MathUtils.clamp(scrollProgress.get(), 0, 1);
      smoothedScroll += (rawScroll - smoothedScroll) * 0.08;

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      // 3-Beat Non-Overlapping Timeline:
      // 0.00 -> 0.20: Act 1 text fades out while 3D stays securely in right safe zone.
      // 0.20 -> 0.56: Open-stage glide from right (74% screen) to left (26% screen) + explode strata.
      // 0.56 -> 1.00: Holds cleanly in left safe zone while Act 2 callouts live in right safe zone.
      const glideMix = THREE.MathUtils.smoothstep(smoothedScroll, 0.2, 0.56);
      const explodeMix = THREE.MathUtils.smoothstep(smoothedScroll, 0.22, 0.6);

      const { isDesktop, visibleWidth, visibleHeight } = viewportMetrics;

      // Approximate unscaled half-radius of rotated diamond assembly (~1.72 world units)
      const modelRadiusX = 1.78;
      const modelExplodedHalfH = 1.48;

      if (isDesktop) {
        // Desktop Safe Zones (leaving bottom 13% clear for integrated Partner Marquee in Act 2):
        // Act 1 center at 74.5% of screen width (+0.245 * visW)
        // Act 2 center at 26.5% of screen width (-0.235 * visW), shifted slightly up (+0.045 * visH)
        const act1WorldX = 0.245 * visibleWidth;
        const act2WorldX = -0.235 * visibleWidth;

        const maxScaleAct1 = Math.min(
          0.94,
          (visibleWidth * 0.195) / modelRadiusX,
          (visibleHeight * 0.33) / 1.25
        );
        const maxScaleAct2 = Math.min(
          0.8,
          (visibleWidth * 0.18) / modelRadiusX,
          (visibleHeight * 0.275) / modelExplodedHalfH
        );

        stageAnchor.position.x =
          THREE.MathUtils.lerp(act1WorldX, act2WorldX, glideMix) + pointer.x * 0.055;
        stageAnchor.position.y =
          THREE.MathUtils.lerp(-0.02, 0.045 * visibleHeight, explodeMix) +
          Math.sin(t * 0.85) * 0.028 -
          pointer.y * 0.045;

        const s = THREE.MathUtils.lerp(maxScaleAct1, maxScaleAct2, explodeMix);
        stageAnchor.scale.setScalar(s);
      } else {
        // Mobile & Tablet Safe Zone:
        // Strictly occupies upper band (center at 25.5% from top = +0.245 * visH)
        // leaving lower half for cards + integrated bottom partner marquee
        const mobileWorldY = 0.245 * visibleHeight;
        const maxMobileScale = Math.min(
          0.56,
          (visibleWidth * 0.32) / modelRadiusX,
          (visibleHeight * 0.135) / (1.05 + explodeMix * 0.35)
        );

        stageAnchor.position.x = pointer.x * 0.035;
        stageAnchor.position.y = mobileWorldY + Math.sin(t * 0.85) * 0.018;
        stageAnchor.scale.setScalar(maxMobileScale);
      }

      // Isometric Three-Quarter Rotation inside stageAnchor
      assembly.rotation.x = 0.46 + pointer.y * 0.09 - explodeMix * 0.07;
      assembly.rotation.y =
        -0.78 + Math.sin(t * 0.26) * 0.11 + pointer.x * 0.18 + glideMix * 0.24;

      // Vertical Separation of the 3 Strata
      networkStratum.position.y = THREE.MathUtils.lerp(-0.44, -1.04, explodeMix);
      cloudStratum.position.y = THREE.MathUtils.lerp(-0.36, -0.2, explodeMix);
      shieldStratum.position.y = THREE.MathUtils.lerp(0.62, 1.04, explodeMix);

      axisMat.opacity = explodeMix * 0.26;
      shadowMat.opacity = THREE.MathUtils.lerp(0.78, 0.42, explodeMix);

      // Interactive Highlight when hovering callouts in Act 2
      const highlighted = activeLayerRef.current;
      const targets = [
        highlighted === 0 ? 1.065 : highlighted !== null ? 0.96 : 1,
        highlighted === 1 ? 1.065 : highlighted !== null ? 0.96 : 1,
        highlighted === 2 ? 1.065 : highlighted !== null ? 0.96 : 1,
      ];
      for (let i = 0; i < 3; i++) {
        layerScales[i] += (targets[i] - layerScales[i]) * 0.11;
      }
      shieldStratum.scale.setScalar(layerScales[0]);
      cloudStratum.scale.setScalar(layerScales[1]);
      networkStratum.scale.setScalar(layerScales[2]);

      // 1. Calm Harmonic Uptime Pulse on 3×3 Cloud Towers
      computeTowers.forEach((tw) => {
        const wave = Math.sin(t * 1.55 + tw.phaseOffset) * 0.028;
        tw.mesh.position.y = tw.baseHeight / 2 + 0.02 + wave;
      });

      // 2. Network Fiber Packets
      netPackets.forEach((pkt) => {
        const u = ((t * pkt.speed + pkt.phase) % 2) - 1;
        const coord = u * 0.86;
        if (pkt.axis === 'x') {
          pkt.mesh.position.set(coord, 0.072, pkt.lane);
        } else {
          pkt.mesh.position.set(pkt.lane, 0.072, coord);
        }
      });

      // 3. Threat Neutralization on the Sapphire Glass Shield
      const cycleIndex = Math.floor(t / cycleDuration);
      if (cycleIndex !== lastCycleIndex) {
        lastCycleIndex = cycleIndex;
        const angles = [0.4, 1.9, 3.5, 5.1];
        const ang = angles[cycleIndex % angles.length];
        impactX = Math.cos(ang) * 0.52;
        impactZ = Math.sin(ang) * 0.52;
      }
      const cycleProgress = (t % cycleDuration) / cycleDuration;

      if (cycleProgress < 0.34) {
        const p = cycleProgress / 0.34;
        anomalySpark.position.set(
          impactX + (1 - p) * 0.32,
          0.9 * (1 - p) + 0.075,
          impactZ + (1 - p) * 0.22
        );
        anomalyMat.opacity = Math.sin(p * Math.PI) * 0.9;
        rippleMat.opacity = 0;
      } else if (cycleProgress < 0.84) {
        anomalyMat.opacity = 0;
        const rp = (cycleProgress - 0.34) / 0.5;
        shieldRipple.position.set(impactX, 0.062, impactZ);
        const rs = 1 + rp * 5.4;
        shieldRipple.scale.set(rs, rs, 1);
        rippleMat.opacity = (1 - rp) * 0.62;
      } else {
        anomalyMat.opacity = 0;
        rippleMat.opacity = 0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgress]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
