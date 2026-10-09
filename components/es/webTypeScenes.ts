// three.js scenes for the "Ver más" previews on category pages.
//   site     – a home page with its inner pages fanned out behind it
//   landing  – one long page; everything flows toward its single button
//   app      – a dashboard with live bars and floating stat cards
//   chat     – a WhatsApp conversation that ends in a booked appointment
//   pipeline – contacts moving through sales stages on their own
//   agent    – an AI core passing information to and from your tools

type Three = typeof import('three');
export type WebSceneKind = 'site' | 'landing' | 'app' | 'chat' | 'pipeline' | 'agent';

type Colors = { surface: string; primary: string; muted: string; accent: string; line: string };

function readColors(): Colors {
  const s = getComputedStyle(document.documentElement);
  const get = (name: string, fallback: string) => s.getPropertyValue(name).trim() || fallback;
  return {
    surface: get('--brand-surface', '#111111'),
    primary: get('--brand-primary', '#F5F0EE'),
    muted: get('--brand-muted', '#6B6B6B'),
    accent: get('--brand-accent', '#E8B4B8'),
    line: get('--brand-border-hover', '#2A2A2A'),
  };
}

// --- Page mockups drawn on canvas, used as textures -------------------------

type Draw = (ctx: CanvasRenderingContext2D, c: Colors, w: number, h: number) => void;

const bar = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string, r = h / 2) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
};

const box = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string, r = 14) => {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
};

const frame: Draw = (ctx, c, w, h) => {
  ctx.fillStyle = c.surface;
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, 28);
  ctx.fill();
  box(ctx, 2, 2, w - 4, h - 4, c.line, 28);
};

const drawSitePage = (variant: number): Draw => (ctx, c, w, h) => {
  frame(ctx, c, w, h);
  bar(ctx, 36, 36, 70, 18, c.accent);
  [0, 1, 2].forEach((i) => bar(ctx, w - 200 + i * 56, 40, 40, 10, c.muted));
  const titleW = [0.8, 0.65, 0.72, 0.6][variant % 4];
  bar(ctx, 36, 120, (w - 72) * titleW, 34, c.primary, 8);
  bar(ctx, 36, 166, (w - 72) * (titleW - 0.2), 34, c.primary, 8);
  [0, 1, 2].forEach((i) => bar(ctx, 36, 236 + i * 26, (w - 72) * (0.9 - i * 0.12), 12, c.muted));
  bar(ctx, 36, 340, 150, 44, c.accent, 22);
  const cardW = (w - 72 - 32) / 3;
  [0, 1, 2].forEach((i) => box(ctx, 36 + i * (cardW + 16), 430, cardW, h - 470, c.line));
};

const drawLanding: Draw = (ctx, c, w, h) => {
  frame(ctx, c, w, h);
  bar(ctx, 40, 44, 80, 18, c.accent);
  bar(ctx, 40, 96, w - 80, 36, c.primary, 8);
  bar(ctx, 40, 142, (w - 80) * 0.7, 36, c.primary, 8);
  [0, 1].forEach((i) => bar(ctx, 40, 202 + i * 24, (w - 80) * (0.85 - i * 0.2), 12, c.muted));
  // The one call to action.
  bar(ctx, 40, LANDING_BUTTON.y * h - 30, w - 80, 60, c.accent, 30);
  box(ctx, 40, 380, w - 80, 170, c.line);
  [0, 1, 2].forEach((i) => {
    bar(ctx, 40, 590 + i * 54, 24, 24, c.accent, 12);
    bar(ctx, 84, 596 + i * 54, (w - 160) * (0.8 - i * 0.1), 12, c.muted);
  });
  box(ctx, 40, 770, w - 80, 110, c.line);
  bar(ctx, 40, h - 104, w - 80, 56, c.accent, 28);
};
const LANDING_BUTTON = { y: 0.3 };

