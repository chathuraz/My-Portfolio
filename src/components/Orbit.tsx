'use client'

import { useEffect, useRef } from 'react'
import { work } from '@/data/content'
import { drag, gsap, MOTION, pose, WIDE } from '@/lib/motion'

const PANELS = 10
const COLS = 4
const ROWS = 2
const CELL_W = 640
const CELL_H = 400

const VERT = /* glsl */ `
  attribute float aIndex;
  uniform float uOpen;
  uniform float uRadius;
  uniform float uTall;
  uniform float uTime;
  uniform float uBend;
  varying vec2 vUv;
  varying float vCell;
  varying float vDepth;
  const float TAU = 6.2831853;
  void main() {
    float n = ${PANELS.toFixed(1)};
    float slot = TAU / n;
    float grow = mix(1.0, 1.75, uOpen);

    // Closed: one ring. Open: the same screens spread over a two-turn helix.
    float theta = aIndex * slot * (1.0 + uOpen) + (uv.x - 0.5) * slot * 0.88 * grow;
    float height = uRadius * slot * 0.88 / 1.6 * grow;
    float y = (uv.y - 0.5) * height;
    y += ((aIndex + 0.5) / n - 0.5) * uTall * uOpen;
    y += sin(theta * 2.0 + uTime * 0.7) * uRadius * 0.015 * (1.0 - uOpen);
    float r = uRadius * (1.0 + uBend * 0.12 * cos((uv.y - 0.5) * 3.0));

    vec4 world = modelMatrix * vec4(sin(theta) * r, y, cos(theta) * r, 1.0);
    vDepth = (world.z - modelMatrix[3].z) / uRadius;
    vUv = uv;
    vCell = mod(aIndex, ${work.length.toFixed(1)});
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`

const FRAG = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform float uHalf;
  uniform float uShow;
  uniform vec3 uGround;
  varying vec2 vUv;
  varying float vCell;
  varying float vDepth;
  void main() {
    if (vDepth * uHalf < 0.0) discard;

    // Seen from inside the ring a screen would read backwards, so flip it.
    vec2 uv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
    vec2 q = abs(vUv - 0.5) * vec2(1.6, 1.0) - vec2(0.8, 0.5) + 0.035;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.035;
    float mask = 1.0 - smoothstep(-fwidth(d), 0.0, d);

    uv = mix(vec2(0.004), vec2(0.996), uv);
    vec2 cell = vec2(mod(vCell, ${COLS.toFixed(1)}), ${(ROWS - 1).toFixed(1)} - floor(vCell / ${COLS.toFixed(1)}));
    vec3 col = texture2D(uAtlas, (cell + uv) / vec2(${COLS.toFixed(1)}, ${ROWS.toFixed(1)})).rgb;

    // Far screens sink towards the background colour.
    col = mix(col, uGround, smoothstep(0.1, -1.0, vDepth) * 0.6);
    gl_FragColor = vec4(col, mask * uShow);
    #include <colorspace_fragment>
  }
