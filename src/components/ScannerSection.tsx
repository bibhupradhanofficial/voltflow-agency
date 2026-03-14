import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './ScannerSection.css';

const codeChars =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789(){}[]<>;:,._-+=!@#$%^&*|\\/\"'`~?";

const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr: string[]) => arr[randInt(0, arr.length - 1)];

const generateCode = (width: number, height: number) => {
  const header = [
    "// compiled preview • scanner demo",
    "/* generated for visual effect – not executed */",
    "const SCAN_WIDTH = 8;",
    "const FADE_ZONE = 35;",
    "const MAX_PARTICLES = 2500;",
    "const TRANSITION = 0.05;",
  ];

  const helpers = [
    "function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }",
    "function lerp(a, b, t) { return a + (b - a) * t; }",
    "const now = () => performance.now();",
    "function rng(min, max) { return Math.random() * (max - min) + min; }",
  ];

  const particleBlock = (idx: number) => [
    `class Particle${idx} {`,
    "  constructor(x, y, vx, vy, r, a) {",
    "    this.x = x; this.y = y;",
    "    this.vx = vx; this.vy = vy;",
    "    this.r = r; this.a = a;",
    "  }",
    "  step(dt) { this.x += this.vx * dt; this.y += this.vy * dt; }",
    "}",
  ];

  const scannerBlock = [
    "const scanner = {",
    "  x: Math.floor(window.innerWidth / 2),",
    "  width: SCAN_WIDTH,",
    "  glow: 3.5,",
    "};",
    "",
    "function drawParticle(ctx, p) {",
    "  ctx.globalAlpha = clamp(p.a, 0, 1);",
    "  ctx.drawImage(gradient, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);",
    "}",
  ];

  const loopBlock = [
    "function tick(t) {",
    "  // requestAnimationFrame(tick);",
    "  const dt = 0.016;",
    "  // update & render",
    "}",
  ];

  const misc = [
    "const state = { intensity: 1.2, particles: MAX_PARTICLES };",
    "const bounds = { w: window.innerWidth, h: 300 };",
    "const gradient = document.createElement('canvas');",
    "const ctx = gradient.getContext('2d');",
    "ctx.globalCompositeOperation = 'lighter';",
    "// ascii overlay is masked with a 3-phase gradient",
  ];

  const library: string[] = [];
  header.forEach((l) => library.push(l));
  helpers.forEach((l) => library.push(l));
  for (let b = 0; b < 3; b++)
    particleBlock(b).forEach((l) => library.push(l));
  scannerBlock.forEach((l) => library.push(l));
  loopBlock.forEach((l) => library.push(l));
  misc.forEach((l) => library.push(l));

  for (let i = 0; i < 40; i++) {
    const n1 = randInt(1, 9);
    const n2 = randInt(10, 99);
    library.push(`const v${i} = (${n1} + ${n2}) * 0.${randInt(1, 9)};`);
  }
  for (let i = 0; i < 20; i++) {
    library.push(
      `if (state.intensity > ${1 + (i % 3)}) { scanner.glow += 0.01; }`
    );
  }

  let flow = library.join(" ");
  flow = flow.replace(/\s+/g, " ").trim();
  const totalChars = width * height;
  while (flow.length < totalChars + width) {
    const extra = pick(library).replace(/\s+/g, " ").trim();
    flow += " " + extra;
  }

  let out = "";
  let offset = 0;
  for (let row = 0; row < height; row++) {
    let line = flow.slice(offset, offset + width);
    if (line.length < width) line = line + " ".repeat(width - line.length);
    out += line + (row < height - 1 ? "\n" : "");
    offset += width;
  }
  return out;
};

const calculateCodeDimensions = (cardWidth: number, cardHeight: number) => {
  const fontSize = 11;
  const lineHeight = 13;
  const charWidth = 6;
  const width = Math.floor(cardWidth / charWidth);
  const height = Math.floor(cardHeight / lineHeight);
  return { width, height, fontSize, lineHeight };
};

