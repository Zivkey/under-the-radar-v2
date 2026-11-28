"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface ReelItem {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

const DRIFT = 0.075; // radians per second
const SEGMENTS = 48; // horizontal mesh segments per card: a smooth bend

/*
 * Each card is a plane bent onto the inside of a cylinder. The fragment shader
 * crops the image like object-fit: cover, rounds the corners with a
 * distance field (anti-aliased), and fades cards out as they turn away.
 */
const vertexShader = /* glsl */ `
  uniform float uRadius;
  uniform float uAngle;
  varying vec2 vUv;
  varying float vTurn;
  void main() {
    vUv = uv;
    float theta = position.x / uRadius + uAngle;
    vTurn = theta;
    vec3 p = vec3(sin(theta) * uRadius, position.y, -cos(theta) * uRadius);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec2 uSize;      // card size in px
  uniform vec2 uCover;     // uv scale for object-fit: cover
  uniform float uCorner;   // corner radius in px
  uniform vec2 uFade;      // angles where cards start and finish fading out
  varying vec2 vUv;
  varying float vTurn;
  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    vec2 uv = (vUv - 0.5) * uCover + 0.5;
    vec4 color = texture2D(uMap, uv);
    vec2 p = (vUv - 0.5) * uSize;
    float d = roundedBox(p, uSize * 0.5, uCorner);
    float edge = 1.0 - smoothstep(-0.75, 0.75, d);
    float fade = 1.0 - smoothstep(uFade.x, uFade.y, abs(vTurn));
    gl_FragColor = vec4(color.rgb, color.a * edge * fade);
    #include <colorspace_fragment>
  }
`;

/**
 * Images on the inside of a slowly turning cylinder: they curve in from one
 * edge, flatten at the centre and fade away round the other. Rendered with
 * WebGL so the bend is perfectly smooth. The centred image's title shows
 * underneath.
 */
export function CurvedReel({ items, className = "" }: { items: ReelItem[]; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [height, setHeight] = useState(520);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.setAttribute("aria-hidden", "true");
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 20000);
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Sizes depend on the stage; recomputed on resize. The camera sits at the
    // centre of the cylinder, so every card is the same distance away and the
    // wall swells towards the screen edges (height grows by 1 / cos θ).
    const radius = 1000;
    let cardW = 340;
    let cardH = 212;
    let cardAngle = 0.5;
    let step = 0.53;
    let half = 1;
    let geometry = new THREE.PlaneGeometry(1, 1);

    type Card = { mesh: THREE.Mesh; material: THREE.ShaderMaterial; aspect: number };

    const updateCover = (card: Card) => {
      const cardAspect = cardW / cardH;
      const u = card.material.uniforms.uCover.value as THREE.Vector2;
      // object-fit: cover — crop the longer side of the image.
      if (card.aspect > cardAspect) u.set(cardAspect / card.aspect, 1);
      else u.set(1, card.aspect / cardAspect);
    };

    let offset = 0;
    let current = -1;
    const cards: Card[] = [];

    const draw = () => {
      const ring = items.length * step;
      let best = 0;
      let bestAbs = Infinity;
      cards.forEach((card, i) => {
        let angle = (((i * step - offset) % ring) + ring) % ring;
        if (angle > ring / 2) angle -= ring;
        card.material.uniforms.uAngle.value = angle;
        card.mesh.visible = Math.abs(angle) - cardAngle / 2 < half + 0.02;
        if (Math.abs(angle) < bestAbs) {
          bestAbs = Math.abs(angle);
          best = i;
        }
      });
      renderer.render(scene, camera);
      if (best !== current) {
        current = best;
        setActive(best);
      }
    };

    for (const item of items) {
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: null },
          uSize: { value: new THREE.Vector2(1, 1) },
          uCover: { value: new THREE.Vector2(1, 1) },
          uCorner: { value: 40 },
          uFade: { value: new THREE.Vector2(0.3, 1) },
          uRadius: { value: radius },
          uAngle: { value: 0 },
        },
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.visible = false;
      scene.add(mesh);
      const card: Card = { mesh, material, aspect: 16 / 10 };
      cards.push(card);
      loader.load(item.src, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = maxAniso;
        const img = texture.image as { width: number; height: number };
        card.aspect = img.width / img.height;
        material.uniforms.uMap.value = texture;
        updateCover(card);
        draw();
      });
    }

    const layout = () => {
      const w = stage.clientWidth;
      const vh = window.innerHeight;
      const mobile = w < 640;
      const aspect = 1.65;
      // Half the horizontal field of view: wide, like standing inside the wall.
      half = mobile ? 0.8 : 0.93;
      const focal = w / 2 / Math.tan(half); // px
      const swell = 1 / Math.cos(half); // card height at the screen edge vs centre
      // On-screen width of the centred card, kept so the swollen edges fit the screen.
      const centreW = Math.min(mobile ? w * 0.58 : w * 0.26, ((vh * 0.66) / (swell * 1.03)) * aspect);
      const centreH = centreW / aspect;
      cardAngle = 2 * Math.atan(centreW / 2 / focal);
      step = cardAngle + (mobile ? 0.04 : 0.03);
      cardW = cardAngle * radius; // arc length on the cylinder
      cardH = (centreH * radius) / focal;

      const h = Math.round(centreH * swell * 1.03);
      setHeight(h);
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = `${h}px`;

      camera.position.set(0, 0, 0);
      camera.fov = (2 * Math.atan(h / 2 / focal) * 180) / Math.PI;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      geometry.dispose();
      geometry = new THREE.PlaneGeometry(cardW, cardH, SEGMENTS, 1);
      for (const card of cards) {
        card.mesh.geometry = geometry;
        card.material.uniforms.uRadius.value = radius;
        (card.material.uniforms.uSize.value as THREE.Vector2).set(cardW, cardH);
        card.material.uniforms.uCorner.value = cardW * 0.065;
        // Full strength across the centred card, gone just past the screen edge.
        (card.material.uniforms.uFade.value as THREE.Vector2).set(cardAngle * 0.6, half * 1.1);
        updateCover(card);
      }
    };

    layout();
    draw();

    let last = performance.now();
    let running = false;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      offset += DRIFT * dt;
      draw();
    };
    const setRunning = (on: boolean) => {
      if (on === running || reduceMotion) return;
      running = on;
      last = performance.now();
      renderer.setAnimationLoop(on ? loop : null);
    };

    const visibility = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting));
    visibility.observe(stage);
    const resize = new ResizeObserver(() => {
      layout();
      draw();
    });
    resize.observe(stage);

    return () => {
      renderer.setAnimationLoop(null);
      visibility.disconnect();
      resize.disconnect();
      for (const card of cards) {
        (card.material.uniforms.uMap.value as THREE.Texture | null)?.dispose();
        card.material.dispose();
      }
      geometry.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [items]);

  const item = items[active];

  return (
    <div className={className}>
      <div
        ref={stageRef}
        role="img"
        aria-label={`Latest work: ${items.map((i) => i.title).join(", ")}`}
        className="relative w-full overflow-hidden"
        style={{ height }}
      />

      <div key={active} className="mt-6 flex animate-fade flex-col items-center text-center">
        <p className="text-[clamp(1.4rem,2.2vw,2.4rem)] leading-[1.1] tracking-[-0.02em]">{item.title}</p>
        {item.subtitle ? <p className="mt-2 text-[15px] text-paper/55 md:text-[17px]">{item.subtitle}</p> : null}
      </div>
    </div>
  );
}
