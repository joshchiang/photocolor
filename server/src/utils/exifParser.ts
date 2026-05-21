/**
 * EXIF Parsing Utility
 * Extracts EXIF metadata from RAW image files.
 */

export interface ExifData {
  cameraModel: string;
  dateTime: string;
  iso: number;
  shutterSpeed: string;
  aperture: number;
  focalLength: number;
  whiteBalance: string;
}

export async function parseExif(_filePath: string): Promise<ExifData | null> {
  // TODO: Implement EXIF parsing
  throw new Error('EXIF parsing not yet implemented');
}
