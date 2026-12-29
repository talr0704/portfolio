import {
  Scene,
  WebGLRenderer,
  PerspectiveCamera,
  Box3,
  Vector3,
  HemisphereLight,
  DirectionalLight,
  ACESFilmicToneMapping,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

// Match the lighting and camera of the supplied standalone house viewers.
export async function loadHouse(canvas, url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Model unavailable')
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
  const data = await new Response(stream).arrayBuffer()
  signal.throwIfAborted()
  const { scene: house } = await new GLTFLoader().parseAsync(data, '')
  signal.throwIfAborted()
  const scene = new Scene()
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.toneMapping = ACESFilmicToneMapping
  const camera = new PerspectiveCamera(32, 1, 0.01, 500)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  // Let wheel gestures scroll the case study. Keep pinch and button zoom.
  canvas.addEventListener(
    'wheel',
    (event) => event.stopImmediatePropagation(),
    { capture: true, passive: true, signal },
  )
  const bounds = new Box3().setFromObject(house, true)
  const size = bounds.getSize(new Vector3())
  house.position.sub(bounds.getCenter(new Vector3()))
  scene.add(house, new HemisphereLight('#fff5ea', '#c88d6c', 2.05))
  for (const [x, y, z, power] of [
    [-4, 7, 5, 3.15],
    [5, 4, -5, 0.65],
  ]) {
    const light = new DirectionalLight('#fff0d9', power)
    light.position.set(x, y, z)
    scene.add(light)
  }
  function draw() {
    renderer.render(scene, camera)
  }
  function reset() {
    const width = canvas.clientWidth,
      height = canvas.clientHeight
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    const distance =
      Math.max(
        size.y + 0.33 * size.z,
        Math.hypot(size.x, size.z) / camera.aspect,
      ) * 2.08
    camera.position.set(-0.7, 0.4, 1).setLength(distance)
    controls.minDistance = distance * 0.28
    controls.maxDistance = distance * 2
    controls.update()
    draw()
  }
  const observer = new ResizeObserver(reset)
  observer.observe(canvas)
  reset()
  controls.addEventListener('change', draw)
  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect()
      controls.dispose()
      house.traverse((obj) => {
        obj.geometry?.dispose()
        for (const material of [obj.material].flat())
          if (material) {
            for (const value of Object.values(material))
              if (value?.isTexture) value.dispose()
            material.dispose()
          }
      })
      renderer.dispose()
    },
    { once: true },
  )
  return (action) => {
    if (action === 'Reset') return reset()
    if (action.startsWith('Turn'))
      camera.position.applyAxisAngle(
        new Vector3(0, 1, 0),
        action === 'Turn left' ? -0.4 : 0.4,
      )
    else camera.position.multiplyScalar(action === 'Zoom in' ? 0.8 : 1.25)
    controls.update()
  }
}