const cardImages = [
  "https://cdn.prod.website-files.com/68789c86c8bc802d61932544/689f20b5e654d1341fb06f8_4.1.png",
  "https://cdn.prod.website-files.com/68789c86c8bc802d61932544/689f20b5a080a31ee7154b19_1.png",
  "https://cdn.prod.website-files.com/68789c86c8bc802d61932544/689f20b5c1e4919fd69672b8_3.png",
  "https://cdn.prod.website-files.com/68789c86c8bc802d61932544/689f20b5f6a5e232e7beb4be_2.png",
  "https://cdn.prod.website-files.com/68789c86c8bc802d61932544/689f20b5bea2f1b07392d936_4.png",
];

const ScannerSection = () => {
  const cardLineRef = useRef<HTMLDivElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const scannerCanvasRef = useRef<HTMLCanvasElement>(null);
  const [speed, setSpeed] = useState(150);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(-1);

  // Controller State Refs
  const state = useRef({
    position: 0,
    velocity: 120,
    direction: -1,
    isAnimating: true,
    isDragging: false,
    lastTime: 0,
    lastMouseX: 0,
    mouseVelocity: 0,
    containerWidth: 0,
    cardLineWidth: 0,
    scanningActive: false,
  });

  useEffect(() => {
    state.current.isAnimating = !isPaused;
  }, [isPaused]);

  useEffect(() => {
    state.current.direction = direction;
  }, [direction]);

  useEffect(() => {
    if (!cardLineRef.current || !particleCanvasRef.current || !scannerCanvasRef.current) return;

    // --- Particle System ---
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      -window.innerWidth / 2,
      window.innerWidth / 2,
      125,
      -125,
      1,
      1000
    );
    camera.position.z = 100;
    camera.position.x = 100; // Shift camera right so world origin moves left by 100px

    const renderer = new THREE.WebGLRenderer({
      canvas: particleCanvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, 250);
    renderer.setClearColor(0x000000, 0);

    const particleCount = 400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);

    const particleCanvas = document.createElement("canvas");
    particleCanvas.width = 100;
    particleCanvas.height = 100;
    const pCtx = particleCanvas.getContext("2d")!;
    const half = 50;
    const gradient = pCtx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0.025, "#fff");
    gradient.addColorStop(0.1, `hsl(217, 61%, 33%)`);
    gradient.addColorStop(0.25, `hsl(217, 64%, 6%)`);
    gradient.addColorStop(1, "transparent");
    pCtx.fillStyle = gradient;
    pCtx.beginPath();
    pCtx.arc(half, half, half, 0, Math.PI * 2);
    pCtx.fill();
    const texture = new THREE.CanvasTexture(particleCanvas);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * window.innerWidth * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 250;
      positions[i * 3 + 2] = 0;
      colors[i * 3] = 1;
      colors[i * 3 + 1] = 1;
      colors[i * 3 + 2] = 1;
      const orbitRadius = Math.random() * 200 + 100;
      sizes[i] = (Math.random() * (orbitRadius - 60) + 60) / 8;
      velocities[i] = Math.random() * 60 + 30;
      alphas[i] = (Math.random() * 8 + 2) / 10;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        pointTexture: { value: texture },
        size: { value: 15.0 },
      },
      vertexShader: `
        attribute float alpha;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float size;
        void main() {
          vAlpha = alpha;
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform sampler2D pointTexture;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          gl_FragColor = vec4(vColor, vAlpha) * texture2D(pointTexture, gl_PointCoord);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- Scanner Logic ---
    const sCanvas = scannerCanvasRef.current;
    const sCtx = sCanvas.getContext("2d")!;
    let scannerParticles: any[] = [];
    let scannerParticleCount = 0;
    const baseMaxParticles = 800;
    const baseIntensity = 0.8;
    const scanTargetIntensity = 1.8;
    const scanTargetParticles = 2500;
    const transitionSpeed = 0.05;

    let currentIntensity = baseIntensity;
    let currentMaxParticles = baseMaxParticles;
    let currentGlowIntensity = 1;

    const createScannerParticle = (centerX: number, height: number, intensity: number) => {
      const speedMultiplier = 1 + (intensity / baseIntensity - 1) * 1.2;
      const sizeMultiplier = 1 + (intensity / baseIntensity - 1) * 0.7;
      return {
        x: centerX + (Math.random() - 0.5) * 3,
        y: Math.random() * height,
        vx: (Math.random() * 0.8 + 0.2) * speedMultiplier,
        vy: (Math.random() * 0.3 - 0.15) * speedMultiplier,
        radius: (Math.random() * 0.6 + 0.4) * sizeMultiplier,
        alpha: Math.random() * 0.4 + 0.6,
        originalAlpha: Math.random() * 0.4 + 0.6,
        life: 1.0,
        decay: (Math.random() * 0.02 + 0.005) * (2 - (intensity / baseIntensity) * 0.5),
        time: 0,
        twinkleSpeed: Math.random() * 0.06 + 0.02,
        twinkleAmount: Math.random() * 0.15 + 0.1,
      };
    };

    const gCanvas = document.createElement("canvas");
    gCanvas.width = 16;
    gCanvas.height = 16;
    const gCtx = gCanvas.getContext("2d")!;
    const grad = gCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.3, "rgba(196, 181, 253, 0.8)");
    grad.addColorStop(0.7, "rgba(139, 92, 246, 0.4)");
    grad.addColorStop(1, "transparent");
    gCtx.fillStyle = grad;
    gCtx.beginPath();
    gCtx.arc(8, 8, 8, 0, Math.PI * 2);
    gCtx.fill();

    // --- Main Animation Loop ---
    let frameId: number;
    const animate = (time: number) => {
      const deltaTime = (time - state.current.lastTime) / 1000;
      state.current.lastTime = time;

      // Update Card Position
      if (state.current.isAnimating && !state.current.isDragging) {
        if (state.current.velocity > 40) state.current.velocity *= 0.95;
        else state.current.velocity = 40;

        state.current.position += state.current.velocity * state.current.direction * deltaTime;

        if (state.current.position < -state.current.cardLineWidth) {
          state.current.position = state.current.containerWidth;
        } else if (state.current.position > state.current.containerWidth) {
          state.current.position = -state.current.cardLineWidth;
        }

        if (cardLineRef.current) {
          cardLineRef.current.style.transform = `translateX(${state.current.position}px)`;
        }
        setSpeed(Math.round(state.current.velocity));
      }

      // Update Clipping
      const scannerX = window.innerWidth / 2 - 100;
      const scannerWidth = 8;
      const sLeft = scannerX - scannerWidth / 2;
      const sRight = scannerX + scannerWidth / 2;
      let anyScanning = false;

      const wrappers = cardLineRef.current?.querySelectorAll(".card-wrapper");
      wrappers?.forEach((wrapper: any) => {
        const rect = wrapper.getBoundingClientRect();
        const cLeft = rect.left;
        const cRight = rect.right;
        const cWidth = rect.width;
        const normalCard = wrapper.querySelector(".card-normal");
        const asciiCard = wrapper.querySelector(".card-ascii");

        if (cLeft < sRight && cRight > sLeft) {
          anyScanning = true;
          const intersectLeft = Math.max(sLeft - cLeft, 0);
          const intersectRight = Math.min(sRight - cLeft, cWidth);
          normalCard.style.setProperty("--clip-right", `${(intersectLeft / cWidth) * 100}%`);
          asciiCard.style.setProperty("--clip-left", `${(intersectRight / cWidth) * 100}%`);

          if (!wrapper.hasAttribute("data-scanned") && intersectLeft > 0) {
            wrapper.setAttribute("data-scanned", "true");
            const effect = document.createElement("div");
            effect.className = "scan-effect";
            wrapper.appendChild(effect);
            setTimeout(() => effect.remove(), 600);
          }
        } else {
          if (cRight < sLeft) {
            normalCard.style.setProperty("--clip-right", "100%");
            asciiCard.style.setProperty("--clip-left", "100%");
          } else {
            normalCard.style.setProperty("--clip-right", "0%");
            asciiCard.style.setProperty("--clip-left", "0%");
          }
          wrapper.removeAttribute("data-scanned");
        }
      });
      state.current.scanningActive = anyScanning;

      // Render Particles (Three.js)
      const pAttribs = points.geometry.attributes;
      const pPositions = pAttribs.position.array as Float32Array;
      const pAlphas = pAttribs.alpha.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] += velocities[i] * 0.016;
        if (pPositions[i * 3] > window.innerWidth / 2 + 100) {
          pPositions[i * 3] = -window.innerWidth / 2 - 100;
          pPositions[i * 3 + 1] = (Math.random() - 0.5) * 250;
        }
        pPositions[i * 3 + 1] += Math.sin(time * 0.001 + i * 0.1) * 0.5;
        if (Math.random() < 0.1) {
          alphas[i] = Math.max(0.2, Math.min(1.0, alphas[i] + (Math.random() - 0.5) * 0.1));
        }
      }
      pAttribs.position.needsUpdate = true;
      pAttribs.alpha.needsUpdate = true;
      renderer.render(scene, camera);

      // Render Scanner (Canvas 2D)
      const targetInt = state.current.scanningActive ? scanTargetIntensity : baseIntensity;
      const targetMax = state.current.scanningActive ? scanTargetParticles : baseMaxParticles;
      currentIntensity += (targetInt - currentIntensity) * transitionSpeed;
      currentMaxParticles += (targetMax - currentMaxParticles) * transitionSpeed;

      sCtx.globalCompositeOperation = "source-over";
      sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);

      // Draw Light Bar
      const h = sCanvas.height;
      const w = sCanvas.width;
      const centerX = w / 2 - 100;
      const fadeZone = state.current.scanningActive ? 35 : 60;

      const vGrad = sCtx.createLinearGradient(0, 0, 0, h);
      vGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      vGrad.addColorStop(fadeZone / h, "rgba(255, 255, 255, 1)");
      vGrad.addColorStop(1 - fadeZone / h, "rgba(255, 255, 255, 1)");
      vGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

      sCtx.globalCompositeOperation = "lighter";
      const targetGlow = state.current.scanningActive ? 3.5 : 1;
      currentGlowIntensity += (targetGlow - currentGlowIntensity) * transitionSpeed;

      const coreGrad = sCtx.createLinearGradient(centerX - 1.5, 0, centerX + 1.5, 0);
      coreGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      coreGrad.addColorStop(0.5, `rgba(255, 255, 255, ${currentGlowIntensity})`);
      coreGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      sCtx.fillStyle = coreGrad;
      sCtx.fillRect(centerX - 1.5, 0, 3, h);

      // Scanner Particles
      for (let i = 0; i < scannerParticleCount; i++) {
        const p = scannerParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.time++;
        p.alpha = p.originalAlpha * p.life + Math.sin(p.time * p.twinkleSpeed) * p.twinkleAmount;
        p.life -= p.decay;

        if (p.x > w + 10 || p.life <= 0) {
          scannerParticles[i] = createScannerParticle(centerX, h, currentIntensity);
        }

        let fade = 1;
        if (p.y < fadeZone) fade = p.y / fadeZone;
        else if (p.y > h - fadeZone) fade = (h - p.y) / fadeZone;
        sCtx.globalAlpha = Math.max(0, p.alpha * fade);
        sCtx.drawImage(gCanvas, p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2);
      }

      if (Math.random() < currentIntensity && scannerParticleCount < currentMaxParticles) {
        scannerParticles.push(createScannerParticle(centerX, h, currentIntensity));
        scannerParticleCount++;
      }

      frameId = requestAnimationFrame(animate);
    };

    // --- Interaction Handlers ---
    const cardLine = cardLineRef.current;

    // Initial Setup
    state.current.containerWidth = cardLine.parentElement?.offsetWidth || window.innerWidth;
    state.current.cardLineWidth = (400 + 60) * 30; // 30 cards
    state.current.position = state.current.containerWidth;

    const startDrag = (e: any) => {
      state.current.isDragging = true;
      state.current.lastMouseX = e.clientX || e.touches?.[0]?.clientX;
      state.current.mouseVelocity = 0;
      cardLine.style.animation = "none";
      cardLine.classList.add("dragging");
    };

    const onDrag = (e: any) => {
      if (!state.current.isDragging) return;
      const x = e.clientX || e.touches?.[0]?.clientX;
      const deltaX = x - state.current.lastMouseX;
      state.current.position += deltaX;
      state.current.mouseVelocity = deltaX * 60;
      state.current.lastMouseX = x;
      cardLine.style.transform = `translateX(${state.current.position}px)`;
    };

    const endDrag = () => {
      if (!state.current.isDragging) return;
      state.current.isDragging = false;
      cardLine.classList.remove("dragging");
      if (Math.abs(state.current.mouseVelocity) > 40) {
        state.current.velocity = Math.abs(state.current.mouseVelocity);
        state.current.direction = state.current.mouseVelocity > 0 ? 1 : -1;
        setDirection(state.current.direction);
      }
    };

    cardLine.addEventListener("mousedown", startDrag);
    document.addEventListener("mousemove", onDrag);
    document.addEventListener("mouseup", endDrag);
    cardLine.addEventListener("touchstart", startDrag, { passive: false });
    document.addEventListener("touchmove", onDrag, { passive: false });
    document.addEventListener("touchend", endDrag);

    // Initial Resize
    const handleResize = () => {
      state.current.containerWidth = cardLine.parentElement?.offsetWidth || window.innerWidth;
      renderer.setSize(window.innerWidth, 250);
      sCanvas.width = window.innerWidth;
      camera.left = -window.innerWidth / 2;
      camera.right = window.innerWidth / 2;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", handleResize);

    frameId = requestAnimationFrame(animate);

    // Ascii Glitch Interval
    const asciiInterval = setInterval(() => {
      const asciiEls = cardLine.querySelectorAll(".ascii-content");
      asciiEls.forEach((el: any) => {
        if (Math.random() < 0.15) {
          const { width, height } = calculateCodeDimensions(400, 250);
          el.textContent = generateCode(width, height);
        }
      });
    }, 200);

    return () => {
      cancelAnimationFrame(frameId);
      clearInterval(asciiInterval);
      window.removeEventListener("resize", handleResize);
      cardLine.removeEventListener("mousedown", startDrag);
      document.removeEventListener("mousemove", onDrag);
      document.removeEventListener("mouseup", endDrag);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  const cards = Array.from({ length: 30 }).map((_, i) => {
    const { width, height } = calculateCodeDimensions(400, 250);
    return {
      id: i,
      image: cardImages[i % cardImages.length],
      code: generateCode(width, height)
    };
  });

  return (
    <section className="scanner-section">

      <div className="speed-indicator">
        Speed: <span>{speed}</span> px/s
      </div>

      <div className="section-header text-center mb-16 px-4">
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-4">
          No Need to <span className="text-primary italic">Burn</span> Your Credit Card Money.
        </h2>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          We leverage hyper-efficient workflows and AI-native systems to deliver premium results without the traditional agency overhead.
        </p>
      </div>

      <div className="container">
        <canvas id="particleCanvas" ref={particleCanvasRef} style={{ left: "-3px" }}></canvas>
        <canvas id="scannerCanvas" ref={scannerCanvasRef} height={300}></canvas>

        <div className="scanner"></div>

        <div className="card-stream" id="cardStream">
          <div className="card-line" ref={cardLineRef} id="cardLine">
            {cards.map((card) => (
              <div key={card.id} className="card-wrapper">
                <div className="card card-normal">
                  <img
                    src={card.image}
                    className="card-image"
                    alt="Credit Card"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      const canvas = document.createElement("canvas");
                      canvas.width = 400;
                      canvas.height = 250;
                      const ctx = canvas.getContext("2d")!;
                      const gradient = ctx.createLinearGradient(0, 0, 400, 250);
                      gradient.addColorStop(0, "#BFF549");
                      gradient.addColorStop(1, "#171717");
                      ctx.fillStyle = gradient;
                      ctx.fillRect(0, 0, 400, 250);
                      target.src = canvas.toDataURL();
                    }}
                  />
                </div>
                <div className="card card-ascii">
                  <div className="ascii-content">{card.code}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScannerSection;
