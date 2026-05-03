// Generates minimal valid PNG icons without external deps
// Run: node generate-icons.mjs
import { writeFileSync, mkdirSync } from "fs";

mkdirSync("public/icons", { recursive: true });

function makePNG(size, bgR, bgG, bgB, fgR, fgG, fgB) {
  // Create a flat RGBA pixel array
  const pixels = new Uint8Array(size * size * 4);
  const cx = size / 2, cy = size / 2, r = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const dx = x - cx + 0.5, dy = y - cy + 0.5;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < r - 0.5) {
        // Inside circle — orange
        pixels[i] = fgR; pixels[i+1] = fgG; pixels[i+2] = fgB; pixels[i+3] = 255;
      } else {
        // Outside — dark bg
        pixels[i] = bgR; pixels[i+1] = bgG; pixels[i+2] = bgB; pixels[i+3] = 255;
      }
    }
  }

  // Draw a simple "B" shape in the center (dark pixels)
  const s = Math.floor(size * 0.25);
  const ox = Math.floor(size * 0.32), oy = Math.floor(size * 0.22);
  for (let y2 = 0; y2 < Math.floor(size * 0.56); y2++) {
    const px = Math.floor(ox), py = Math.floor(oy) + y2;
    if (px >= 0 && px < size && py >= 0 && py < size) {
      const i = (py * size + px) * 4;
      pixels[i] = bgR; pixels[i+1] = bgG; pixels[i+2] = bgB;
    }
  }
  // Two humps
  for (const [hy, hw] of [[0.28, 0.42], [0.50, 0.46]]) {
    const startY = Math.floor(hy * size), endY = Math.floor((hy + 0.22) * size);
    for (let y2 = startY; y2 < endY; y2++) {
      const rowPct = (y2 - startY) / (endY - startY);
      const bulge = Math.sin(rowPct * Math.PI) * hw * size;
      const px2 = Math.floor(ox + bulge);
      if (px2 >= 0 && px2 < size && y2 >= 0 && y2 < size) {
        const i = (y2 * size + px2) * 4;
        pixels[i] = bgR; pixels[i+1] = bgG; pixels[i+2] = bgB;
      }
    }
  }

  return encodePNG(size, size, pixels);
}

function encodePNG(w, h, pixels) {
  // Minimal PNG encoder
  function crc32(buf) {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[i] = c;
    }
    let crc = 0xffffffff;
    for (const b of buf) crc = table[(crc ^ b) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function chunk(type, data) {
    const typeBytes = Buffer.from(type, "ascii");
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const crcBuf = Buffer.concat([typeBytes, data]);
    const crcVal = Buffer.alloc(4); crcVal.writeUInt32BE(crc32(crcBuf));
    return Buffer.concat([len, typeBytes, data, crcVal]);
  }

  function deflate(data) {
    // Minimal uncompressed zlib stream
    const blocks = [];
    const BSIZE = 65535;
    for (let i = 0; i < data.length; i += BSIZE) {
      const block = data.slice(i, i + BSIZE);
      const last = i + BSIZE >= data.length ? 1 : 0;
      const hdr = Buffer.alloc(5);
      hdr[0] = last;
      hdr.writeUInt16LE(block.length, 1);
      hdr.writeUInt16LE(~block.length & 0xffff, 3);
      blocks.push(hdr, Buffer.from(block));
    }
    let adler = 1, s1 = 1, s2 = 0;
    for (const b of data) { s1 = (s1 + b) % 65521; s2 = (s2 + s1) % 65521; }
    adler = (s2 << 16) | s1;
    const adlerBuf = Buffer.alloc(4); adlerBuf.writeUInt32BE(adler);
    return Buffer.concat([Buffer.from([0x78, 0x01]), ...blocks, adlerBuf]);
  }

  // Build raw image data with filter bytes
  const raw = [];
  for (let y = 0; y < h; y++) {
    raw.push(0); // filter type None
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      raw.push(pixels[i], pixels[i+1], pixels[i+2], pixels[i+3]);
    }
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; // bit depth, RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const idat = deflate(Buffer.from(raw));
  const iend = Buffer.alloc(0);

  return Buffer.concat([sig, chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", iend)]);
}

for (const size of [16, 48, 128]) {
  const png = makePNG(size, 17, 17, 17, 247, 147, 26);
  writeFileSync(`public/icons/icon${size}.png`, png);
  console.log(`icon${size}.png written`);
}
