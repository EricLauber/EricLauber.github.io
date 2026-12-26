// Reads an image's pixel size from the start of a PNG or JPEG file, so a
// post's preview image can declare its real width and height without an
// extra dependency. Link previews on LinkedIn and Facebook support PNG and
// JPEG reliably, so those are the only formats accepted.
export interface ImageSize {
  width: number
  height: number
  type: 'png' | 'jpeg'
}

export function readImageSize(bytes: Uint8Array): ImageSize {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)

  // PNG: 8-byte signature, then the IHDR chunk holds width and height.
  if (bytes.length >= 24 && view.getUint32(0) === 0x89504e47 && view.getUint32(4) === 0x0d0a1a0a) {
    return { width: view.getUint32(16), height: view.getUint32(20), type: 'png' }
  }

  // JPEG: walk the segments until a start-of-frame marker, which holds the size.
  if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
    let offset = 2
    while (offset + 9 < bytes.length) {
      if (bytes[offset] !== 0xff) break
      const marker = bytes[offset + 1]
      const length = view.getUint16(offset + 2)
      const isStartOfFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)
      if (isStartOfFrame) {
        return { width: view.getUint16(offset + 7), height: view.getUint16(offset + 5), type: 'jpeg' }
      }
      offset += 2 + length
    }
  }

  throw new Error('Preview images must be PNG or JPEG files.')
}
