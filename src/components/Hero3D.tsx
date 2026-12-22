import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface Hero3DProps {
  darkMode?: boolean;
}

/**
 * Purely decorative 3D scene for the hero section.
 * - Rotating torus-knot core with a wireframe shell and orbit rings
 * - Floating geometric shapes + glowing particle field
 * - Mouse parallax, theme-aware colors, pauses when off-screen
 * Has no connection to any app logic or data.
 */
const Hero3D: React.FC<Hero3DProps> = ({ darkMode = false }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const blue = darkMode ? 0x60a5fa : 0x1d4ed8;
    const navy = darkMode ? 0x93c5fd : 0x0b2545;
    const amber = 0xf59e0b;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return; // WebGL unavailable: silently skip the decoration
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, darkMode ? 0.6 : 0.9));
    const keyLight = new THREE.PointLight(blue, 60, 30);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);
    const warmLight = new THREE.PointLight(amber, 45, 30);
    warmLight.position.set(-6, -3, 5);
    scene.add(warmLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
    dirLight.position.set(0, 6, 6);
    scene.add(dirLight);

    // ---- Main hero object (right side) ----
    const core = new THREE.Group();
    scene.add(core);

    const knotGeo = new THREE.TorusKnotGeometry(1.05, 0.3, 180, 28, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: blue,
      metalness: 0.65,
      roughness: 0.22,
      emissive: blue,
      emissiveIntensity: darkMode ? 0.25 : 0.08,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    core.add(knot);

    const shellGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: amber,
      wireframe: true,
      transparent: true,
      opacity: darkMode ? 0.35 : 0.45,
    });
    const shell = new THREE.Mesh(shellGeo, shellMat);
    core.add(shell);

    const ringGeo = new THREE.TorusGeometry(2.7, 0.018, 12, 160);
    const ringMat = new THREE.MeshBasicMaterial({
      color: navy,
      transparent: true,
      opacity: 0.55,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2.4;
    core.add(ring1);
    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 2.6;
    ring2.rotation.x = -0.5;
    ring2.scale.setScalar(0.88);
    core.add(ring2);

    // Orbiting small spheres on ring 1
    const orbGeo = new THREE.SphereGeometry(0.09, 16, 16);
    const orbMat = new THREE.MeshBasicMaterial({ color: amber });
    const orbs: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orbs.push(orb);
      core.add(orb);
    }

    // ---- Secondary object (left side) ----
    const side = new THREE.Group();
    scene.add(side);
    const crystalGeo = new THREE.OctahedronGeometry(1.0, 0);
    const crystal = new THREE.Mesh(
      crystalGeo,
      new THREE.MeshStandardMaterial({
        color: amber,
        metalness: 0.5,
        roughness: 0.25,
        flatShading: true,
        transparent: true,
        opacity: 0.92,
      })
    );
    side.add(crystal);
    const crystalWire = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.45, 0),
      new THREE.MeshBasicMaterial({
        color: navy,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      })
    );
    side.add(crystalWire);

    // ---- Floating shapes ----
    const floaters: { mesh: THREE.Mesh; speed: number; phase: number; base: THREE.Vector3; spin: THREE.Vector3 }[] = [];
    const floaterGeos = [
      new THREE.TetrahedronGeometry(0.28),
      new THREE.BoxGeometry(0.38, 0.38, 0.38),
      new THREE.OctahedronGeometry(0.28),
      new THREE.IcosahedronGeometry(0.28, 0),
    ];
    for (let i = 0; i < 14; i++) {
      const wire = i % 2 === 0;
      const mat = wire
        ? new THREE.MeshBasicMaterial({
            color: i % 4 === 0 ? amber : navy,
            wireframe: true,
            transparent: true,
            opacity: 0.55,
          })
        : new THREE.MeshStandardMaterial({
            color: i % 3 === 0 ? amber : blue,
            metalness: 0.4,
            roughness: 0.35,
            flatShading: true,
          });
      const mesh = new THREE.Mesh(floaterGeos[i % floaterGeos.length], mat);
      const base = new THREE.Vector3(
        (Math.random() - 0.5) * 17,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6 - 1
      );
      mesh.position.copy(base);
      scene.add(mesh);
      floaters.push({
        mesh,
        base,
        speed: 0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        spin: new THREE.Vector3(Math.random() * 0.01, Math.random() * 0.01, Math.random() * 0.01),
      });
    }

    // ---- Particle field ----
    const COUNT = 700;
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.4;
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi) - 3;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: darkMode ? 0x93c5fd : 0x2563eb,
      size: 0.045,
      transparent: true,
      opacity: darkMode ? 0.85 : 0.6,
      blending: darkMode ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ---- Layout (responsive) ----
    let halfW = 6;
    let coreBaseY = 0;
    let sideBaseY = 0;
    const layout = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      halfW = halfH * camera.aspect;
      const isMobile = camera.aspect < 1;
      if (isMobile) {
        core.position.set(0, halfH * 0.62, -1);
        core.scale.setScalar(0.55);
        side.position.set(-halfW * 0.7, -halfH * 0.55, -1);
        side.scale.setScalar(0.5);
      } else {
        core.position.set(halfW * 0.66, 0.2, -1);
        core.scale.setScalar(Math.min(1, camera.aspect / 1.7));
        side.position.set(-halfW * 0.7, -0.4, -1);
        side.scale.setScalar(Math.min(0.9, camera.aspect / 2));
      }
      coreBaseY = core.position.y;
      sideBaseY = side.position.y;
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(mount);

    // ---- Interaction ----
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // ---- Render loop (paused when hero is off-screen or tab hidden) ----
    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    io.observe(mount);

    const clock = new THREE.Clock();
    const speed = reduceMotion ? 0.15 : 1;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime() * speed;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      knot.rotation.x = t * 0.35;
      knot.rotation.y = t * 0.5;
      shell.rotation.y = -t * 0.18;
      shell.rotation.x = t * 0.12;
      ring1.rotation.z = t * 0.25;
      ring2.rotation.z = -t * 0.2;
      orbs.forEach((orb, i) => {
        const a = t * 0.9 + (i * Math.PI * 2) / orbs.length;
        const v = new THREE.Vector3(Math.cos(a) * 2.7, Math.sin(a) * 2.7, 0);
        v.applyEuler(ring1.rotation);
        orb.position.copy(v);
      });

      core.rotation.y = mouse.x * 0.5;
      core.rotation.x = mouse.y * 0.3;
      core.position.y = coreBaseY + Math.sin(t * 0.8) * 0.18;

      crystal.rotation.y = t * 0.6;
      crystal.rotation.x = t * 0.3;
      crystalWire.rotation.y = -t * 0.35;
      side.rotation.y = mouse.x * 0.4;
      side.position.y = sideBaseY + Math.sin(t * 0.7 + 1) * 0.2;

      floaters.forEach((f) => {
        f.mesh.position.y = f.base.y + Math.sin(t * f.speed + f.phase) * 0.5;
        f.mesh.position.x = f.base.x + Math.cos(t * f.speed * 0.6 + f.phase) * 0.25;
        f.mesh.rotation.x += f.spin.x;
        f.mesh.rotation.y += f.spin.y;
        f.mesh.rotation.z += f.spin.z;
      });

      particles.rotation.y = t * 0.02 + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.04;

      camera.position.x = mouse.x * 0.6;
      camera.position.y = -mouse.y * 0.4;
      camera.lookAt(0, 0, 0);

      keyLight.position.x = 5 + Math.sin(t * 0.6) * 2;
      warmLight.position.y = -3 + Math.cos(t * 0.5) * 2;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [darkMode]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none opacity-60 sm:opacity-90"
    />
  );
};

export default Hero3D;
