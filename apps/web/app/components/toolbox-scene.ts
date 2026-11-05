import {
  ACESFilmicToneMapping,
  CanvasTexture,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three'
import { createToolboxIcon, type ToolboxIcon } from './toolbox-icon'

type Options = {
  items: string[]
  icons: Record<string, string>
  dark: boolean
  motion: boolean
  onItemReady: (name: string) => void
  onError: () => void
}

export type ToolboxScene = {
  setItems: (items: string[]) => void
  setDark: (dark: boolean) => void
  setMotion: (motion: boolean) => void
  setHighlight: (name: string | null) => void
  setVisible: (visible: boolean) => void
  dispose: () => void
}

export function createToolboxScene(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  options: Options,
): ToolboxScene {
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!context) throw new Error('WebGL2 unavailable')
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1
  const world = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 2000)
  camera.position.z = 1000
  world.add(new HemisphereLight(0xffffff, 0x727c87, 1.8))
  const key = new DirectionalLight(0xffffff, 2.4)
  key.position.set(-300, 400, 600)
  world.add(key)
  const fill = new DirectionalLight(0x9eafff, 1.2)
  fill.position.set(400, -200, 200)
  world.add(fill)

  const shadowGeometry = new PlaneGeometry(1.65, 1.65)
  const shadowCanvas = document.createElement('canvas')
  shadowCanvas.width = shadowCanvas.height = 128
  const painter = shadowCanvas.getContext('2d')!
  const gradient = painter.createRadialGradient(64, 64, 15, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(20,30,45,.3)')
  gradient.addColorStop(1, 'rgba(20,30,45,0)')
  painter.fillStyle = gradient
  painter.fillRect(0, 0, 128, 128)
  const shadowTexture = new CanvasTexture(shadowCanvas)
  const icons = new Map<string, ToolboxIcon>()
  const pendingIcons = new Map<string, Promise<ToolboxIcon | null>>()
  const downloads = new AbortController()
  const shadowMaterial = new MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  })
  type Token = {
    name: string
    object: Group
    icon: ToolboxIcon | null
    shadow: Mesh<PlaneGeometry, MeshBasicMaterial>
    x: number
    y: number
  }
  let tokens: Token[] = []
  let width = 1,
    height = 1,
    size = 1
  let dark = options.dark,
    motion = options.motion,
    visible = false,
    disposed = false
  let highlight: string | null = null
  let raf = 0,
    previous = 0,
    elapsed = 0
  const pointer = { x: 0, y: 0 }

  const iconFor = (name: string) => {
    const cached = pendingIcons.get(name)
    if (cached) return cached
    const pending = fetch(options.icons[name], { signal: downloads.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Toolbox icon unavailable: ${name}`)
        return response.text()
      })
      .then((svg) => {
        if (disposed) return null
        const icon = createToolboxIcon(svg, name, dark)
        icons.set(name, icon)
        return icon
      })
      // Keep the transparent SVG fallback visible if a single logo cannot load.
      .catch(() => null)
    pendingIcons.set(name, pending)
    return pending
  }

  const layout = () => {
    const bounds = host.getBoundingClientRect()
    width = bounds.width || 1
    height = bounds.height || 1
    const columns = tokens.length === 4 ? 2 : tokens.length === 7 && width >= 500 ? 4 : 3
    const rows = Math.ceil(tokens.length / columns)
    size = Math.min((width / columns) * 0.52, (height / rows) * 0.55, 100)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 500 ? 1.25 : 1.5))
    renderer.setSize(width, height, false)
    camera.left = -width / 2
    camera.right = width / 2
    camera.top = height / 2
    camera.bottom = -height / 2
    camera.updateProjectionMatrix()
    tokens.forEach((token, index) => {
      const row = Math.floor(index / columns)
      const rowCount = Math.min(columns, tokens.length - row * columns)
      token.x = (((index % columns) + 0.5 + (columns - rowCount) / 2) / columns - 0.5) * width
      token.y = (0.5 - (row + 0.5) / rows) * height + 12
      token.object.scale.setScalar(size)
      token.shadow.position.set(token.x + 10, token.y - 16, -80)
      token.shadow.scale.setScalar(size)
    })
    requestRender()
  }

  function render(timestamp: number) {
    raf = 0
    if (disposed || !visible) return
    // At most 30 frames per second; no animation loop while paused or offscreen.
    if (motion && timestamp - previous < 32) {
      raf = requestAnimationFrame(render)
      return
    }
    const delta = Math.min((timestamp - previous) / 1000, 0.05)
    previous = timestamp
    if (motion) elapsed += delta
    tokens.forEach((token, index) => {
      const selected = token.name === highlight
      const phase = index * 1.37
      const float = motion ? Math.sin(elapsed * 0.8 + phase) * 4 : 0
      const turn = motion ? Math.sin(elapsed * 0.42 + phase) * 0.065 : 0
      token.object.position.set(token.x, token.y + float + (selected ? 5 : 0), selected ? 30 : 0)
      const targetX = -0.12 + (motion ? pointer.y * 0.2 : 0) + turn
      const targetY = (index % 2 === 0 ? -0.18 : 0.18) + (motion ? pointer.x * 0.3 : 0) + turn
      const smoothing = motion ? 1 - Math.exp(-delta * 7) : 1
      token.object.rotation.x += (targetX - token.object.rotation.x) * smoothing
      token.object.rotation.y += (targetY - token.object.rotation.y) * smoothing
      token.object.rotation.z = (index % 2 === 0 ? -0.06 : 0.06) + turn * 0.3
      token.object.scale.setScalar(size * (selected ? 1.07 : 1))
      token.icon?.materials.forEach((material) => {
        material.emissive.copy(material.color)
        material.emissiveIntensity = selected ? 0.12 : 0
      })
      token.shadow.material.opacity = dark ? 0.45 : 0.7
    })
    renderer.render(world, camera)
    if (motion) raf = requestAnimationFrame(render)
  }

  function requestRender() {
    if (!disposed && visible && !raf) raf = requestAnimationFrame(render)
  }

  const removeTokens = () => {
    tokens.forEach((token) => {
      world.remove(token.object, token.shadow)
    })
    tokens = []
  }
  const setItems = (items: string[]) => {
    removeTokens()
    tokens = items.map((name) => {
      const object = new Group()
      const shadow = new Mesh(shadowGeometry, shadowMaterial)
      world.add(object, shadow)
      const token: Token = {
        name,
        object,
        icon: null,
        shadow,
        x: 0,
        y: 0,
      }
      void iconFor(name).then((icon) => {
        if (!icon || disposed || !tokens.includes(token)) return
        token.icon = icon
        object.add(icon.object.clone(true))
        options.onItemReady(name)
        requestRender()
      })
      return token
    })
    layout()
  }
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !motion) return
    const bounds = host.getBoundingClientRect()
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    pointer.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
    requestRender()
  }
  const leave = () => {
    pointer.x = pointer.y = 0
    requestRender()
  }
  const lost = (event: Event) => {
    event.preventDefault()
    visible = false
    cancelAnimationFrame(raf)
    raf = 0
    options.onError()
  }
  const observer = new ResizeObserver(layout)
  observer.observe(host)
  host.addEventListener('pointermove', move, { passive: true })
  host.addEventListener('pointerleave', leave)
  canvas.addEventListener('webglcontextlost', lost)
  setItems(options.items)

  return {
    setItems,
    setDark(value) {
      dark = value
      icons.forEach((icon) => icon.setDark(dark))
      requestRender()
    },
    setHighlight(value) {
      highlight = value
      requestRender()
    },
    setMotion(value) {
      motion = value
      requestRender()
    },
    setVisible(value) {
      visible = value
      if (!value) {
        cancelAnimationFrame(raf)
        raf = 0
        previous = 0
      } else requestRender()
    },
    dispose() {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('webglcontextlost', lost)
      downloads.abort()
      removeTokens()
      icons.forEach((icon) => icon.dispose())
      shadowMaterial.dispose()
      shadowGeometry.dispose()
      shadowTexture.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