const drawDashboard: Draw = (ctx, c, w, h) => {
  frame(ctx, c, w, h);
  ctx.fillStyle = c.line;
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.roundRect(0, 0, w * 0.2, h, [28, 0, 0, 28]);
  ctx.fill();
  ctx.globalAlpha = 1;
  bar(ctx, 30, 36, w * 0.2 - 60, 18, c.accent);
  [0, 1, 2, 3, 4].forEach((i) => bar(ctx, 30, 100 + i * 44, w * 0.2 - 80, 12, c.muted));
  const x0 = w * 0.2 + 36;
  bar(ctx, x0, 36, 220, 22, c.primary, 8);
  const cw = (w - x0 - 36 - 32) / 3;
  [0, 1, 2].forEach((i) => {
    box(ctx, x0 + i * (cw + 16), 90, cw, 100, c.line);
    bar(ctx, x0 + i * (cw + 16) + 20, 112, cw * 0.4, 10, c.muted);
    bar(ctx, x0 + i * (cw + 16) + 20, 140, cw * 0.55, 26, c.primary, 6);
  });
  box(ctx, x0, 214, w - x0 - 36, h - 250, c.line);
};

const drawStatCard =
  (value: string, label: string): Draw =>
  (ctx, c, w, h) => {
    frame(ctx, c, w, h);
    ctx.fillStyle = c.muted;
    ctx.font = '500 34px sans-serif';
    ctx.fillText(label, 36, 70);
    ctx.fillStyle = c.accent;
    ctx.font = '600 92px serif';
    ctx.fillText(value, 32, h - 50);
  };

// Text helpers for the conversation and CRM mockups.
const FONT = (size: number, weight = 400) => `${weight} ${size}px sans-serif`;

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

const measureCtx = () => document.createElement('canvas').getContext('2d')!;

const BUBBLE = { px: 512, font: 30, lineHeight: 40, pad: 26 };
function bubbleLines(text: string) {
  const ctx = measureCtx();
  ctx.font = FONT(BUBBLE.font);
  return wrapLines(ctx, text, BUBBLE.px - BUBBLE.pad * 2).length;
}

const drawBubble =
  (text: string, mine: boolean): Draw =>
  (ctx, c, w, h) => {
    ctx.fillStyle = mine ? c.accent : c.line;
    ctx.globalAlpha = mine ? 0.28 : 0.9;
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 26);
    ctx.fill();
    ctx.globalAlpha = 1;
    if (mine) box(ctx, 1.5, 1.5, w - 3, h - 3, c.accent, 26);
    ctx.fillStyle = c.primary;
    ctx.font = FONT(BUBBLE.font);
    wrapLines(ctx, text, w - BUBBLE.pad * 2).forEach((l, i) => ctx.fillText(l, BUBBLE.pad, BUBBLE.pad + 30 + i * BUBBLE.lineHeight));
  };

const drawPhone: Draw = (ctx, c, w, h) => {
  frame(ctx, c, w, h);
  ctx.fillStyle = '#25D366';
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.arc(70, 76, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = c.primary;
  ctx.font = FONT(30, 500);
  ctx.fillText('Tu negocio', 122, 70);
  ctx.fillStyle = '#4ADE80';
  ctx.font = FONT(22);
  ctx.fillText('en línea', 122, 102);
  ctx.fillStyle = c.line;
  ctx.fillRect(30, 140, w - 60, 2);
};

const drawAppointment: Draw = (ctx, c, w, h) => {
  frame(ctx, c, w, h);
  box(ctx, 2, 2, w - 4, h - 4, c.accent, 28);
  ctx.fillStyle = c.accent;
  ctx.font = FONT(26, 500);
  ctx.fillText('CITA AGENDADA', 36, 62);
  ctx.fillStyle = c.primary;
  ctx.font = FONT(44, 600);
  ctx.fillText('Sábado · 11:30', 36, 130);
  ctx.fillStyle = c.muted;
  ctx.font = FONT(24);
  ctx.fillText('Recordatorio un día antes', 36, 180);
};

const drawColumn =
  (label: string, highlight: boolean): Draw =>
  (ctx, c, w, h) => {
    ctx.fillStyle = c.surface;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, 28);
    ctx.fill();
    ctx.globalAlpha = 1;
    box(ctx, 2, 2, w - 4, h - 4, highlight ? c.accent : c.line, 28);
    ctx.fillStyle = highlight ? c.accent : c.muted;
    ctx.font = FONT(30, 500);
    ctx.fillText(label.toUpperCase(), 32, 64);
  };

