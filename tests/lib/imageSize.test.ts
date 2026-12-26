import { describe, it, expect } from 'vitest'
import { readImageSize } from '@/lib/imageSize'

function pngHeader(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(24)
  const view = new DataView(bytes.buffer)
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  view.setUint32(8, 13)
  bytes.set([0x49, 0x48, 0x44, 0x52], 12) // IHDR
  view.setUint32(16, width)
  view.setUint32(20, height)
  return bytes
}

function jpegHeader(width: number, height: number): Uint8Array {
  // SOI, an APP0 segment to skip over, then SOF0 with the frame size.
  const bytes = new Uint8Array([
    0xff, 0xd8,
    0xff, 0xe0, 0x00, 0x06, 0x4a, 0x46, 0x49, 0x46,
    0xff, 0xc0, 0x00, 0x11, 0x08, 0, 0, 0, 0, 0x03,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  ])
  const view = new DataView(bytes.buffer)
  view.setUint16(15, height)
  view.setUint16(17, width)
  return bytes
}

describe('readImageSize', () => {
  it('reads a PNG', () => {
    expect(readImageSize(pngHeader(1200, 630))).toEqual({ width: 1200, height: 630, type: 'png' })
  })

  it('reads a JPEG, skipping segments before the frame', () => {
    expect(readImageSize(jpegHeader(1200, 630))).toEqual({ width: 1200, height: 630, type: 'jpeg' })
  })

  it('rejects other formats', () => {
    expect(() => readImageSize(new TextEncoder().encode('<svg></svg>'))).toThrow('PNG or JPEG')
  })
})
