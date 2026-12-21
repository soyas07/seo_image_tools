/**
 * Finds the preview JPEG that cameras embed inside RAW files (NEF, CR2, ARW,
 * DNG, RAF, ORF, ...). Pure byte scanning on a Uint8Array, so the same code
 * runs in the browser and on the server (a Node Buffer is a Uint8Array).
 */

/** Index of the next FF D8 FF (JPEG start-of-image) at or after `from`, or -1. */
function findSoi(buf: Uint8Array, from: number): number {
  for (let i = buf.indexOf(0xff, from); i !== -1 && i + 2 < buf.length; i = buf.indexOf(0xff, i + 1)) {
    if (buf[i + 1] === 0xd8 && buf[i + 2] === 0xff) return i;
  }
  return -1;
}

/**
 * Walks the JPEG starting at `start` (which points at an SOI marker) segment by
 * segment. Returns where it ends and whether it is a baseline/progressive JPEG
 * that browsers and Sharp can decode, or null if the bytes aren't a
 * well-formed JPEG.
 *
 * Walking segments (rather than searching for the first FF D9) matters for two
 * reasons: the EXIF block of a preview often contains its own thumbnail JPEG,
 * whose FF D9 would cut the preview short; and Canon CR2 and many DNG files
 * store the sensor data itself as *lossless* JPEG (SOF3). That block is bigger
 * than the preview but can't be decoded, so it must not be picked.
 */
function parseJpeg(buf: Uint8Array, start: number): { end: number; decodable: boolean } | null {
  let i = start + 2;
  let decodable: boolean | null = null;
  let sawDqt = false; // quantization table: every baseline/progressive JPEG defines one before its frame
  let sawDht = false; // Huffman table: needed before the first scan

  while (i + 3 < buf.length) {
    if (buf[i] !== 0xff) return null;
    let marker = buf[i + 1];
    while (marker === 0xff && i + 2 < buf.length) marker = buf[++i + 1]; // fill bytes

    if (marker === 0xd9) return decodable === null ? null : { end: i + 2, decodable };
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) { i += 2; continue; } // no length field

    const len = (buf[i + 2] << 8) | buf[i + 3];
    if (len < 2) return null;

    if (marker === 0xdb) sawDqt = true;
    if (marker === 0xc4) sawDht = true;

    // Start-of-frame: 0xC0 baseline, 0xC1 extended, 0xC2 progressive are decodable.
    // Other SOFs (lossless 0xC3, hierarchical, arithmetic) are not.
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      decodable = marker <= 0xc2 && sawDqt;
    }

    i += 2 + len;

    if (marker === 0xda) {
      if (decodable === null) return null; // scan before any frame header: not a real JPEG
      if (!sawDht) decodable = false;
      // Entropy-coded scan data follows: skip to the next real marker.
      // Inside scan data FF is always followed by 00 (stuffing) or a restart marker.
      while (i + 1 < buf.length) {
        if (buf[i] === 0xff && buf[i + 1] !== 0x00 && !(buf[i + 1] >= 0xd0 && buf[i + 1] <= 0xd7)) break;
        i++;
      }
    }
  }
  return null;
}

/**
 * The decodable JPEGs over 50 KB inside a RAW file, largest first. The largest
 * is normally the camera's preview; anything under 50 KB is a thumbnail. A
 * block of sensor data can occasionally look like a JPEG, so callers should
 * fall back to the next candidate if decoding one fails.
 */
export function findEmbeddedJpegs(buf: Uint8Array): Uint8Array[] {
  const found: Uint8Array[] = [];
  let pos = 0;

  while (true) {
    const start = findSoi(buf, pos);
    if (start === -1) break;

    const parsed = parseJpeg(buf, start);
    if (!parsed) {
      pos = start + 1;
      continue;
    }

    if (parsed.decodable && parsed.end - start > 50_000) found.push(buf.subarray(start, parsed.end));
    pos = parsed.end;
  }

  return found.sort((x, y) => y.length - x.length);
}
