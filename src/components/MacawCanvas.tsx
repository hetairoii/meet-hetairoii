import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createMacawMesh() {
  const root = new THREE.Group()

  const matRed = new THREE.MeshStandardMaterial({
    color: 0xc84b28,
    roughness: 0.55,
    metalness: 0.05,
    flatShading: true,
  })
  const matGold = new THREE.MeshStandardMaterial({
    color: 0xe5a93b,
    roughness: 0.5,
    metalness: 0.08,
    flatShading: true,
  })
  const matBlue = new THREE.MeshStandardMaterial({
    color: 0x1e4d8c,
    roughness: 0.5,
    metalness: 0.08,
    flatShading: true,
  })
  const matCream = new THREE.MeshStandardMaterial({
    color: 0xf9fafb,
    roughness: 0.7,
    flatShading: true,
  })
  const matInk = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.4,
    metalness: 0.1,
    flatShading: true,
  })

  // Torso (streamlined faceted body oriented along Z: +Z forward, -Z tail)
  const torsoGeo = new THREE.ConeGeometry(0.46, 1.55, 7)
  torsoGeo.rotateX(Math.PI / 2)
  const torso = new THREE.Mesh(torsoGeo, matRed)
  torso.scale.set(1, 0.92, 1)
  root.add(torso)

  // Chest fullness
  const chestGeo = new THREE.DodecahedronGeometry(0.42, 0)
  const chest = new THREE.Mesh(chestGeo, matRed)
  chest.position.set(0, -0.04, 0.34)
  chest.scale.set(0.95, 0.9, 1.15)
  root.add(chest)

  // Head
  const headGeo = new THREE.DodecahedronGeometry(0.32, 0)
  const head = new THREE.Mesh(headGeo, matRed)
  head.position.set(0, 0.22, 0.88)
  head.scale.set(0.95, 1.0, 1.15)
  root.add(head)

  // White facial patches
  const patchGeo = new THREE.BoxGeometry(0.48, 0.18, 0.22)
  const patch = new THREE.Mesh(patchGeo, matCream)
  patch.position.set(0, 0.2, 0.95)
  root.add(patch)

  // Eyes
  const eyeGeo = new THREE.OctahedronGeometry(0.045, 0)
  const eyeL = new THREE.Mesh(eyeGeo, matInk)
  eyeL.position.set(0.24, 0.24, 0.98)
  const eyeR = eyeL.clone()
  eyeR.position.x = -0.24
  root.add(eyeL, eyeR)

  // Curved upper beak
  const upperBeakGeo = new THREE.ConeGeometry(0.14, 0.42, 5)
  upperBeakGeo.rotateX(Math.PI / 2 + 0.35)
  const upperBeak = new THREE.Mesh(upperBeakGeo, matCream)
  upperBeak.position.set(0, 0.14, 1.24)
  root.add(upperBeak)

  // Lower beak
  const lowerBeakGeo = new THREE.ConeGeometry(0.1, 0.24, 5)
  lowerBeakGeo.rotateX(Math.PI / 2 + 0.15)
  const lowerBeak = new THREE.Mesh(lowerBeakGeo, matInk)
  lowerBeak.position.set(0, 0.05, 1.15)
  root.add(lowerBeak)

  // Tail Group (3 long layered feathers)
  const tailGroup = new THREE.Group()
  tailGroup.position.set(0, -0.02, -0.72)

  const mainTailGeo = new THREE.ConeGeometry(0.14, 2.25, 4)
  mainTailGeo.rotateX(-Math.PI / 2)
  mainTailGeo.translate(0, 0, -1.1)
  const mainTail = new THREE.Mesh(mainTailGeo, matRed)
  mainTail.scale.set(1.2, 0.3, 1)
  tailGroup.add(mainTail)

  const sideTailGeo = new THREE.ConeGeometry(0.11, 1.85, 4)
  sideTailGeo.rotateX(-Math.PI / 2)
  sideTailGeo.translate(0, 0, -0.9)

  const tailL = new THREE.Mesh(sideTailGeo, matBlue)
  tailL.position.set(0.14, -0.02, 0.05)
  tailL.rotation.y = -0.14
  tailL.scale.set(1.1, 0.25, 1)

  const tailR = tailL.clone()
  tailR.position.x = -0.14
  tailR.rotation.y = 0.14

  tailGroup.add(tailL, tailR)
  root.add(tailGroup)

  // Articulated Wings (built symmetrically via side = +1 | -1)
  const buildWing = (side: 1 | -1) => {
    const wingPivot = new THREE.Group()
    wingPivot.position.set(side * 0.34, 0.1, 0.26)

    // Inner wing (Red coverts)
    const innerGeo = new THREE.BoxGeometry(1.15, 0.08, 0.68)
    innerGeo.translate(side * 0.56, 0, -0.1)
    const inner = new THREE.Mesh(innerGeo, matRed)
    inner.rotation.y = side * -0.18
    wingPivot.add(inner)

    // Mid wing band (Gold)
    const midGeo = new THREE.BoxGeometry(0.95, 0.065, 0.56)
    midGeo.translate(side * 1.18, -0.01, -0.22)
    const mid = new THREE.Mesh(midGeo, matGold)
    mid.rotation.y = side * -0.26
    wingPivot.add(mid)

    // Outer wing & primaries (Cobalt Blue)
    const outerGeo = new THREE.ConeGeometry(0.32, 1.35, 4)
    outerGeo.rotateZ(side * -Math.PI / 2)
    outerGeo.translate(side * 1.85, -0.02, -0.36)
    const outer = new THREE.Mesh(outerGeo, matBlue)
    outer.scale.set(1, 0.2, 0.95)
    outer.rotation.y = side * -0.34
    wingPivot.add(outer)

    return wingPivot
  }

  const leftWing = buildWing(1)
  const rightWing = buildWing(-1)
  root.add(leftWing, rightWing)

  return { root, leftWing, rightWing, tailGroup }
}

