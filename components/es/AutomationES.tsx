'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    time: '11:48 PM',
    title: 'Llega un mensaje',
    text: 'Alguien escribe por WhatsApp preguntando por una limpieza dental. Tu clínica ya cerró.',
  },
  {
    time: 'Al instante',
    title: 'Recibe respuesta',
    text: 'El sistema le responde con la información que necesita y le pregunta qué día le queda mejor.',
  },
  {
    time: '11:49 PM',
    title: 'Queda registrado',
    text: 'Su nombre, teléfono y lo que busca se guardan solos en tu CRM. Nada se pierde en un chat.',
  },
  {
    time: '11:50 PM',
    title: 'Cita agendada',
    text: 'Elige un horario, se agenda en tu calendario y le llega un recordatorio un día antes.',
  },
];

export function AutomationES() {
  // -1 = all steps highlighted (before the scene starts, or with reduced motion).
  const [active, setActive] = useState(-1);

  return (
    <section id="automatizaciones" className="bg-brand-bg py-[120px] overflow-hidden">
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-accent mb-4 GSAP-reveal" data-reveal>
            Automatizaciones
          </div>
          <h2 className="font-display font-normal text-brand-primary text-[40px] md:text-[48px] leading-tight GSAP-reveal" data-reveal>
            ¿Qué es automatizar?
          </h2>
          <p className="font-sans font-light text-[16px] text-brand-muted mt-6 max-w-[520px] leading-[1.7] GSAP-reveal" data-reveal>
            Es dejar que un sistema haga por ti las tareas repetitivas de tu negocio: responder, dar seguimiento, registrar
            y agendar. Lo configuramos una vez y trabaja todos los días, a cualquier hora, sin que tengas que estar pendiente.
          </p>

          <div className="mt-10 GSAP-reveal" data-reveal>
            <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-brand-muted mb-5">
              Un ejemplo
            </div>
            <ol className="flex flex-col gap-5">
              {STEPS.map((step, i) => {
                const on = active === -1 || active === i;
                return (
                  <li
                    key={step.title}
                    className="grid grid-cols-[40px_1fr] gap-4 transition-opacity duration-500"
                    style={{ opacity: on ? 1 : 0.4 }}
                  >
                    <span
                      className={`font-mono text-[12px] pt-[3px] transition-colors duration-500 ${
                        active === i ? 'text-brand-accent' : 'text-brand-muted'
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <span className="font-sans font-medium text-[16px] text-brand-primary">{step.title}</span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-brand-muted">{step.time}</span>
                      </div>
                      <p className="font-sans font-light text-[14px] text-brand-muted leading-[1.6] mt-1">{step.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="font-sans font-light text-[15px] text-brand-primary mt-8">
              Tú lo ves todo a la mañana siguiente, sin haber movido un dedo.
            </p>
          </div>
        </div>

        <AutomationScene onStep={setActive} />
      </div>
    </section>
  );
}

// Timeline: the pulse rests on each node, then travels to the next one.
const HOLD = 1.1;
const TRAVEL = 1.2;
const TAIL = 0.9;
const CYCLE = STEPS.length * HOLD + (STEPS.length - 1) * TRAVEL + TAIL;

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

// Returns the curve position (0..1) and the step the pulse belongs to at time t.
function timeline(t: number, segments: number): { u: number; step: number; fade: number } {
  let clock = t % CYCLE;
  for (let i = 0; i <= segments; i++) {
    if (clock < HOLD) return { u: i / segments, step: i, fade: 1 };
    clock -= HOLD;
    if (i === segments) break;
    if (clock < TRAVEL) return { u: (i + easeInOut(clock / TRAVEL)) / segments, step: i, fade: 1 };
    clock -= TRAVEL;
  }
  return { u: 1, step: segments, fade: Math.max(0, 1 - clock / TAIL) };
}

function AutomationScene({ onStep }: { onStep: (i: number) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let cleanup = () => {};

    // Only download three.js once the section is close to the viewport.
    const loadObserver = new IntersectionObserver(
      async (entries) => {
        if (!entries[0].isIntersecting) return;
        loadObserver.disconnect();
        const THREE = await import('three');
        if (disposed) return;
        cleanup = buildScene(THREE, container, onStep);
      },
      { rootMargin: '300px' }
    );
    loadObserver.observe(container);

    return () => {
      disposed = true;
      loadObserver.disconnect();
      cleanup();
    };
  }, [onStep]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[340px] md:h-[460px] lg:h-[520px] GSAP-reveal"
      data-reveal
    />
  );
}

function buildScene(THREE: typeof import('three'), container: HTMLElement, onStep: (i: number) => void) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 0.4, 10);

  const group = new THREE.Group();
  scene.add(group);

  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const keyLight = new THREE.PointLight(0xffffff, 40, 30);
  keyLight.position.set(2, 4, 6);
  scene.add(keyLight);

  // Path through the four steps.
  const points = [
    new THREE.Vector3(-2.1, -1.5, 0.6),
    new THREE.Vector3(-0.7, 0.9, -0.8),
    new THREE.Vector3(0.7, -0.8, 0.8),
    new THREE.Vector3(2.1, 1.4, -0.4),
  ];
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
  const segments = points.length - 1;

  const lineMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.35 });
  const line = new THREE.Mesh(new THREE.TubeGeometry(curve, 240, 0.012, 8, false), lineMaterial);
  group.add(line);

  const glowTexture = makeGlowTexture(THREE);

  // One distinct shape per step: message, reply, CRM record, calendar slot.
  const shapes = [
    new THREE.IcosahedronGeometry(0.46, 0),
    new THREE.TorusGeometry(0.34, 0.11, 12, 40),
    new THREE.BoxGeometry(0.6, 0.6, 0.6),
    new THREE.OctahedronGeometry(0.5, 0),
  ];
  const nodes = shapes.map((geometry, i) => {
    const node = new THREE.Group();
    node.position.copy(points[i]);

    const wire = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.5 }));
    const core = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2, transparent: true, opacity: 0.9 })
    );
    core.scale.setScalar(0.62);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTexture, transparent: true, opacity: 0.25, depthWrite: false })
    );
    glow.scale.setScalar(1.8);

    node.add(glow, wire, core);
    group.add(node);
    return { node, wire, core, glow, spin: 0.25 + i * 0.07 };
  });

  // The travelling pulse, plus a short fading trail.
  const pulseGeometry = new THREE.SphereGeometry(0.09, 16, 16);
  const trail = Array.from({ length: 7 }, (_, i) => {
    const mesh = new THREE.Mesh(pulseGeometry, new THREE.MeshBasicMaterial({ transparent: true }));
    mesh.scale.setScalar(1 - i * 0.12);
    group.add(mesh);
    return mesh;
  });
  const pulseGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTexture, transparent: true, opacity: 0.8, depthWrite: false })
  );
  pulseGlow.scale.setScalar(1.1);
  group.add(pulseGlow);

  // Faint dust in the background for depth.
  const dustCount = 220;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 12;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 7;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({ size: 0.03, transparent: true, opacity: 0.45, depthWrite: false });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  // Colors follow the site's light/dark theme tokens.
  const applyTheme = () => {
    const styles = getComputedStyle(document.documentElement);
    const accent = new THREE.Color(styles.getPropertyValue('--brand-accent').trim() || '#E8B4B8');
    const muted = new THREE.Color(styles.getPropertyValue('--brand-muted').trim() || '#6B6B6B');
    const surface = new THREE.Color(styles.getPropertyValue('--brand-surface').trim() || '#111111');
    lineMaterial.color.copy(muted);
    dustMaterial.color.copy(muted);
    for (const n of nodes) {
      (n.wire.material as InstanceType<typeof THREE.MeshBasicMaterial>).color.copy(accent);
      const core = n.core.material as InstanceType<typeof THREE.MeshStandardMaterial>;
      core.color.copy(surface);
      core.emissive.copy(accent);
      (n.glow.material as InstanceType<typeof THREE.SpriteMaterial>).color.copy(accent);
    }
    for (const t of trail) (t.material as InstanceType<typeof THREE.MeshBasicMaterial>).color.copy(accent);
    (pulseGlow.material as InstanceType<typeof THREE.SpriteMaterial>).color.copy(accent);
  };
  applyTheme();
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Gentle parallax toward the pointer.
  const pointer = { x: 0, y: 0 };
  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove);

  const onResize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Pull back on narrow screens so the whole path stays in frame.
    camera.position.z = w / h < 1 ? 13 : 10;
    camera.updateProjectionMatrix();
  };
  onResize();
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(container);

  let lastStep = -2;
  const clock = new THREE.Clock();

  const render = () => {
    const elapsed = clock.getElapsedTime();
    const { u, step, fade } = reducedMotion ? { u: 1, step: -1, fade: 0 } : timeline(elapsed, segments);

    if (step !== lastStep) {
      lastStep = step;
      onStep(step);
    }

    group.rotation.y += (pointer.x * 0.35 + Math.sin(elapsed * 0.25) * 0.12 - group.rotation.y) * 0.04;
    group.rotation.x += (pointer.y * 0.15 - group.rotation.x) * 0.04;

    nodes.forEach((n, i) => {
      const isActive = step === -1 || step === i;
      const reached = step === -1 || step >= i;
      const targetScale = step === i ? 1.22 : 1;
      n.node.scale.setScalar(n.node.scale.x + (targetScale - n.node.scale.x) * 0.08);
      n.wire.rotation.x = n.core.rotation.x = elapsed * n.spin;
      n.wire.rotation.y = n.core.rotation.y = elapsed * n.spin * 1.3;
      const wireMat = n.wire.material as InstanceType<typeof THREE.MeshBasicMaterial>;
      wireMat.opacity += ((isActive ? 0.95 : reached ? 0.55 : 0.3) - wireMat.opacity) * 0.08;
      const coreMat = n.core.material as InstanceType<typeof THREE.MeshStandardMaterial>;
      coreMat.emissiveIntensity += ((isActive ? 0.55 : 0.08) - coreMat.emissiveIntensity) * 0.08;
      const glowMat = n.glow.material as InstanceType<typeof THREE.SpriteMaterial>;
      glowMat.opacity += ((isActive ? 0.55 : 0.12) - glowMat.opacity) * 0.08;
    });

    trail.forEach((mesh, i) => {
      mesh.position.copy(curve.getPoint(Math.max(0, u - i * 0.012)));
      (mesh.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = fade * (1 - i / trail.length);
    });
    pulseGlow.position.copy(trail[0].position);
    (pulseGlow.material as InstanceType<typeof THREE.SpriteMaterial>).opacity = fade * 0.8;

    dust.rotation.y = elapsed * 0.015;

    renderer.render(scene, camera);
  };

  // Stop rendering whenever the section is off screen.
  const visibilityObserver = new IntersectionObserver((entries) => {
    if (reducedMotion) {
      render();
      return;
    }
    if (entries[0].isIntersecting) {
      clock.start();
      renderer.setAnimationLoop(render);
    } else {
      renderer.setAnimationLoop(null);
    }
  });
  visibilityObserver.observe(container);

  return () => {
    visibilityObserver.disconnect();
    resizeObserver.disconnect();
    themeObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    renderer.setAnimationLoop(null);
    scene.traverse((obj) => {
      const mesh = obj as InstanceType<typeof THREE.Mesh>;
      mesh.geometry?.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((m) => m.dispose());
      else material?.dispose();
    });
    glowTexture.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

function makeGlowTexture(THREE: typeof import('three')) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.35)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}
