import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ROCKET_SHAPE, ROCKET_WINDOW } from './RocketMark'

/* ---------------------------------------------------------------------------
   ParticleHero — ~20k GPU particles.
   Intro: a spinning galaxy collapses into a breathing sphere.
   Scroll: the sphere tears apart and re-forms as a paper plane.
   Pointer: particles part around the cursor and ignite orange.
--------------------------------------------------------------------------- */

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const VERT = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform float uMorph;
uniform float uSize;
uniform float uPixelRatio;
uniform vec3 uMouse;
uniform float uMouseStrength;
attribute vec3 aSphere;
attribute vec3 aPlane;
attribute vec4 aRand;
attribute float aGrad;
uniform vec3 uTail;
uniform vec3 uThrust;
varying float vTone;
varying float vGlow;
varying float vFade;
varying float vGrad;
varying float vM;
varying float vExhaust;
${NOISE}
void main(){
  // galaxy (start state) slowly rotating
  vec3 g = position;
  float a = uTime * 0.08 * (0.6 + aRand.x);
  g.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * g.xz;

  // breathing sphere
  float n = snoise(aSphere * 0.85 + vec3(uTime * 0.18));
  vec3 s = aSphere * (1.0 + 0.16 * n);

  float intro = smoothstep(0.0, 1.0, clamp(uIntro * 1.5 - aRand.y * 0.5, 0.0, 1.0));
  vec3 pos = mix(g, s, intro);

  float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.6 - aRand.z * 0.6, 0.0, 1.0));
  vec3 p = aPlane + 0.03 * vec3(snoise(aPlane * 3.0 + uTime * 0.4));
  vExhaust = 0.0;
  if (aGrad < 0.0) {
    // exhaust: stream out of the tail, widening and fading
    float life = fract(uTime * (0.55 + aRand.x * 0.5) + aRand.y);
    vec3 perp = normalize(vec3(-uThrust.y, uThrust.x, 0.0));
    float spread = (aRand.z - 0.5) * (0.12 + life * 1.1);
    p = uTail + uThrust * (life * 2.6) + perp * spread + vec3(0.0, 0.0, (aRand.w - 0.5) * life * 0.8);
    vExhaust = 1.0 - life;
  }
  pos = mix(pos, p, m);

  // turbulence while transitioning
  float t = sin(m * 3.14159) + sin(intro * 3.14159) * 0.6;
  pos += t * 0.7 * vec3(
    snoise(pos * 0.7 + uTime * 0.3),
    snoise(pos * 0.7 + 17.0 + uTime * 0.3),
    snoise(pos * 0.7 + 31.0)
  );

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vec3 d = world.xyz - uMouse;
  float dist = length(d.xy);
  float f = smoothstep(1.7, 0.0, dist) * uMouseStrength;
  world.xyz += normalize(d + vec3(0.0001)) * f * 0.85;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.35 + aRand.w * 0.9) * uPixelRatio / -mv.z;
  vTone = aRand.x;
  vGlow = f;
  vFade = 0.55 + 0.45 * smoothstep(-3.5, 2.5, world.z);
  vGrad = aGrad;
  vM = m;
}`

const FRAG = /* glsl */ `
uniform vec3 uChampagne;
uniform vec3 uCream;
uniform vec3 uOrange;
uniform vec3 uBlue;
uniform vec3 uMid;
varying float vTone;
varying float vGlow;
varying float vFade;
varying float vGrad;
varying float vM;
varying float vExhaust;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float alpha = pow(smoothstep(0.5, 0.0, d), 1.6);
  vec3 col = mix(uChampagne, uCream, smoothstep(0.2, 0.9, vTone));
  col = mix(col, uOrange, step(0.92, vTone));
  col = mix(col, uBlue, step(vTone, 0.07));
  // brand gradient across the rocket (blue tail → orange nose)
  float g = clamp(vGrad, 0.0, 1.0);
  vec3 brand = mix(mix(uBlue, uMid, smoothstep(0.0, 0.5, g)), uOrange, smoothstep(0.5, 1.0, g));
  brand = mix(brand, uCream, step(0.86, vTone) * 0.55);
  if (vGrad < 0.0) brand = mix(uChampagne, uOrange, vExhaust);
  col = mix(col, brand, vM);
  col = mix(col, uOrange, vGlow);
  float a = alpha * vFade * (0.75 + vGlow * 0.6);
  if (vGrad < 0.0) a *= mix(1.0, vExhaust * 1.2, vM);
  gl_FragColor = vec4(col, a);
}`

/* ---------- shape generators ---------- */
function galaxy(n) {
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const arm = i % 3
    const r = Math.pow(Math.random(), 0.7) * 6.5 + 0.3
    const ang = arm * ((Math.PI * 2) / 3) + r * 0.9 + (Math.random() - 0.5) * 0.6
    out[i * 3] = Math.cos(ang) * r + (Math.random() - 0.5) * 0.4
    out[i * 3 + 1] = (Math.random() - 0.5) * 0.5 * (1.2 - r / 7)
    out[i * 3 + 2] = Math.sin(ang) * r + (Math.random() - 0.5) * 0.4
  }
  return out
}

function sphere(n, radius = 2.15) {
  const out = new Float32Array(n * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2
    const rr = Math.sqrt(1 - y * y)
    const th = golden * i
    const shell = radius * (0.92 + Math.random() * 0.12)
    out[i * 3] = Math.cos(th) * rr * shell
    out[i * 3 + 1] = y * shell
    out[i * 3 + 2] = Math.sin(th) * rr * shell
  }
  return out
}

/*
  The brand rocket, built from the same vector as the logo mark.
  Upright 64×64 SVG shape → tilted 45° → scaled into world units.
  ~9% of particles are reserved for the exhaust (aGrad = -1), animated in the shader.
*/
const ROCKET_SCALE = 5.0 / 64
const COS45 = Math.SQRT1_2
const toWorld = (x, y) => {
  // SVG rotate(45) about (32,32), then flip y for world space
  const dx = x - 32, dy = y - 32
  const rx = dx * COS45 - dy * COS45
  const ry = dx * COS45 + dy * COS45
  return [rx * ROCKET_SCALE, -ry * ROCKET_SCALE, rx]
}
export const ROCKET_TAIL = toWorld(32, 44.5)
export const ROCKET_THRUST = [-COS45, -COS45, 0]

function rocketShape(n) {
  const ctx = document.createElement('canvas').getContext('2d')
  // Tested one by one: the fins wind in opposite directions, so a merged path would
  // cancel out where the left fin overlaps the body and leave a gap.
  const parts = ROCKET_SHAPE.map((d) => new Path2D(d))
  const inRocket = (x, y) => parts.some((p) => ctx.isPointInPath(p, x, y))
  const { cx, cy, r } = ROCKET_WINDOW
  const win = new Path2D()
  win.arc(cx, cy, r, 0, Math.PI * 2)

  const pos = new Float32Array(n * 3)
  const grad = new Float32Array(n)
  const exhaust = Math.floor(n * 0.09)
  const rim = Math.floor(n * 0.05)
  let i = 0

  // porthole rim — a crisp glowing ring
  for (; i < rim; i++) {
    const a = Math.random() * Math.PI * 2
    const rr = r * (1.05 + Math.random() * 0.25)
    const [wx, wy, rx] = toWorld(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr)
    pos[i * 3] = wx; pos[i * 3 + 1] = wy; pos[i * 3 + 2] = (Math.random() - 0.5) * 0.12
    grad[i] = 0.85 + Math.random() * 0.15
    void rx
  }
  // solid body + fins
  while (i < n - exhaust) {
    const x = 6 + Math.random() * 52
    const y = 1 + Math.random() * 52
    if (!inRocket(x, y) || ctx.isPointInPath(win, x, y)) continue
    const [wx, wy, rx] = toWorld(x, y)
    // thicker in the middle of the body, thin at the fins → reads as a 3D hull
    const hull = Math.max(0, 1 - Math.abs(x - 32) / 11)
    pos[i * 3] = wx; pos[i * 3 + 1] = wy
    pos[i * 3 + 2] = (Math.random() - 0.5) * (0.12 + hull * 0.75)
    grad[i] = Math.min(1, Math.max(0, (rx + 30) / 60))
    i++
  }
  // exhaust seeds (positions are recomputed in the shader)
  for (; i < n; i++) {
    pos[i * 3] = ROCKET_TAIL[0]; pos[i * 3 + 1] = ROCKET_TAIL[1]; pos[i * 3 + 2] = 0
    grad[i] = -1
  }
  return { pos, grad }
}

export function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

export default function ParticleHero({ ready, progress }) {
  const mount = useRef(null)
  const api = useRef(null)

  useEffect(() => {
    const el = mount.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.innerWidth < 768
    const COUNT = mobile ? 9000 : 20000

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;opacity:0;transition:opacity 1.6s ease'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 11)

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(galaxy(COUNT), 3))
    geo.setAttribute('aSphere', new THREE.BufferAttribute(sphere(COUNT), 3))
    const rocket = rocketShape(COUNT)
    geo.setAttribute('aPlane', new THREE.BufferAttribute(rocket.pos, 3))
    geo.setAttribute('aGrad', new THREE.BufferAttribute(rocket.grad, 1))
    const rand = new Float32Array(COUNT * 4)
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random()
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 4))

    const uniforms = {
      uTime: { value: 0 },
      uIntro: { value: reduce ? 1 : 0 },
      uMorph: { value: 0 },
      uSize: { value: mobile ? 52 : 62 },
      uPixelRatio: { value: dpr },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStrength: { value: 0 },
      uChampagne: { value: new THREE.Color('#d4c4a8') },
      uCream: { value: new THREE.Color('#faf9f6') },
      uOrange: { value: new THREE.Color('#f2a12e') },
      uBlue: { value: new THREE.Color('#3b8beb') },
      uMid: { value: new THREE.Color('#a3927f') },
      uTail: { value: new THREE.Vector3(...ROCKET_TAIL.slice(0, 2), 0) },
      uThrust: { value: new THREE.Vector3(...ROCKET_THRUST) },
    }
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geo, mat)
    scene.add(points)

    const base = { x: mobile ? 0.4 : 3.0, y: mobile ? 2.35 : 0.1, s: mobile ? 0.6 : 1 }
    points.position.set(base.x, base.y, 0)
    points.scale.setScalar(base.s)

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    // pointer → point on z=0 plane
    const ndc = new THREE.Vector2(0, 0)
    const target = new THREE.Vector3(99, 99, 0)
    const tmp = new THREE.Vector3()
    let lastMove = -1e9
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) return
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      tmp.set(ndc.x, ndc.y, 0.5).unproject(camera).sub(camera.position).normalize()
      const t = -camera.position.z / tmp.z
      target.copy(camera.position).addScaledVector(tmp, t)
      lastMove = performance.now()
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0, running = false
    // accumulated by hand so the animation resumes where it paused instead of jumping to zero
    let elapsed = 0, lastTick = 0
    const tick = () => {
      const stamp = performance.now()
      elapsed += Math.min(stamp - lastTick, 50) / 1000
      lastTick = stamp
      const t = elapsed
      uniforms.uTime.value = t
      const now = stamp
      const active = now - lastMove < 1800
      uniforms.uMouseStrength.value += ((active ? 1 : 0) - uniforms.uMouseStrength.value) * 0.05
      uniforms.uMouse.value.lerp(target, 0.12)
      const m = uniforms.uMorph.value
      const spin = t * 0.12
      points.rotation.y = spin * (1 - m) + (-0.18 + Math.sin(t * 0.6) * 0.14) * m + ndc.x * 0.25
      points.rotation.x = ndc.y * -0.15 + Math.sin(t * 0.5) * 0.04 * m
      points.rotation.z = Math.sin(t * 0.7) * 0.05 * m
      points.position.y = base.y + Math.sin(t * 0.9) * 0.08 * m + (mobile ? -1.9 : 0.55) * m
      points.position.x = base.x - (mobile ? 0.4 : 1.9) * m
      points.scale.setScalar(base.s * (1 - (mobile ? 0.05 : 0) * m))
      renderer.render(scene, camera)
      if (running) raf = requestAnimationFrame(tick)
    }
    const start = () => { if (!running) { running = true; lastTick = performance.now(); raf = requestAnimationFrame(tick) } }
    const stop = () => { running = false; cancelAnimationFrame(raf) }

    const io = new IntersectionObserver(([en]) => (en.isIntersecting && !reduce ? start() : stop()), { threshold: 0 })
    io.observe(el)
    const onVis = () => (document.hidden ? stop() : (!reduce && start()))
    document.addEventListener('visibilitychange', onVis)
    if (reduce) renderer.render(scene, camera)

    api.current = {
      intro: () => {
        renderer.domElement.style.opacity = '1'
        if (!reduce) gsap.to(uniforms.uIntro, { value: 1, duration: 3.2, ease: 'power3.inOut' })
        else renderer.render(scene, camera)
      },
      morph: (v) => { uniforms.uMorph.value = v; if (reduce) renderer.render(scene, camera) },
    }

    return () => {
      stop(); ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVis)
      gsap.killTweensOf(uniforms.uIntro)
      geo.dispose(); mat.dispose(); renderer.dispose()
      renderer.domElement.remove()
      api.current = null
    }
  }, [])

  useEffect(() => { if (ready) api.current?.intro() }, [ready])

  useEffect(() => {
    if (!progress) return
    return progress.on('change', (v) => api.current?.morph(Math.min(1, Math.max(0, v * 1.6))))
  }, [progress])

  return <div ref={mount} className="absolute inset-0" aria-hidden="true" />
}