`

/** Draws every project screenshot into one texture. */
async function loadAtlas() {
  const canvas = document.createElement('canvas')
  canvas.width = COLS * CELL_W
  canvas.height = ROWS * CELL_H
  const ctx = canvas.getContext('2d')!
  await Promise.all(
    work.map(async (w, i) => {
      const img = new Image()
      img.src = w.image
      await img.decode()
      const x = (i % COLS) * CELL_W
      const y = Math.floor(i / COLS) * CELL_H
      const sw = Math.min(img.naturalWidth, (img.naturalHeight * CELL_W) / CELL_H)
      ctx.drawImage(img, (img.naturalWidth - sw) / 2, 0, sw, img.naturalHeight, x, y, CELL_W, CELL_H)
    }),
  )
  return canvas
}

/**
 * A ring of project screens around the page's text. The near half is drawn on
 * the upper canvas and the far half on the lower one, so text sits inside it.
 */
export default function Orbit() {
  const frontRef = useRef<HTMLCanvasElement>(null)
  const backRef = useRef<HTMLCanvasElement>(null)

  // Scroll choreography. Separate from WebGL so it exists before three.js loads.
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: WIDE, narrow: '(max-width: 899px)', motion: MOTION }, (ctx) => {
      const { wide, motion } = ctx.conditions as { wide: boolean; motion: boolean }
      Object.assign(pose, wide ? { x: 0.5, y: 0, radius: 0.56, open: 0, spin: 0 } : { x: 0, y: 0.02, radius: 0.92, open: 0, spin: 0 })
      if (!motion) return

      const helix = wide ? { x: 0.56, y: 0, radius: 0.36 } : { x: 0, y: 0.68, radius: 0.6 }
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom bottom', scrub: true },
        })
        .to(pose, { ...helix, open: 1, spin: -1.4, duration: 1 })
        .to(pose, { spin: -2.8, duration: 1 })

      gsap.fromTo(
        pose,
        { ...helix, open: 1, spin: -2.8 },
        {
          x: wide ? 0.5 : 0,
          y: wide ? 0.05 : 0.56,
          radius: wide ? 0.58 : 0.8,
          open: 0,
          spin: -4.8,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: '#contact', start: 'top 85%', end: 'top 5%', scrub: true },
        },
      )
    })
    return () => mm.revert()
  }, [])

  useEffect(() => {
    const front = frontRef.current
    const back = backRef.current
    const backCtx = back?.getContext('2d')
    if (!front || !back || !backCtx) return
    let disposed = false
    let cleanup = () => {}

    Promise.all([import('three'), loadAtlas()]).then(([THREE, atlas]) => {
      if (disposed) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ canvas: front, alpha: true, antialias: true })
      } catch {
        return // No WebGL: the page reads fine without the ring.
      }

      const still = !window.matchMedia(MOTION).matches
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80)
      camera.position.z = 14

      const map = new THREE.CanvasTexture(atlas)
      map.colorSpace = THREE.SRGBColorSpace
      map.anisotropy = 8

      const plane = new THREE.PlaneGeometry(1, 1, 24, 6)
      const geometry = new THREE.InstancedBufferGeometry()
      geometry.index = plane.index
      geometry.setAttribute('position', plane.attributes.position)
      geometry.setAttribute('uv', plane.attributes.uv)
      geometry.setAttribute(
        'aIndex',
        new THREE.InstancedBufferAttribute(Float32Array.from({ length: PANELS }, (_, i) => i), 1),
      )
      const u = {
        uAtlas: { value: map },
        uOpen: { value: 0 },
        uRadius: { value: 1 },
        uTall: { value: 1 },
        uTime: { value: 0 },
        uBend: { value: 0 },
        uHalf: { value: 1 },
        uShow: { value: 0 },
        uGround: { value: new THREE.Color('#eceaf4') },
      }
      const material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: u,
        side: THREE.DoubleSide,
        transparent: true,
      })
      const ring = new THREE.Mesh(geometry, material)
      ring.frustumCulled = false
      scene.add(ring)

      let halfW = 1
      let halfH = 1
      const resize = () => {
        const w = front.clientWidth
        const h = front.clientHeight
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
        renderer.setSize(w, h, false)
        back.width = front.width
        back.height = front.height
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z
        halfW = halfH * camera.aspect
        if (still) draw(0)
      }

      const now = { x: pose.x, y: pose.y, radius: pose.radius * 1.15, open: 0, spin: 0.8 }
      let lastSpin = now.spin
      const draw = (dt: number) => {
        const k = still ? 1 : 1 - Math.exp(-dt * 4.5)
        ;(Object.keys(now) as (keyof typeof now)[]).forEach((key) => (now[key] += (pose[key] - now[key]) * k))
        u.uShow.value = still ? 1 : Math.min(1, u.uShow.value + dt * 2)
        u.uTime.value += dt
        drag.velocity *= Math.exp(-dt * 1.8)
        drag.angle += drag.velocity * dt

        const spin = now.spin + drag.angle
        const rate = dt ? Math.abs(spin - lastSpin) / dt : 0
        lastSpin = spin
        u.uBend.value += (Math.min(1, rate * 0.12) - u.uBend.value) * k

        const wide = camera.aspect > 1
        u.uOpen.value = now.open
        u.uRadius.value = now.radius * Math.min(halfW * (wide ? 0.74 : 0.98), halfH * 1.7)
        u.uTall.value = halfH * (wide ? 2.1 : 0.7)
        ring.position.set(now.x * halfW, now.y * halfH, 0)
        // YXZ keeps the spin inside the tilt: the ring turns along its own plane.
        const flat = 1 - now.open
        ring.rotation.set(0.1 + 0.05 * flat, 0, -0.12 * flat - 0.06 * now.open)
        ring.updateMatrixWorld()
        ring.matrixWorld.multiply(new THREE.Matrix4().makeRotationY(spin - u.uTime.value * 0.07))

        u.uHalf.value = -1
        renderer.render(scene, camera)
        backCtx.clearRect(0, 0, back.width, back.height)
        backCtx.drawImage(front, 0, 0)
        u.uHalf.value = 1
        renderer.render(scene, camera)
      }
      scene.matrixWorldAutoUpdate = false

      resize()
      window.addEventListener('resize', resize)

      // Only render while a section that shows the ring is on screen.
      const visible = new Set<Element>()
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      })
      document.querySelectorAll('[data-orbit]').forEach((el) => io.observe(el))
      const tick = (_: number, ms: number) => {
        if (visible.size) draw(Math.min(ms / 1000, 0.05))
      }
      if (!still) gsap.ticker.add(tick)

      cleanup = () => {
        gsap.ticker.remove(tick)
        io.disconnect()
        window.removeEventListener('resize', resize)
        plane.dispose()
        geometry.dispose()
        material.dispose()
        map.dispose()
        renderer.dispose()
      }
    }).catch(() => {
      // A failed download only costs the decoration.
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <>
      <canvas ref={backRef} className="orbit orbit-back" aria-hidden="true" />
      <canvas ref={frontRef} className="orbit orbit-front" aria-hidden="true" />
    </>
  )
}
