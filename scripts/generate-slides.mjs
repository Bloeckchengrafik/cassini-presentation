import { readdir, readFile, writeFile } from 'node:fs/promises'
import { basename, extname, relative, resolve } from 'node:path'
import YAML from 'yaml'

const root = resolve(import.meta.dirname, '..')
const framesDir = resolve(root, 'frames')
const output = resolve(root, 'slides.md')
const supportedImages = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif'])
const yamlExtensions = new Set(['.yaml', '.yml'])
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })

const entries = (await readdir(framesDir, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
  .map((entry) => entry.name)

const imageByStem = new Map()
const yamlByStem = new Map()

for (const name of entries) {
  const extension = extname(name).toLowerCase()
  const stem = basename(name, extension)
  if (supportedImages.has(extension)) imageByStem.set(stem, name)
  if (yamlExtensions.has(extension)) yamlByStem.set(stem, name)
}

const slideStems = new Set([...imageByStem.keys(), ...yamlByStem.keys()])
const orderedStems = [...slideStems].sort(collator.compare)

function yamlBlock(value) {
  const document = YAML.stringify(value, { lineWidth: 0 }).trimEnd()
  return `\n${document}\n---`
}

function webPath(file) {
  return `./${relative(root, resolve(framesDir, file)).split('\\\\').join('/')}`
}

async function readDescriptor(file) {
  if (!file) return {}
  const source = await readFile(resolve(framesDir, file), 'utf8')
  const descriptor = YAML.parse(source) ?? {}
  if (typeof descriptor !== 'object' || Array.isArray(descriptor)) {
    throw new Error(`${file} must contain a YAML object`)
  }
  return descriptor
}

const slides = []

for (const stem of orderedStems) {
  const image = imageByStem.get(stem)
  const yamlFile = yamlByStem.get(stem)
  const descriptor = await readDescriptor(yamlFile)

  if (image) {
    const meta = { ...descriptor, layout: descriptor.layout ?? 'frame' }
    delete meta.slide
    delete meta.src
    slides.push(`${yamlBlock(meta)}\n\n<FrameSlide src="${webPath(image)}" alt="${stem}" />`)
    continue
  }

  const { slide = 'embed', src, ...meta } = descriptor
  if (!src) throw new Error(`${yamlFile} needs a "src" field`)

  if (slide === 'embed') {
    slides.push(`${yamlBlock({ ...meta, layout: meta.layout ?? 'frame' })}\n\n<EmbedSlide src="${src}" title="${stem}" />`)
    continue
  }

  if (slide === 'image' || slide === 'svg') {
    slides.push(`${yamlBlock({ ...meta, layout: meta.layout ?? 'frame' })}\n\n<FrameSlide src="${src}" alt="${stem}" />`)
    continue
  }

  throw new Error(`${yamlFile} uses unsupported slide type "${slide}"`)
}

const deck = `---${yamlBlock({
  theme: 'default',
  title: 'Cassini',
  width: 1903,
  height: 1080,
  aspectRatio: '1903/1080',
  canvasWidth: 1903,
  transition: 'fade',
  lineNumbers: false,
  download: false,
})}${slides.join('\n\n---')}\n`.replaceAll("download: false\n---\nlayout: frame", "download: false\nlayout: frame")

await writeFile(output, deck)
console.log(`Generated ${orderedStems.length} slides in ${relative(root, output)}`)
