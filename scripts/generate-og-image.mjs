import sharp from 'sharp'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')
const input = join(publicDir, 'og-image.svg')
const output = join(publicDir, 'og-image.png')

await sharp(input)
  .resize(1200, 630)
  .png()
  .toFile(output)

console.log('Created og-image.png (1200×630)')
