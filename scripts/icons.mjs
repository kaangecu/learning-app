import { readFileSync } from 'node:fs'
import sharp from 'sharp'
const svg = readFileSync('public/icon.svg')
await sharp(svg).resize(192).png().toFile('public/icon-192.png')
await sharp(svg).resize(512).png().toFile('public/icon-512.png')
await sharp(svg).resize(512).png().toFile('public/icon-mask.png')
