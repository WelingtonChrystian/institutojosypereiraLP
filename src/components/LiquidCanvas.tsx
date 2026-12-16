import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const fragment = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uMouse;
uniform vec2 uRes;
uniform vec2 uImg;
uniform float uTime;
uniform float uStrength;
varying vec2 vUv;

vec2 cover(vec2 uv) {
  float rs = uRes.x / uRes.y;
  float ri = uImg.x / uImg.y;
  vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
  return (uv - 0.5) * s + 0.5;
}

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
  vec2 d = (uv - uMouse) * aspect;
  float dist = length(d);
  float r = smoothstep(0.38, 0.0, dist) * uStrength;
  vec2 dir = d / max(dist, 1e-4);

  float ripple = sin(dist * 22.0 - uTime * 2.2) * 0.010 * r;
  vec2 off = dir * ripple - d * 0.07 * r;
  off += vec2(sin(uv.y * 5.0 + uTime * 0.35), cos(uv.x * 4.0 + uTime * 0.28)) * 0.0025;

  vec2 c = cover(uv + off);
  float ca = 0.006 * r;
  vec3 col = vec3(
    texture2D(uTex, c + vec2(ca, 0.0)).r,
    texture2D(uTex, c).g,
    texture2D(uTex, c - vec2(ca, 0.0)).b
  );
  gl_FragColor = vec4(col, 1.0);
}
`

type Pointer = { x: number; y: number; active: number; touching: boolean; auto: boolean }

function Plane({ texture, pointer }: { texture: THREE.Texture; pointer: React.RefObject<Pointer> }) {
  const size = useThree((s) => s.size)
  const material = useMemo(() => {
    const img = texture.image as HTMLImageElement
    return new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: {
        uTex: { value: texture },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uRes: { value: new THREE.Vector2(1, 1) },
        uImg: { value: new THREE.Vector2(img.width, img.height) },
        uTime: { value: 0 },
        uStrength: { value: 0 },
      },
      depthTest: false,
    })
  }, [texture])

  useEffect(() => () => material.dispose(), [material])

  const target = useMemo(() => new THREE.Vector2(), [])

  useFrame((_, delta) => {
    const u = material.uniforms
    const p = pointer.current
    u.uRes.value.set(size.width, size.height)
    u.uTime.value += delta
    // Celular e tablet não têm "passar o mouse": sem toque, a onda passeia devagar pela foto
    if (p.auto && !p.touching) {
      const t = u.uTime.value
      target.set(0.5 + Math.sin(t * 0.35) * 0.28, 0.55 + Math.cos(t * 0.27) * 0.22)
      u.uMouse.value.lerp(target, 0.02)
      u.uStrength.value += (0.75 - u.uStrength.value) * 0.02
      return
    }
    u.uMouse.value.lerp(target.set(p.x, p.y), p.touching ? 0.15 : 0.08)
    u.uStrength.value += (p.active - u.uStrength.value) * 0.05
  })

  return (
    <mesh material={material} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  )
}

export default function LiquidCanvas({ src, container }: { src: string; container: React.RefObject<HTMLElement | null> }) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const pointer = useRef<Pointer>({ x: 0.5, y: 0.5, active: 0, touching: false, auto: window.matchMedia('(pointer: coarse)').matches })

  useEffect(() => {
    let disposed = false
    new THREE.TextureLoader().load(src, (tex) => {
      if (disposed) return tex.dispose()
      tex.colorSpace = THREE.SRGBColorSpace
      tex.minFilter = THREE.LinearFilter
      tex.generateMipmaps = false
      setTexture(tex)
    })
    return () => { disposed = true }
  }, [src])

  useEffect(() => () => texture?.dispose(), [texture])

  useEffect(() => {
    const el = container.current
    if (!el) return
    const media = (el.querySelector('.hero__media') as HTMLElement | null) ?? el
    const setFrom = (x: number, y: number) => {
      const r = media.getBoundingClientRect()
      pointer.current.x = (x - r.left) / r.width
      pointer.current.y = 1 - (y - r.top) / r.height
      pointer.current.active = 1
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      setFrom(e.clientX, e.clientY)
    }
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') pointer.current.active = 0
    }
    // Toque: a onda segue o dedo e volta a passear quando ele sai da tela
    const touch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      pointer.current.touching = true
      setFrom(t.clientX, t.clientY)
    }
    const touchEnd = () => {
      pointer.current.touching = false
      pointer.current.active = 0
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('touchstart', touch, { passive: true })
    el.addEventListener('touchmove', touch, { passive: true })
    el.addEventListener('touchend', touchEnd)
    el.addEventListener('touchcancel', touchEnd)
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(el)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('touchstart', touch)
      el.removeEventListener('touchmove', touch)
      el.removeEventListener('touchend', touchEnd)
      el.removeEventListener('touchcancel', touchEnd)
      io.disconnect()
    }
  }, [container])

  if (!texture) return null

  return (
    <Canvas
      className={ready ? 'hero__liquid is-ready' : 'hero__liquid'}
      dpr={[1, 1.5]}
      frameloop={visible ? 'always' : 'never'}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      onCreated={() => requestAnimationFrame(() => setReady(true))}
      aria-hidden="true"
    >
      <Plane texture={texture} pointer={pointer} />
    </Canvas>
  )
}
