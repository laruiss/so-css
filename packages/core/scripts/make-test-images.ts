/**
 * Writes the PNG fixtures used by the shape-wrap browser tests.
 * Run once with `node scripts/make-test-images.ts`; the output is committed.
 */
import { Buffer } from 'node:buffer'
import { writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { deflateSync } from 'node:zlib'

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) {
    c = c & 1
      ? 0xEDB88320 ^ (c >>> 1)
      : c >>> 1
  }
  return c >>> 0
})

function crc32(buffer: Buffer): number {
  let crc = 0xFFFFFFFF
  for (const byte of buffer) crc = CRC_TABLE[(crc ^ byte) & 0xFF]! ^ (crc >>> 8)
  return (crc ^ 0xFFFFFFFF) >>> 0
}

function chunk(type: string, data: Buffer): Buffer {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const body = Buffer.concat([
    Buffer.from(type, 'ascii'),
    data,
  ])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([length, body, crc])
}

/** RGBA PNG of `size` x `size` pixels, opaque black where `opaque(x, y)`. */
function png(size: number, opaque: (x: number, y: number) => boolean): Buffer {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(size, 0)
  header.writeUInt32BE(size, 4)
  header.set([8, 6, 0, 0, 0], 8)
  const rows = Buffer.alloc(size * (1 + size * 4))
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      rows[y * (1 + size * 4) + 1 + x * 4 + 3] = opaque(x, y)
        ? 255
        : 0
    }
  }
  return Buffer.concat([
    Buffer.from([
      0x89,
      0x50,
      0x4E,
      0x47,
      0x0D,
      0x0A,
      0x1A,
      0x0A,
    ]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

const out = resolve(import.meta.dirname, '../test/fixtures/images')
const size = 200
const r = size / 2
writeFileSync(join(out, 'circle.png'), png(size, (x, y) => (x + 0.5 - r) ** 2 + (y + 0.5 - r) ** 2 <= r * r))
writeFileSync(join(out, 'square.png'), png(size, () => true))
