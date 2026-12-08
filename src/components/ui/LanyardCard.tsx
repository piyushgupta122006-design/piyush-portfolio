import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, ThreeEvent, useFrame } from '@react-three/fiber';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RapierRigidBody,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { PROFILE } from '../../data/portfolio';

/**
 * Fallback UI if WebGL context cannot be initialized on a constrained device.
 */
class WebGLErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0B0C10]">
          <img
            src={PROFILE.photoUrl}
            alt={PROFILE.name}
            className="w-20 h-20 rounded-2xl object-cover object-top border border-[#FF6B00]/50 mb-3"
          />
          <div className="text-sm font-bold text-white uppercase tracking-wider">{PROFILE.name}</div>
          <div className="text-xs font-mono text-[#FF6B00] mt-1">{PROFILE.role}</div>
          <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{PROFILE.degree} &bull; {PROFILE.brand}</div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Builds crisp 2D canvas texture for front or back face of the 3D credential card.
 */
function useCardFaceTexture(side: 'front' | 'back') {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 1040;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;

    const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const drawBase = (photo?: HTMLImageElement) => {
      // Obsidian base gradient
      const bg = ctx.createLinearGradient(0, 0, 720, 1040);
      bg.addColorStop(0, '#0E1017');
      bg.addColorStop(0.55, '#090A0F');
      bg.addColorStop(1, '#141118');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 720, 1040);

      // Subtle dot grid
      ctx.fillStyle = 'rgba(244, 244, 245, 0.06)';
      for (let gx = 32; gx < 700; gx += 32) {
        for (let gy = 32; gy < 1020; gy += 32) {
          ctx.fillRect(gx, gy, 2, 2);
        }
      }

      // Top solar amber accent bar
      const amberGrad = ctx.createLinearGradient(0, 0, 720, 0);
      amberGrad.addColorStop(0, '#FF6B00');
      amberGrad.addColorStop(0.6, '#FFA043');
      amberGrad.addColorStop(1, '#F59E0B');
      ctx.fillStyle = amberGrad;
      ctx.fillRect(0, 0, 720, 16);

      // Lanyard slot punch graphic
      drawRoundedRect(295, 42, 130, 26, 13);
      ctx.fillStyle = '#050608';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 107, 0, 0.5)';
      ctx.lineWidth = 3;
      ctx.stroke();

      if (side === 'back') {
        // Back design: clean technical brand insignia
        ctx.strokeStyle = 'rgba(255, 107, 0, 0.25)';
        ctx.lineWidth = 2;
        drawRoundedRect(36, 96, 648, 900, 28);
        ctx.stroke();

        ctx.fillStyle = '#FF6B00';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('VERIFIED DEVELOPER PASS', 360, 360);

        ctx.fillStyle = '#F4F4F5';
        ctx.font = '900 58px sans-serif';
        ctx.fillText('piyush.dev', 360, 440);

        ctx.fillStyle = '#A1A1AA';
        ctx.font = '24px monospace';
        ctx.fillText('FULL-STACK & AI SYSTEMS BUILDER', 360, 500);
        ctx.fillText('BNN COLLEGE • BHIWANDI • MH', 360, 545);

        // Decorative bar code
        ctx.fillStyle = 'rgba(244, 244, 245, 0.65)';
        for (let i = 0; i < 42; i++) {
          const bw = (i % 3 === 0 ? 7 : 3);
          ctx.fillRect(140 + i * 11, 760, bw, 75);
        }
        ctx.fillStyle = '#FF6B00';
        ctx.font = '20px monospace';
        ctx.fillText('SYS // ID-2026-SYCS', 360, 880);
        tex.needsUpdate = true;
        return;
      }

      // Front face header
      ctx.fillStyle = '#FF6B00';
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('piyush.dev', 48, 128);

      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('● ACTIVE 2026', 672, 126);

      // Portrait frame
      const px = 48;
      const py = 160;
      const pw = 624;
      const ph = 470;
      ctx.save();
      drawRoundedRect(px, py, pw, ph, 26);
      ctx.clip();
      if (photo && photo.complete && photo.naturalWidth > 0) {
        const imgAspect = photo.naturalWidth / photo.naturalHeight;
        const boxAspect = pw / ph;
        let dw = pw;
        let dh = ph;
        let dx = px;
        let dy = py;
        if (imgAspect > boxAspect) {
          dw = ph * imgAspect;
          dx = px - (dw - pw) / 2;
        } else {
          dh = pw / imgAspect;
          dy = py - (dh - ph) * 0.14; // keep face centered high
        }
        ctx.drawImage(photo, dx, dy, dw, dh);
      } else {
        ctx.fillStyle = '#181A22';
        ctx.fillRect(px, py, pw, ph);
      }
      // Vignette over photo bottom
      const vGrad = ctx.createLinearGradient(0, py + ph - 120, 0, py + ph);
      vGrad.addColorStop(0, 'rgba(9,10,15,0)');
      vGrad.addColorStop(1, 'rgba(9,10,15,0.85)');
      ctx.fillStyle = vGrad;
      ctx.fillRect(px, py, pw, ph);
      ctx.restore();

      // Portrait border
      drawRoundedRect(px, py, pw, ph, 26);
      ctx.strokeStyle = 'rgba(255, 107, 0, 0.55)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Name & Title
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 58px sans-serif';
      ctx.fillText('PIYUSH GUPTA', 48, 710);

      ctx.fillStyle = '#FFA043';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText('Full-Stack & AI Builder', 48, 758);

      // Divider
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.fillRect(48, 795, 624, 2);

      // Academic Metadata footer
      ctx.fillStyle = '#A1A1AA';
      ctx.font = 'bold 21px monospace';
      ctx.fillText('CREDENTIAL', 48, 845);
      ctx.fillStyle = '#F4F4F5';
      ctx.font = 'bold 28px monospace';
      ctx.fillText('BNN College (SYCS)', 48, 886);

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '21px monospace';
      ctx.fillText('piyush.dev • Bhiwandi, Mumbai', 48, 956);

      // Compact QR block graphic bottom right
      ctx.fillStyle = '#FF6B00';
      drawRoundedRect(540, 835, 128, 128, 16);
      ctx.fill();
      ctx.fillStyle = '#07080A';
      const cells = [
        [0, 0], [1, 0], [2, 0], [4, 0], [5, 0],
        [0, 1], [2, 1], [3, 1], [5, 1],
        [0, 2], [1, 2], [2, 2], [4, 2],
        [1, 3], [3, 3], [4, 3], [5, 3],
        [0, 4], [2, 4], [4, 4], [5, 4],
        [0, 5], [1, 5], [3, 5], [5, 5],
      ];
      cells.forEach(([cx, cy]) => {
        ctx.fillRect(558 + cx * 16, 853 + cy * 16, 12, 12);
      });

      tex.needsUpdate = true;
    };

    drawBase();
    setTexture(tex);

    if (side === 'front') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => drawBase(img);
      img.src = PROFILE.photoUrl;
    }

    return () => {
      tex.dispose();
    };
  }, [side]);

  return texture;
}