const drawContact =
  (name: string): Draw =>
  (ctx, c, w, h) => {
    frame(ctx, c, w, h);
    ctx.fillStyle = c.accent;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(h / 2, h / 2, h * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = c.primary;
    ctx.font = FONT(34, 500);
    ctx.fillText(name, h * 0.95, h * 0.46);
    bar(ctx, h * 0.95, h * 0.6, w * 0.4, 12, c.muted);
  };

const drawPill =
  (label: string): Draw =>
  (ctx, c, w, h) => {
    ctx.fillStyle = c.surface;
    ctx.beginPath();
    ctx.roundRect(0, 0, w, h, h / 2);
    ctx.fill();
    box(ctx, 2, 2, w - 4, h - 4, c.line, h / 2);
    ctx.fillStyle = c.accent;
    ctx.beginPath();
    ctx.arc(h / 2, h / 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = c.primary;
    ctx.font = FONT(38, 500);
    ctx.fillText(label, h * 0.85, h / 2 + 13);
  };

const easeOutBack = (x: number) => {
  const k = 1.70158;
  return 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2);
};
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// --- Scene setup -------------------------------------------------------------

export function buildWebScene(THREE: Three, container: HTMLElement, kind: WebSceneKind) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let colors = readColors();

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(3, 5, 6);
  scene.add(keyLight);

  const root = new THREE.Group();
  scene.add(root);

  // Textures redraw themselves when the theme changes.
  const redraws: (() => void)[] = [];
  const disposables: { dispose: () => void }[] = [];
  const accentMaterials: { color: { set: (c: string) => void } }[] = [];

  const texturedPlane = (draw: Draw, width: number, height: number, px = 512) => {
    const canvas = document.createElement('canvas');
    canvas.width = px;
    canvas.height = Math.round((px * height) / width);
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    const redraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      draw(ctx, colors, canvas.width, canvas.height);
      texture.needsUpdate = true;
    };
    redraw();
    redraws.push(redraw);
    const geometry = new THREE.PlaneGeometry(width, height);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide });
    disposables.push(texture, geometry, material);
    return new THREE.Mesh(geometry, material);
  };

  const accentBasic = (opacity = 1) => {
    const m = new THREE.MeshBasicMaterial({ color: colors.accent, transparent: true, opacity });
    accentMaterials.push(m);
    disposables.push(m);
    return m;
  };

  const glowTexture = (() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(canvas);
    disposables.push(t);
    return t;
  })();
  const glowSprite = (scale: number, opacity: number) => {
    const m = new THREE.SpriteMaterial({ map: glowTexture, color: colors.accent, transparent: true, opacity, depthWrite: false });
    accentMaterials.push(m);
    disposables.push(m);
    const s = new THREE.Sprite(m);
    s.scale.setScalar(scale);
    return s;
  };

  let update: (t: number) => void = () => {};

  if (kind === 'site') {
    const layout = [
      { pos: [0, -0.1, 0.8], rot: 0 },
      { pos: [-2.3, 0.35, -0.6], rot: 0.45 },
      { pos: [2.3, 0.35, -0.6], rot: -0.45 },
      { pos: [0, 0.9, -2.2], rot: 0 },
    ];
    const pages = layout.map((l, i) => {
      const page = texturedPlane(drawSitePage(i), 2, 2.7);
      page.position.set(l.pos[0], l.pos[1], l.pos[2]);
      page.rotation.y = l.rot;
      root.add(page);
      return page;
    });
    // Links from the home page to each inner page.
    const lineMaterial = accentBasic(0.45);
    pages.slice(1).forEach((p) => {
      const curve = new THREE.QuadraticBezierCurve3(
        pages[0].position.clone(),
        pages[0].position.clone().lerp(p.position, 0.5).add(new THREE.Vector3(0, 1.4, 0)),
        p.position.clone()
      );
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.012, 6, false), lineMaterial);
      disposables.push(tube.geometry);
      root.add(tube);
    });
    const glow = glowSprite(4, 0.18);
    glow.position.set(0, -0.1, 0.5);
    root.add(glow);
    update = (t) => {
      pages.forEach((p, i) => {
        p.position.y = layout[i].pos[1] + Math.sin(t * 0.9 + i * 1.3) * 0.08;
      });
      root.rotation.y = Math.sin(t * 0.25) * 0.18;
    };
  }

  if (kind === 'landing') {
    const W = 2.2;
    const H = 4.4;
    const page = texturedPlane(drawLanding, W, H);
    page.rotation.y = -0.25;
    page.rotation.x = 0.05;
    root.add(page);
    const target = new THREE.Vector3(0, H / 2 - LANDING_BUTTON.y * H, 0.02).applyEuler(page.rotation);
    const glow = glowSprite(1.1, 0.55);
    (glow.material as InstanceType<Three['SpriteMaterial']>).depthTest = false;
    glow.position.copy(target);
    root.add(glow);

    // Visitors arriving from every side, all ending at the button.
    const count = 70;
    const particleGeometry = new THREE.SphereGeometry(0.045, 8, 8);
    disposables.push(particleGeometry);
    const particleMaterial = accentBasic(0.9);
    const particles = Array.from({ length: count }, () => {
      const mesh = new THREE.Mesh(particleGeometry, particleMaterial);
      root.add(mesh);
      return { mesh, start: new THREE.Vector3(), mid: new THREE.Vector3(), offset: Math.random(), speed: 0.18 + Math.random() * 0.12 };
    });
    const respawn = (p: (typeof particles)[number]) => {
      const angle = Math.random() * Math.PI * 2;
      const radius = 4.5 + Math.random() * 1.5;
      p.start.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, -1 - Math.random() * 2);
      p.mid.copy(p.start).lerp(target, 0.5).add(new THREE.Vector3(0, 0, 1.5));
    };
    particles.forEach(respawn);
    const lastCycle = particles.map(() => -1);
    update = (t) => {
      particles.forEach((p, i) => {
        const raw = t * p.speed + p.offset;
        const cycle = Math.floor(raw);
        if (cycle !== lastCycle[i]) {
          lastCycle[i] = cycle;
          respawn(p);
        }
        const k = raw - cycle;
        const a = p.start.clone().lerp(p.mid, k);
        const b = p.mid.clone().lerp(target, k);
        p.mesh.position.copy(a.lerp(b, k));
        p.mesh.scale.setScalar(1 - k * 0.6);
      });
      glow.scale.setScalar(1.05 + Math.sin(t * 3) * 0.15);
      root.rotation.y = Math.sin(t * 0.3) * 0.15;
    };
  }

  if (kind === 'app') {
    const base = texturedPlane(drawDashboard, 4.4, 2.8, 768);
    root.add(base);
    root.rotation.x = -0.55;

    // Live bar chart inside the dashboard's main panel.
    const bars = Array.from({ length: 8 }, (_, i) => {
      const geometry = new THREE.BoxGeometry(0.22, 1, 0.22);
      geometry.translate(0, 0.5, 0);
      const material = new THREE.MeshStandardMaterial({ color: colors.accent, roughness: 0.4, metalness: 0.1 });
      accentMaterials.push(material);
      disposables.push(geometry, material);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.set(-0.85 + i * 0.36, -0.75, 0.01);
      root.add(mesh);
      return mesh;
    });

    const stats = [
      { draw: drawStatCard('+128', 'Clientes'), pos: [-2.3, 0.9, 1.0], rot: 0.25 },
      { draw: drawStatCard('94%', 'Citas confirmadas'), pos: [2.4, 0.2, 1.3], rot: -0.25 },
    ].map((s) => {
      const card = texturedPlane(s.draw, 1.6, 0.95);
      card.position.set(s.pos[0], s.pos[1], s.pos[2]);
      card.rotation.set(0.55, s.rot, 0);
      root.add(card);
      return { card, baseZ: s.pos[2] };
    });

    update = (t) => {
      bars.forEach((b, i) => {
        b.scale.y = 0.35 + (Math.sin(t * 1.2 + i * 0.7) * 0.5 + 0.5) * 1.1;
      });
      stats.forEach((s, i) => {
        s.card.position.z = s.baseZ + Math.sin(t * 1.1 + i * 2) * 0.12;
      });
      root.rotation.z = Math.sin(t * 0.25) * 0.05;
    };
  }

  if (kind === 'chat') {
    const phone = texturedPlane(drawPhone, 2.5, 4);
    root.add(phone);
    root.rotation.y = -0.22;

    const messages = [
      { mine: false, text: 'Hola, ¿tienen cita disponible el sábado?' },
      { mine: true, text: '¡Hola! Sí, el sábado a las 9:00 o a las 11:30. ¿Cuál prefieres?' },
      { mine: false, text: '11:30, porfa' },
      { mine: true, text: 'Listo, quedó agendada. Te mando un recordatorio un día antes.' },
    ];
    const bubbleWidth = 1.75;
    const unitsPerPx = bubbleWidth / BUBBLE.px;
    let top = 1.3;
    const bubbles = messages.map((m, i) => {
      const lines = bubbleLines(m.text);
      const height = (lines * BUBBLE.lineHeight + BUBBLE.pad * 2) * unitsPerPx;
      const mesh = texturedPlane(drawBubble(m.text, m.mine), bubbleWidth, height);
      mesh.position.set(m.mine ? 0.28 : -0.28, top - height / 2, 0.06);
      top -= height + 0.16;
      root.add(mesh);
      return { mesh, at: 0.5 + i * 1.3 };
    });

    const appointment = texturedPlane(drawAppointment, 1.9, 0.9);
    const appointmentGlow = glowSprite(2.6, 0);
    appointment.add(appointmentGlow);
    appointmentGlow.position.z = -0.05;
    root.add(appointment);
    const from = new THREE.Vector3(0.3, top + 0.2, 0.1);
    const to = new THREE.Vector3(1.45, -1.25, 1.1);

    const CYCLE = 9.5;
    update = (t) => {
      const local = t % CYCLE;
      const fade = local > 8.7 ? 1 - (local - 8.7) / 0.8 : 1;
      bubbles.forEach((b) => {
        const k = clamp01((local - b.at) / 0.35);
        b.mesh.scale.setScalar(k > 0 ? easeOutBack(k) : 0.001);
        b.mesh.material.opacity = Math.min(k, fade);
      });
      const k = clamp01((local - 5.9) / 0.9);
      appointment.position.copy(from).lerp(to, easeInOut(k));
      appointment.scale.setScalar(k > 0 ? 0.6 + 0.4 * easeOutBack(k) : 0.001);
      appointment.material.opacity = Math.min(k * 2, fade);
      (appointmentGlow.material as InstanceType<Three['SpriteMaterial']>).opacity = 0.35 * Math.min(k, fade);
      root.rotation.y = -0.22 + Math.sin(t * 0.3) * 0.12;
    };
  }

  if (kind === 'pipeline') {
    const stages = ['Nuevo', 'En conversación', 'Cotizado', 'Cliente'];
    const xs = [-2.25, -0.75, 0.75, 2.25];
    stages.forEach((label, i) => {
      const column = texturedPlane(drawColumn(label, i === stages.length - 1), 1.38, 3.6);
      column.position.set(xs[i], -0.1, 0);
      root.add(column);
    });
    const names = ['María L.', 'Carlos R.', 'Ana P.', 'José M.', 'Sofía G.'];
    const cards = names.map((name, k) => {
      const card = texturedPlane(drawContact(name), 1.18, 0.46);
      const glow = glowSprite(1.7, 0);
      glow.position.z = -0.05;
      card.add(glow);
      root.add(card);
      return { card, glow, phase: k * 1.2, laneY: 1.05 - k * 0.6 };
    });
    root.rotation.x = -0.18;

    // Stay in a stage, hop to the next one, and leave once it becomes a client.
    const STAY = 1;
    const MOVE = 0.5;
    const CYCLE = STAY * 4 + MOVE * 3 + 0.5;
    const place = (u: number) => {
      const appear = clamp01(u / 0.3);
      let clock = u;
      for (let s = 0; s < 4; s++) {
        if (clock < STAY) return { x: xs[s], lift: 0, alpha: appear, stage: s };
        clock -= STAY;
        if (s === 3) return { x: xs[3], lift: 0, alpha: Math.max(0, 1 - clock / 0.5), stage: 3 };
        if (clock < MOVE) {
          const k = easeInOut(clock / MOVE);
          return { x: xs[s] + (xs[s + 1] - xs[s]) * k, lift: Math.sin(k * Math.PI) * 0.6, alpha: 1, stage: s };
        }
        clock -= MOVE;
      }
      return { x: xs[0], lift: 0, alpha: 0, stage: 0 };
    };

    update = (t) => {
      cards.forEach((c) => {
        const p = place((t + c.phase) % CYCLE);
        c.card.position.set(p.x, c.laneY, 0.06 + p.lift);
        c.card.material.opacity = p.alpha;
        (c.glow.material as InstanceType<Three['SpriteMaterial']>).opacity = p.stage === 3 ? 0.35 * p.alpha : 0;
      });
      root.rotation.y = Math.sin(t * 0.25) * 0.15;
    };
  }

  if (kind === 'agent') {
    const coreWire = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 1), accentBasic(0.7));
    (coreWire.material as InstanceType<Three['MeshBasicMaterial']>).wireframe = true;
    const coreMaterial = new THREE.MeshStandardMaterial({ color: colors.surface, emissive: colors.accent, emissiveIntensity: 0.55, roughness: 0.3 });
    redraws.push(() => {
      coreMaterial.color.set(colors.surface);
      coreMaterial.emissive.set(colors.accent);
    });
    const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 2), coreMaterial);
    disposables.push(coreWire.geometry, coreInner.geometry, coreMaterial);
    const coreGlow = glowSprite(3.4, 0.3);
    root.add(coreGlow, coreWire, coreInner);

    const tools = ['WhatsApp', 'Correo', 'Calendario', 'CRM', 'Documentos', 'Tu sitio web'];
    const pills = tools.map((label) => {
      const width = 0.5 + label.length * 0.13;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(width * 220);
      canvas.height = 92;
      const ctx = canvas.getContext('2d')!;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      const redraw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawPill(label)(ctx, colors, canvas.width, canvas.height);
        texture.needsUpdate = true;
      };
      redraw();
      redraws.push(redraw);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
      disposables.push(texture, material);
      const sprite = new THREE.Sprite(material);
      sprite.scale.set(width, width * (canvas.height / canvas.width), 1);
      root.add(sprite);
      return sprite;
    });

    const linePositions = new Float32Array(tools.length * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: colors.accent, transparent: true, opacity: 0.35 });
    accentMaterials.push(lineMaterial);
    disposables.push(lineGeometry, lineMaterial);
    root.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const pulseGeometry = new THREE.SphereGeometry(0.06, 12, 12);
    disposables.push(pulseGeometry);
    const pulseMaterial = accentBasic(1);
    const pulses = tools.map(() => {
      const mesh = new THREE.Mesh(pulseGeometry, pulseMaterial);
      root.add(mesh);
      return mesh;
    });

    const center = new THREE.Vector3();
    update = (t) => {
      coreWire.rotation.set(t * 0.3, t * 0.4, 0);
      coreInner.rotation.set(-t * 0.2, t * 0.25, 0);
      coreGlow.scale.setScalar(3.2 + Math.sin(t * 2) * 0.25);
      pills.forEach((pill, i) => {
        const a = (i / tools.length) * Math.PI * 2 + t * 0.12;
        pill.position.set(Math.cos(a) * 2.75, Math.sin(a) * 1.6, Math.sin(a * 2) * 0.5);
        linePositions.set([0, 0, 0, pill.position.x, pill.position.y, pill.position.z], i * 6);
        // Information flows out to the tools and back to the core.
        const k = (t * 0.5 + i / tools.length) % 1;
        const outward = i % 2 === 0;
        pulses[i].position.copy(center).lerp(pill.position, outward ? k : 1 - k);
      });
      lineGeometry.attributes.position.needsUpdate = true;
    };
  }

  // Theme sync.
  const applyTheme = () => {
    colors = readColors();
    redraws.forEach((r) => r());
    accentMaterials.forEach((m) => m.color.set(colors.accent));
  };
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Parallax toward the pointer.
  const pointer = { x: 0, y: 0 };
  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointerMove);
  const tilt = new THREE.Group();
  scene.remove(root);
  tilt.add(root);
  scene.add(tilt);

  const onResize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 12 : 9;
    camera.updateProjectionMatrix();
  };
  onResize();
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(container);

  const clock = new THREE.Clock();
  const render = () => {
    const t = clock.getElapsedTime();
    update(reducedMotion ? 1 : t);
    tilt.rotation.y += (pointer.x * 0.25 - tilt.rotation.y) * 0.05;
    tilt.rotation.x += (pointer.y * 0.12 - tilt.rotation.x) * 0.05;
    renderer.render(scene, camera);
  };
  if (reducedMotion) render();
  else renderer.setAnimationLoop(render);

  return () => {
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    themeObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
