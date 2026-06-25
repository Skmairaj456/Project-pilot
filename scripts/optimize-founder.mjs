import sharp from 'sharp'
import { statSync } from 'fs'

const input = 'public/founder-v2.png'
const output = 'public/founder-v2.webp'

await sharp(input)
  .resize({ height: 1400, withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(output)

const kb = Math.round(statSync(output).size / 1024)
console.log(`Created ${output} (${kb} KB)`)
