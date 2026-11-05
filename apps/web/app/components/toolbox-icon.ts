import { Box2, Color, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Vector2 } from 'three'
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js'

export type ToolboxIcon = {
  object: Group
  materials: MeshStandardMaterial[]
  setDark: (dark: boolean) => void
  dispose: () => void
}

// Extrude the actual logo contours, including their holes and separate color layers.
// All marks use the same depth, bevel and finish; there is no backing tile or image plane.
export function createToolboxIcon(svg: string, name: string, dark: boolean): ToolboxIcon {
  const { paths } = new SVGLoader().parse(svg)
  const layers = paths
    .filter((path) => (path.userData?.style as { fill?: string } | undefined)?.fill !== 'none')
    .map((path) => ({ path, shapes: path.toShapes() }))
    .filter(({ shapes }) => shapes.length > 0)
  const bounds = new Box2()
  for (const { shapes } of layers) {
    for (const shape of shapes) {
      for (const point of shape.getPoints(16)) bounds.expandByPoint(point)
    }
  }
  const dimensions = bounds.getSize(new Vector2())
  const extent = Math.max(dimensions.x, dimensions.y)
  if (!Number.isFinite(extent) || extent <= 0) throw new Error(`Empty toolbox icon: ${name}`)
  const center = bounds.getCenter(new Vector2())
  const depth = extent * 0.075
  const object = new Group()
  const art = new Group()
  art.scale.set(1 / extent, -1 / extent, 1 / extent)
  object.add(art)
  const materials: MeshStandardMaterial[] = []
  const geometries: ExtrudeGeometry[] = []
  const themeColors: { material: MeshStandardMaterial; original: Color; dark: Color }[] = []
  const textures = new Set<NonNullable<MeshStandardMaterial['map']>>()

  layers.forEach(({ path, shapes }, index) => {
    const fill = SVGLoader.createFillMaterial(path)
    if (!fill) return
    if (fill.map) textures.add(fill.map)
    const edgeColor = fill.color.clone()
    const gradientCanvas = fill.map?.image
    if (gradientCanvas instanceof HTMLCanvasElement) {
      const pixel = gradientCanvas
        .getContext('2d')!
        .getImageData(gradientCanvas.width / 2, gradientCanvas.height / 2, 1, 1).data
      edgeColor.setRGB(pixel[0] / 255, pixel[1] / 255, pixel[2] / 255, 'srgb')
    }
    const face = new MeshStandardMaterial({
      color: fill.color,
      map: fill.map,
      opacity: fill.opacity,
      transparent: fill.opacity < 1 || !!fill.map,
      metalness: 0.16,
      roughness: 0.34,
      polygonOffset: true,
      polygonOffsetFactor: -index,
      polygonOffsetUnits: -index,
    })
    const edge = new MeshStandardMaterial({
      color: edgeColor.multiplyScalar(0.65),
      metalness: 0.28,
      roughness: 0.3,
    })
    materials.push(face, edge)
    if ((name === 'AWS' || name === 'Prisma' || name === 'MySQL') && !fill.map) {
      const hsl = fill.color.getHSL({ h: 0, s: 0, l: 0 })
      if (hsl.l < 0.15 || name === 'MySQL') {
        const darkColor = new Color(name === 'MySQL' ? '#50b7d3' : '#dce3ea')
        themeColors.push(
          { material: face, original: face.color.clone(), dark: darkColor },
          { material: edge, original: edge.color.clone(), dark: darkColor },
        )
      }
    }
    fill.dispose()
    for (const shape of shapes) {
      const geometry = new ExtrudeGeometry(shape, {
        depth,
        steps: 1,
        curveSegments: 12,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelThickness: extent * 0.002,
        bevelSize: extent * 0.002,
      })
      // SVG gradient textures use untransformed XY coordinates as UVs.
      // ExtrudeGeometry already supplies these coordinates for its caps.
      geometry.translate(-center.x, -center.y, -depth / 2 + index * extent * 0.001)
      geometries.push(geometry)
      art.add(new Mesh(geometry, [face, edge]))
    }
  })

  const setDark = (value: boolean) => {
    themeColors.forEach(({ material, original, dark: darkColor }) => {
      material.color.copy(value ? darkColor : original)
    })
  }
  setDark(dark)
  return {
    object,
    materials,
    setDark,
    dispose() {
      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
      textures.forEach((texture) => texture.dispose())
    },
  }
}
