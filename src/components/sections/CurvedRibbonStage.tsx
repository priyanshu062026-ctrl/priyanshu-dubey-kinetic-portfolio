import { Component, type MutableRefObject, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface ShowcaseImageItem {
  id: string;
  src: string;
  alt: string;
}

export const SHOWCASE_TEMP_IMAGES: readonly ShowcaseImageItem[] = [
  { id: 'lp-1', src: '/screenshots/promptx-site.png', alt: 'PromptX landing page design' },
  { id: 'lp-2', src: '/screenshots/catchy-world-site.png', alt: 'Catchy World landing page design' },
  { id: 'lp-3', src: '/screenshots/whereishumour-site.png', alt: 'Where Is Humour landing page design' },
  { id: 'lp-4', src: '/screenshots/prid-labs-portal.png', alt: 'PriD Labs landing page design' },
] as const;

export type RibbonDirection = 'bottom-left-to-top-right' | 'top-left-to-bottom-right';

const CAMERA_Z = 5.2;
const CAMERA_FOV = 42;
const VIEWPORT_HEIGHT_AT_Z0 = 2 * Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180) * CAMERA_Z;
const CURVE_STRENGTH = 0.22;
const CARD_Y_OFFSET = 0.4;
const START_GAP_OFFSET = -0.42;

const VERTEX_SHADER = `
  uniform float uFlatHalf;
  uniform float uCurveStrength;
  uniform float uVelocity;
  uniform float uDirection;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    float absX = abs(worldPos.x);
    float edge = max(0.0, absX - uFlatHalf);
    float signX = worldPos.x >= 0.0 ? 1.0 : -1.0;

    // Smooth S-ribbon curve outside the flat center plateau
    if (edge > 0.0001) {
      worldPos.y += signX * pow(edge, 1.55) * uCurveStrength * uDirection;
      worldPos.z -= pow(edge, 1.4) * 0.14;
    }
    worldPos.y += sin(worldPos.x * 0.75) * uVelocity * 0.08;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHasTexture;
  varying vec2 vUv;

  void main() {
    if (uHasTexture < 0.5) {
      gl_FragColor = vec4(0.91, 0.91, 0.89, 1.0);
      return;
    }
    gl_FragColor = texture2D(uTexture, vUv);
  }
`;

interface RibbonCardMeshProps {
  src: string;
  index: number;
  totalCount: number;
  cardWidth: number;
  cardHeight: number;
  gap: number;
  direction: RibbonDirection;
  scrollProgressRef: MutableRefObject<number>;
}

function RibbonCardMesh({
  src,
  index,
  totalCount,
  cardWidth,
  cardHeight,
  gap,
  direction,
  scrollProgressRef,
}: RibbonCardMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const smoothedProgressRef = useRef(0);
  const prevProgressRef = useRef(0);
  const dirSign = direction === 'top-left-to-bottom-right' ? -1 : 1;
  const startX = START_GAP_OFFSET * gap;

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: null },
        uHasTexture: { value: 0 },
        uFlatHalf: { value: cardWidth * 0.48 },
        uCurveStrength: { value: CURVE_STRENGTH },
        uVelocity: { value: 0 },
        uDirection: { value: dirSign },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });
  }, [cardWidth, dirSign]);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(src, (texture) => {
      if (!active) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.needsUpdate = true;
      material.uniforms.uTexture.value = texture;
      material.uniforms.uHasTexture.value = 1;
    });

    return () => {
      active = false;
      const tex = material.uniforms.uTexture.value as THREE.Texture | null;
      if (tex) tex.dispose();
      material.dispose();
    };
  }, [src, material]);

  useFrame((_, delta) => {
    const target = scrollProgressRef.current;
    const damp = 1 - Math.exp(-10 * Math.min(delta, 0.05));
    smoothedProgressRef.current = THREE.MathUtils.lerp(
      smoothedProgressRef.current,
      target,
      damp
    );

    const velocity = THREE.MathUtils.clamp(
      (smoothedProgressRef.current - prevProgressRef.current) * 24,
      -1,
      1
    );
    prevProgressRef.current = smoothedProgressRef.current;
    material.uniforms.uVelocity.value = velocity;

    if (meshRef.current) {
      const totalTravel = (totalCount - 1.35) * gap;
      meshRef.current.position.x =
        dirSign * (startX + index * gap - smoothedProgressRef.current * totalTravel);
    }
  });

  return (
    <mesh
      ref={meshRef}
      material={material}
      position={[dirSign * (startX + index * gap), CARD_Y_OFFSET, 0]}
    >
      <planeGeometry args={[cardWidth, cardHeight, 40, 20]} />
    </mesh>
  );
}