export function MacawCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100,
    )
    camera.position.set(0, 0.3, 11)

    // Editorial daylight lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe4e4e7, 1.35)
    scene.add(hemiLight)

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.8)
    keyLight.position.set(6, 9, 8)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.75)
    rimLight.position.set(-7, -3, -5)
    scene.add(rimLight)

    const macaw = createMacawMesh()
    scene.add(macaw.root)

    let targetScroll = 0
    let smoothScroll = 0
    let prevScroll = 0
    let scrollVelocity = 0
    let frameId = 0
    const clock = new THREE.Clock()

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll))
    }

    const handleResize = () => {
      const w = window.innerWidth
      const h = Math.max(1, window.innerHeight)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    }

    updateScrollTarget()
    window.addEventListener('scroll', updateScrollTarget, { passive: true })
    window.addEventListener('resize', handleResize)

    const renderFrame = () => {
      frameId = window.requestAnimationFrame(renderFrame)
      const elapsed = clock.getElapsedTime()

      smoothScroll += (targetScroll - smoothScroll) * 0.07
      scrollVelocity = Math.abs(smoothScroll - prevScroll)
      prevScroll = smoothScroll

      // Visible world dimensions at z = 0 for true viewport-responsive flight
      const vFovRad = THREE.MathUtils.degToRad(camera.fov)
      const visH = 2 * Math.tan(vFovRad / 2) * camera.position.z
      const visW = visH * camera.aspect
      const isCompact = window.innerWidth < 768

      // Scale responsively to screen width
      const baseScale = isCompact
        ? THREE.MathUtils.clamp(visW / 8.2, 0.48, 0.72)
        : THREE.MathUtils.clamp(visW / 12.8, 0.78, 1.15)
      macaw.root.scale.setScalar(baseScale)

      // Flight path: starts in open Hero negative space (upper-center), sweeps across page on scroll
      const heroOffsetX = isCompact ? visW * 0.16 : -visW * 0.02
      const sweepAmplitudeX = isCompact ? visW * 0.24 : visW * 0.34
      const glideX =
        heroOffsetX * (1 - Math.min(1, smoothScroll * 3)) -
        Math.sin(smoothScroll * Math.PI * 2.2) * sweepAmplitudeX

      const baseHeroY = isCompact ? visH * 0.28 : visH * 0.24
      const bobY = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.14
      const scrollWaveY = Math.cos(smoothScroll * Math.PI * 3.0) * (visH * 0.16)
      const glideY = baseHeroY * (1 - smoothScroll) + scrollWaveY * smoothScroll + bobY

      const glideZ = -1.2 + Math.sin(smoothScroll * Math.PI * 2) * 1.1

      macaw.root.position.set(glideX, glideY, glideZ)

      // Orientation: bank into horizontal turns & pitch with flight path
      const turnSlope = -Math.cos(smoothScroll * Math.PI * 2.2)
      const yawBase = -0.45 + turnSlope * 0.55
      const bankRoll = turnSlope * -0.28
      const pitch = -0.14 + Math.sin(smoothScroll * Math.PI * 3.0) * 0.16

      macaw.root.rotation.set(pitch, yawBase, bankRoll)

      // Wing & tail articulation
      if (!prefersReducedMotion) {
        const flapRate = 3.2 + Math.min(4.5, scrollVelocity * 160)
        const flapAngle = Math.sin(elapsed * flapRate) * 0.34
        macaw.leftWing.rotation.z = flapAngle
        macaw.rightWing.rotation.z = -flapAngle
        macaw.tailGroup.rotation.x = Math.sin(elapsed * 2.1) * 0.06
      } else {
        macaw.leftWing.rotation.z = 0.12
        macaw.rightWing.rotation.z = -0.12
      }

      renderer.render(scene, camera)
    }

    renderFrame()

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateScrollTarget)
      window.removeEventListener('resize', handleResize)
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose()
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-30 md:opacity-40 print:hidden"
    />
  )
}