/**
 * Striped lanyard ribbon CanvasTexture.
 */
function useRibbonTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#12131A';
      ctx.fillRect(0, 0, 128, 512);
      ctx.fillStyle = '#FF6B00';
      ctx.fillRect(10, 0, 8, 512);
      ctx.fillRect(110, 0, 8, 512);

      ctx.save();
      ctx.translate(64, 256);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = 'rgba(244, 244, 245, 0.8)';
      ctx.font = 'bold 26px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('PIYUSH.DEV   •   SYCS', 0, 0);
      ctx.restore();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

const RIBBON_SEGMENTS = 24;

const BandSimulation: React.FC<{ maxSpeed?: number; minSpeed?: number }> = ({
  maxSpeed = 50,
  minSpeed = 10,
}) => {
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);

  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);
  const [hovered, setHovered] = useState(false);

  const frontTex = useCardFaceTexture('front');
  const backTex = useCardFaceTexture('back');
  const ribbonTex = useRibbonTexture();

  // Reusable math vectors to prevent GC stalls per animation frame
  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const claspWorld = useMemo(() => new THREE.Vector3(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);
  const rightVec = useMemo(() => new THREE.Vector3(), []);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ]),
    []
  );

  // Pre-allocated flat ribbon geometry updated smoothly in-place each frame
  const ribbonGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.28, 1, 1, RIBBON_SEGMENTS);
    return geo;
  }, []);

  // Rounded chassis extrude geometry
  const chassisGeo = useMemo(() => {
    const w = 2.04;
    const h = 2.94;
    const r = 0.16;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
  }, []);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.85]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.85]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.85]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.56, 0],
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (card.current) {
        card.current.wakeUp();
        card.current.applyImpulse({ x: 0.45, y: 0, z: 0.12 }, true);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);

    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: Math.max(-0.5, Math.min(0.6, vec.z - dragged.z)),
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current) {
      // Smooth angular tilt relaxation on card
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation() as unknown as THREE.Vector3);
      card.current.setAngvel(
        { x: ang.x * 0.92, y: ang.y - rot.y * 0.25, z: ang.z * 0.92 },
        true
      );

      // Update CatmullRom curve anchors for ribbon strap
      const pFixed = fixed.current.translation();
      const p1 = j1.current.translation();
      const p2 = j2.current.translation();
      const cPos = card.current.translation();
      const cRot = card.current.rotation();
      quat.set(cRot.x, cRot.y, cRot.z, cRot.w);
      claspWorld.set(0, 1.54, 0).applyQuaternion(quat).add(cPos as THREE.Vector3);

      curve.points[0].set(pFixed.x, pFixed.y, pFixed.z);
      curve.points[1].set(p1.x, p1.y, p1.z);
      curve.points[2].set(p2.x, p2.y, p2.z);
      curve.points[3].copy(claspWorld);

      // Update ribbon vertices smoothly in-place
      const posAttr = ribbonGeo.attributes.position as THREE.BufferAttribute;
      const halfWidth = 0.14;
      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const t = i / RIBBON_SEGMENTS;
        const pt = curve.getPoint(t, vec);
        const tangent = curve.getTangent(t, dir);
        // Perpendicular width axis parallel to screen X/Z plane
        rightVec.set(tangent.z, 0, -tangent.x);
        if (rightVec.lengthSq() < 0.0001) rightVec.set(1, 0, 0);
        rightVec.normalize().multiplyScalar(halfWidth);

        const rowIndex = i * 2;
        posAttr.setXYZ(rowIndex, pt.x - rightVec.x, pt.y, pt.z - rightVec.z);
        posAttr.setXYZ(rowIndex + 1, pt.x + rightVec.x, pt.y, pt.z + rightVec.z);
      }
      posAttr.needsUpdate = true;
      ribbonGeo.computeVertexNormals();
      void maxSpeed;
      void minSpeed;
      void safeDelta;
    }
  });

  const segmentProps = {
    type: 'dynamic' as const,
    canSleep: true,
    angularDamping: 2.5,
    linearDamping: 2.2,
  };

  return (
    <>
      <group position={[0, 3.7, 0]}>
        <RigidBody ref={fixed} type="fixed" colliders={false} />
        <RigidBody ref={j1} position={[0.12, -0.82, 0]} colliders={false} {...segmentProps}>
          <BallCollider args={[0.08]} />
        </RigidBody>
        <RigidBody ref={j2} position={[0.2, -1.65, 0]} colliders={false} {...segmentProps}>
          <BallCollider args={[0.08]} />
        </RigidBody>
        <RigidBody ref={j3} position={[0.12, -2.5, 0]} colliders={false} {...segmentProps}>
          <BallCollider args={[0.08]} />
        </RigidBody>

        <RigidBody
          ref={card}
          position={[0.08, -4.05, 0]}
          colliders={false}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[1.05, 1.5, 0.08]} />
          <group
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerUp={(e: ThreeEvent<PointerEvent>) => {
              (e.target as unknown as { releasePointerCapture?: (id: number) => void })?.releasePointerCapture?.(e.pointerId);
              setDragged(false);
            }}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              e.stopPropagation();
              (e.target as unknown as { setPointerCapture?: (id: number) => void })?.setPointerCapture?.(e.pointerId);
              if (card.current) {
                const tr = card.current.translation();
                setDragged(new THREE.Vector3().copy(e.point).sub(vec.set(tr.x, tr.y, tr.z)));
              }
            }}
          >
            {/* Dark Anodized Aluminum / Carbon Body */}
            <mesh geometry={chassisGeo} position={[0, 0, -0.022]} castShadow receiveShadow>
              <meshStandardMaterial color="#181922" metalness={0.65} roughness={0.35} />
            </mesh>

            {/* Front Face */}
            {frontTex && (
              <mesh position={[0, 0, 0.042]}>
                <planeGeometry args={[1.96, 2.84]} />
                <meshStandardMaterial
                  map={frontTex}
                  roughness={0.38}
                  metalness={0.1}
                />
              </mesh>
            )}

            {/* Back Face */}
            {backTex && (
              <mesh position={[0, 0, -0.042]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[1.96, 2.84]} />
                <meshStandardMaterial
                  map={backTex}
                  roughness={0.42}
                  metalness={0.15}
                />
              </mesh>
            )}

            {/* Top Metal Clasp & Amber Pin */}
            <mesh position={[0, 1.54, 0]}>
              <cylinderGeometry args={[0.12, 0.14, 0.22, 16]} />
              <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 1.66, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.1, 0.026, 12, 24]} />
              <meshStandardMaterial color="#FF6B00" metalness={0.7} roughness={0.25} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Dynamic Ribbon Mesh */}
      <mesh geometry={ribbonGeo} frustumCulled={false}>
        <meshStandardMaterial
          map={ribbonTex}
          roughness={0.55}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
};

export const LanyardCard: React.FC<{ className?: string }> = ({
  className = 'h-[430px] sm:h-[500px]',
}) => {
  return (
    <div
      className={`relative w-full ${className} bg-gradient-to-b from-[#0D0F16] via-[#090A0F] to-[#07080A] overflow-hidden select-none`}
    >
      {/* Subtle Solar Amber Halo behind card */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-64 h-64 rounded-full bg-[#FF6B00]/14 blur-[80px]" />
      </div>

      <WebGLErrorBoundary>
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-400">
              Initializing 3D Rapier Physics...
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, -0.35, 10.6], fov: 29 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={1.35} />
            <directionalLight position={[4, 6, 8]} intensity={1.8} color="#FFFFFF" />
            <directionalLight position={[-4, 2, 5]} intensity={1.1} color="#FFA043" />
            <pointLight position={[0, -2, 4]} intensity={0.9} color="#FF6B00" />
            <Physics gravity={[0, -32, 0]} timeStep={1 / 60}>
              <BandSimulation />
            </Physics>
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
};

export default LanyardCard;