function CurvedRibbonScene({
  images,
  direction,
  scrollProgressRef,
}: {
  images: readonly ShowcaseImageItem[];
  direction: RibbonDirection;
  scrollProgressRef: MutableRefObject<number>;
}) {
  const { viewport } = useThree();
  const cardWidth = Math.min(Math.max(viewport.width * 0.37, 2.0), 2.85);
  const cardHeight = cardWidth * 0.625;
  const gap = cardWidth * 1.05;

  return (
    <group>
      {images.map((item, index) => (
        <RibbonCardMesh
          key={item.id}
          src={item.src}
          index={index}
          totalCount={images.length}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          gap={gap}
          direction={direction}
          scrollProgressRef={scrollProgressRef}
        />
      ))}
    </group>
  );
}

/**
 * 2D Canvas S-ribbon renderer used only if WebGL context creation fails.
 * Mirrors the exact vertex shader S-curve and scroll-driven horizontal travel.
 */
function Ribbon2DCanvasFallback({
  images,
  direction,
  scrollProgressRef,
  active,
}: {
  images: readonly ShowcaseImageItem[];
  direction: RibbonDirection;
  scrollProgressRef: MutableRefObject<number>;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let mounted = true;
    let rafId = 0;
    let smoothed = scrollProgressRef.current;
    let prevSmoothed = smoothed;
    let lastTime = performance.now();
    let needsDraw = true;

    const loadedImgs: (HTMLImageElement | null)[] = images.map(() => null);
    images.forEach((item, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (!mounted) return;
        loadedImgs[idx] = img;
        needsDraw = true;
        scheduleDraw();
      };
      img.src = item.src;
    });

    const dirSign = direction === 'top-left-to-bottom-right' ? -1 : 1;
    const STRIPS = 48;
    let flatHalfGlobal = 1.0;

    const evalRibbonPoint = (worldX: number, velocity: number) => {
      const absX = Math.abs(worldX);
      const edge = Math.max(0, absX - flatHalfGlobal);
      const signX = worldX >= 0 ? 1 : -1;
      let worldY = CARD_Y_OFFSET;
      let worldZ = 0;
      if (edge > 0.0001) {
        worldY += signX * Math.pow(edge, 1.55) * CURVE_STRENGTH * dirSign;
        worldZ -= Math.pow(edge, 1.4) * 0.14;
      }
      worldY += Math.sin(worldX * 0.75) * velocity * 0.08;
      return { worldY, worldZ };
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        needsDraw = true;
        scheduleDraw();
      }
    };

    const draw = (now: number) => {
      rafId = 0;
      if (!mounted || !active) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;
      if (cssW <= 0 || cssH <= 0) return;

      const target = scrollProgressRef.current;
      const diff = target - smoothed;
      const damp = 1 - Math.exp(-10 * dt);
      smoothed += diff * damp;
      const velocity = Math.max(-1, Math.min(1, (smoothed - prevSmoothed) * 24));
      prevSmoothed = smoothed;

      const pxPerUnit = cssH / VIEWPORT_HEIGHT_AT_Z0;
      const viewportW = cssW / pxPerUnit;
      const cardWidth = Math.min(Math.max(viewportW * 0.37, 2.0), 2.85);
      const cardHeight = cardWidth * 0.625;
      const gap = cardWidth * 1.05;
      const flatHalf = cardWidth * 0.48;
      flatHalfGlobal = flatHalf;
      const startX = START_GAP_OFFSET * gap;
      const totalTravel = (images.length - 1.35) * gap;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      for (let idx = 0; idx < images.length; idx++) {
        const cardCenterX = dirSign * (startX + idx * gap - smoothed * totalTravel);
        if (Math.abs(cardCenterX) > viewportW * 0.8 + cardWidth * 0.6) continue;

        const img = loadedImgs[idx];

        for (let s = 0; s < STRIPS; s++) {
          const u0 = s / STRIPS;
          const u1 = (s + 1) / STRIPS;
          const wx0 = cardCenterX + (u0 - 0.5) * cardWidth;
          const wx1 = cardCenterX + (u1 - 0.5) * cardWidth;
          const p0 = evalRibbonPoint(wx0, velocity);
          const p1 = evalRibbonPoint(wx1, velocity);

          const persp0 = CAMERA_Z / (CAMERA_Z - p0.worldZ);
          const persp1 = CAMERA_Z / (CAMERA_Z - p1.worldZ);
          const x0 = cssW * 0.5 + wx0 * persp0 * pxPerUnit;
          const y0 = cssH * 0.5 - p0.worldY * persp0 * pxPerUnit;
          const x1 = cssW * 0.5 + wx1 * persp1 * pxPerUnit;
          const y1 = cssH * 0.5 - p1.worldY * persp1 * pxPerUnit;

          const h0 = cardHeight * persp0 * pxPerUnit;
          const h1 = cardHeight * persp1 * pxPerUnit;
          const dx = Math.max(0.5, x1 - x0);
          const dy = y1 - y0;
          const skewY = dy / dx;
          const avgH = (h0 + h1) * 0.5;

          ctx.save();
          ctx.translate(x0, y0 - h0 * 0.5);
          ctx.transform(1, skewY, 0, 1, 0, 0);
          if (img && img.naturalWidth > 0) {
            const sx = u0 * img.naturalWidth;
            const sw = Math.max(1, (u1 - u0) * img.naturalWidth);
            ctx.drawImage(img, sx, 0, sw, img.naturalHeight, 0, 0, dx + 0.75, avgH);
          } else {
            ctx.fillStyle = '#E8E8E3';
            ctx.fillRect(0, 0, dx + 0.75, avgH);
          }
          ctx.restore();
        }
      }

      needsDraw = false;
      if (Math.abs(target - smoothed) > 0.0002 || Math.abs(velocity) > 0.001) {
        scheduleDraw();
      }
    };

    const scheduleDraw = () => {
      if (!mounted || !active || rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      if (active) {
        needsDraw = true;
        scheduleDraw();
      }
    };

    resize();
    if (active && needsDraw) {
      scheduleDraw();
    }

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      mounted = false;
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [images, direction, scrollProgressRef, active]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function StaticFallbackGrid({
  images,
}: {
  images: readonly ShowcaseImageItem[];
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-[1440px] mx-auto px-6 md:px-12">
      {images.map((item) => (
        <div
          key={item.id}
          className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-black/15 bg-[#ECECE8]"
        >
          <img
            src={item.src}
            alt={item.alt}
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}

export function StaticShowcaseSection({
  id,
  title,
  images,
}: {
  id?: string;
  title: string;
  images: readonly ShowcaseImageItem[];
}) {
  return (
    <section
      id={id}
      className="relative w-full bg-[#F4F4F2] text-[#121212] py-20"
    >
      <StaticFallbackGrid images={images} />
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#121212]">
          {title}
        </h2>
      </div>
    </section>
  );
}

interface CurvedRibbonStageProps {
  title: string;
  images: readonly ShowcaseImageItem[];
  direction?: RibbonDirection;
  scrollProgressRef: MutableRefObject<number>;
  active?: boolean;
}

export function CurvedRibbonStage({
  title,
  images,
  direction = 'bottom-left-to-top-right',
  scrollProgressRef,
  active = true,
}: CurvedRibbonStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRender = active && isInView;

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full flex flex-col justify-end overflow-hidden bg-[#F4F4F2]"
    >
      {/* Full-bleed WebGL Curved Ribbon Canvas (with 2D Canvas S-ribbon fallback) */}
      <div className="absolute inset-0 pointer-events-none">
        <WebGLErrorBoundary
          fallback={
            <Ribbon2DCanvasFallback
              images={images}
              direction={direction}
              scrollProgressRef={scrollProgressRef}
              active={shouldRender}
            />
          }
        >
          <Canvas
            frameloop={shouldRender ? 'always' : 'never'}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, CAMERA_Z], fov: CAMERA_FOV }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <CurvedRibbonScene
              images={images}
              direction={direction}
              scrollProgressRef={scrollProgressRef}
            />
          </Canvas>
        </WebGLErrorBoundary>
      </div>

      {/* Bottom-Left Bold Heading */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-8 md:pb-12 pointer-events-none">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[-0.03em] leading-none text-[#121212]">
          {title}
        </h2>
      </div>
    </div>
  );
}
