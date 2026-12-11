/**
 * Dependency-free JPEG/PNG dimension reader used only by the build verifier.
 *
 * It parses the PNG IHDR chunk or the first JPEG start-of-frame marker. It is never imported by
 * the client barrel, so no image library is added to the browser bundle.
 */

export type ImageDimensions = {
  readonly width: number;
  readonly height: number;
};

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

const readUint32BE = (bytes: Uint8Array, offset: number): number =>
  ((bytes[offset] ?? 0) << 24) |
  ((bytes[offset + 1] ?? 0) << 16) |
  ((bytes[offset + 2] ?? 0) << 8) |
  (bytes[offset + 3] ?? 0);

const readUint16BE = (bytes: Uint8Array, offset: number): number =>
  ((bytes[offset] ?? 0) << 8) | (bytes[offset + 1] ?? 0);

const isPng = (bytes: Uint8Array): boolean =>
  PNG_SIGNATURE.every((value, index) => bytes[index] === value);

const isJpeg = (bytes: Uint8Array): boolean => bytes[0] === 0xff && bytes[1] === 0xd8;

const readPng = (bytes: Uint8Array): ImageDimensions | null => {
  if (!isPng(bytes) || bytes.length < 24) {
    return null;
  }

  return { width: readUint32BE(bytes, 16), height: readUint32BE(bytes, 20) };
};

const isStartOfFrame = (marker: number): boolean =>
  marker === 0xc0 ||
  marker === 0xc1 ||
  marker === 0xc2 ||
  marker === 0xc3 ||
  marker === 0xc5 ||
  marker === 0xc6 ||
  marker === 0xc7 ||
  marker === 0xc9 ||
  marker === 0xca ||
  marker === 0xcb ||
  marker === 0xcd ||
  marker === 0xce ||
  marker === 0xcf;

const readJpeg = (bytes: Uint8Array): ImageDimensions | null => {
  if (!isJpeg(bytes)) {
    return null;
  }

  let index = 2;

  while (index + 1 < bytes.length) {
    if (bytes[index] !== 0xff) {
      index += 1;
      continue;
    }

    let marker = bytes[index + 1] ?? 0;

    while (marker === 0xff && index + 1 < bytes.length) {
      index += 1;
      marker = bytes[index + 1] ?? 0;
    }

    if (marker === 0xd9 || marker === 0xda) {
      return null;
    }

    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      index += 2;
      continue;
    }

    const length = readUint16BE(bytes, index + 2);

    if (isStartOfFrame(marker)) {
      if (index + 9 >= bytes.length) {
        return null;
      }

      return {
        height: readUint16BE(bytes, index + 5),
        width: readUint16BE(bytes, index + 7),
      };
    }

    if (length < 2) {
      return null;
    }

    index += 2 + length;
  }

  return null;
};

export const readImageDimensions = (bytes: Uint8Array): ImageDimensions | null =>
  readPng(bytes) ?? readJpeg(bytes);
