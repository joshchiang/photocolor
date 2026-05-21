/**
 * RAW Decode Service
 * Handles decoding of RAW image files (CR2, CR3, ARW) using LibRaw bindings.
 */

export interface DecodedImage {
  width: number;
  height: number;
  data: Buffer;
  bitsPerSample: number;
}

export async function decodeRawFile(_filePath: string): Promise<DecodedImage> {
  // TODO: Implement RAW decoding using LibRaw (node-libraw binding)
  throw new Error('RAW decoding not yet implemented');
}
