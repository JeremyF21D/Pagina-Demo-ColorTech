import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { LOGO_WIDTH, LOGO_HEIGHT, LOGO_SHAPES } from '../data/colortechLogoPath';

function createStudioEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060608);

  const stripGeo = new THREE.PlaneGeometry(18, 2.2);
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const warmMat = new THREE.MeshBasicMaterial({ color: 0xffd6c9, side: THREE.DoubleSide });
  const orangeRimMat = new THREE.MeshBasicMaterial({ color: 0xff3b1d, side: THREE.DoubleSide });

  const topStrip = new THREE.Mesh(stripGeo, whiteMat);
  topStrip.position.set(0, 9, 4);
  topStrip.rotation.x = Math.PI / 2.4;
  envScene.add(topStrip);

  const diagStrip = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.4), warmMat);
  diagStrip.position.set(-7, 5, 7);
  diagStrip.lookAt(0, 0, 0);
  envScene.add(diagStrip);

  const rightRim = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.2), orangeRimMat);
  rightRim.position.set(9, -3, 3);
  rightRim.lookAt(0, 0, 0);
  envScene.add(rightRim);

  const renderTarget = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return renderTarget.texture;
}

function buildLogoGeometry() {
  const scale = 7.4 / LOGO_WIDTH;
  const halfW = (LOGO_WIDTH * scale) / 2;
  const halfH = (LOGO_HEIGHT * scale) / 2;

  const shapes = LOGO_SHAPES.map(({ outer, holes }) => {
    const shape = new THREE.Shape();
    outer.forEach(([x, y], idx) => {
      const wx = x * scale - halfW;
      const wy = -(y * scale) + halfH;
      if (idx === 0) shape.moveTo(wx, wy);
      else shape.lineTo(wx, wy);
    });
    shape.closePath();

    holes.forEach((holePts) => {
      const hole = new THREE.Path();
      holePts.forEach(([x, y], idx) => {
        const wx = x * scale - halfW;
        const wy = -(y * scale) + halfH;
        if (idx === 0) hole.moveTo(wx, wy);
        else hole.lineTo(wx, wy);
      });
      hole.closePath();
      shape.holes.push(hole);
    });

    return shape;
  });

  const geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.055,
    bevelSegments: 4,
    curveSegments: 8,
  });

  geo.center();
  return geo;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function HeroLogoAnimation() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.localClippingEnabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);

    const updateCameraFraming = (w, h) => {
      const aspect = Math.max(0.4, w / Math.max(1, h));
      const distForWidth =
        7.75 / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * aspect);
      camera.aspect = aspect;
      camera.position.set(0, 0.08, Math.max(8.2, distForWidth));
      camera.updateProjectionMatrix();
    };

    updateCameraFraming(width, height);

    const envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff3b1d, 2.0);
    rimLight.position.set(-6, -3, 4);
    scene.add(rimLight);

    // Luz móvil de cabina que recorre los biseles al transformar y pulir
    const sweepLight = new THREE.PointLight(0xffffff, 0, 14, 1.5);
    sweepLight.position.set(-5, 1.2, 3.2);
    scene.add(sweepLight);

    const logoGroup = new THREE.Group();
    scene.add(logoGroup);

    const geometry = buildLogoGeometry();
    const totalHalfW = 3.95;

    const paintClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), -totalHalfW);
    const steelClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), totalHalfW);

    // Capa 1: Acero cepillado / metal lijado
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x7c8290,
      metalness: 0.9,
      roughness: 0.34,
      envMapIntensity: 1.85,
      clippingPlanes: [steelClipPlane],
      clipShadows: true,
    });

    // Capa 2: Pintura ColorTech #FF3B1D + Barniz Cristalino 2K (clearcoat)
    const paintMat = new THREE.MeshPhysicalMaterial({
      color: 0xff3b1d,
      metalness: 0.18,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.045,
      reflectivity: 1.0,
      envMapIntensity: 1.95,
      clippingPlanes: [paintClipPlane],
      clipShadows: true,
    });

    logoGroup.add(new THREE.Mesh(geometry, steelMat));
    logoGroup.add(new THREE.Mesh(geometry, paintMat));

    // Partículas 3D sutiles en el espacio de cabina
    const PARTICLE_COUNT = 95;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    const pVelocities = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 8;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 3.6;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.8 + 0.3;
      pVelocities.push({
        vx: (Math.random() - 0.3) * 0.012,
        vy: (Math.random() - 0.4) * 0.01,
        vz: (Math.random() - 0.5) * 0.008,
      });
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xff6b4a,
      size: 0.055,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    logoGroup.add(new THREE.Points(particleGeo, particleMat));

    let targetRotX = 0.04;
    let targetRotY = -0.1;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = nx * 0.28 - 0.06;
      targetRotX = ny * 0.18 + 0.04;
    };

    const handlePointerLeave = () => {
      targetRotX = 0.04;
      targetRotY = -0.1;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      updateCameraFraming(w, h);
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    if (prefersReduced) {
      paintClipPlane.constant = totalHalfW + 1;
      steelClipPlane.constant = -totalHalfW - 1;
      logoGroup.rotation.set(0.04, -0.1, 0);
      renderer.render(scene, camera);
      return () => {
        ro.disconnect();
        container.removeEventListener('pointermove', handlePointerMove);
        container.removeEventListener('pointerleave', handlePointerLeave);
        geometry.dispose();
        steelMat.dispose();
        paintMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        envMap.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    const startTime = performance.now();
    let rafId = 0;

    const animateFrame = (now) => {
      // Se ejecuta una sola vez al cargar/reiniciar la página y luego permanece pintado y pulido
      const elapsed = now - startTime;

      let sweepT = 0;
      if (elapsed >= 700 && elapsed < 3600) {
        sweepT = easeInOutCubic((elapsed - 700) / 2900);
      } else if (elapsed >= 3600) {
        sweepT = 1;
      }

      if (elapsed >= 3600) {
        paintClipPlane.constant = totalHalfW + 1;
        steelClipPlane.constant = -totalHalfW - 1;
      } else {
        const cutX = -totalHalfW + sweepT * (totalHalfW * 2 + 0.4);
        paintClipPlane.constant = cutX;
        steelClipPlane.constant = -cutX;
      }

      if (elapsed >= 3400 && elapsed < 5100) {
        const lRaw = (elapsed - 3400) / 1700;
        sweepLight.position.x = -5.5 + lRaw * 11;
        sweepLight.intensity = Math.sin(lRaw * Math.PI) * 30;
      } else {
        sweepLight.intensity = 0;
      }

      if (elapsed < 700) {
        particleMat.color.setHex(0xb4b8c2);
        particleMat.opacity = 0.35;
      } else if (elapsed < 3600) {
        particleMat.color.setHex(0xff5733);
        particleMat.opacity = 0.72;
      } else {
        particleMat.color.setHex(0xff6b4a);
        particleMat.opacity = 0.32;
      }

      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        let px = posAttr.getX(i) + pVelocities[i].vx;
        let py = posAttr.getY(i) + pVelocities[i].vy;
        let pz = posAttr.getZ(i) + pVelocities[i].vz;
        if (px > 4.2) px = -4.2;
        if (px < -4.2) px = 4.2;
        if (py > 2.0) py = -2.0;
        if (py < -2.0) py = 2.0;
        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;

      const idleY = Math.sin(now * 0.0007) * 0.06;
      const idleX = Math.cos(now * 0.0005) * 0.025;
      logoGroup.rotation.x += (targetRotX + idleX - logoGroup.rotation.x) * 0.06;
      logoGroup.rotation.y += (targetRotY + idleY - logoGroup.rotation.y) * 0.06;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animateFrame);
    };

    rafId = requestAnimationFrame(animateFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      geometry.dispose();
      steelMat.dispose();
      paintMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envMap.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full md:max-w-[460px] lg:max-w-[580px] mx-auto select-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 59, 29, 0.24) 0%, rgba(255, 59, 29, 0.06) 48%, transparent 74%)',
        }}
      />
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] cursor-grab active:cursor-grabbing"
        aria-label="Logo 3D interactivo de ColorTech con acabado de acero cepillado a pintura automotriz 2K"
      />
    </div>
  );
}
