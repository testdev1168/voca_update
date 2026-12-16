// generate-icons-pure.mjs — canvas 없이 순수 JS로 PNG 생성
// 고체 색상의 간단한 아이콘을 직접 PNG 바이너리로 작성
import fs from 'fs';
import zlib from 'zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) {
    c ^= b;
    for (let i = 0; i < 8; i++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
}

function makePNG(size, rgbaFn) {
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(size * 4);
    for (let x = 0; x < size; x++) {
      const [r, g, b, a] = rgbaFn(x, y, size);
      row[x * 4] = r; row[x * 4 + 1] = g; row[x * 4 + 2] = b; row[x * 4 + 3] = a;
    }
    rows.push(Buffer.concat([Buffer.from([0]), row])); // filter byte
  }
  const raw = zlib.deflateSync(Buffer.concat(rows));
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // bit depth 8, RGBA
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', raw),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function iconRGBA(x, y, size) {
  const cx = size / 2, cy = size / 2;
  const radius = size / 2;
  const cornerR = size * 0.19;

  // Rounded rect mask
  const dx = Math.max(0, Math.abs(x - cx) - (cx - cornerR));
  const dy = Math.max(0, Math.abs(y - cy) - (cy - cornerR));
  if (dx * dx + dy * dy > cornerR * cornerR) return [0, 0, 0, 0];

  // Indigo background
  let r = 79, g = 70, b = 229, a = 255;

  const bx = size * 0.23, by = size * 0.27, bw = size * 0.53, bh = size * 0.45;
  const bx2 = bx + bw, by2 = by + bh;
  const rr = size * 0.025;

  // Book body (white)
  if (x >= bx + rr && x <= bx2 - rr && y >= by && y <= by2) { r=255;g=255;b=255; }
  else if (y >= by + rr && y <= by2 - rr && x >= bx && x <= bx2) { r=255;g=255;b=255; }
  // Book spine (light indigo)
  if (x >= bx && x <= bx + bw * 0.1 && y >= by && y <= by2) { r=199;g=210;b=254; }
  // Lines on page
  const lx = bx + bw * 0.15, lw = bw * 0.65, lh = size * 0.024;
  [[0.1,1],[0.22,1],[0.34,1],[0.46,0.68]].forEach(([t, ratio]) => {
    const ly = by + bh * (0.1 + t);
    if (x >= lx && x <= lx + lw * ratio && y >= ly && y <= ly + lh) { r=224;g=231;b=255; }
  });
  // Gold circle
  const gcx = size * 0.66, gcy = size * 0.66, gcr = size * 0.12;
  const gdx = x - gcx, gdy = y - gcy;
  if (gdx*gdx + gdy*gdy <= gcr*gcr) {
    r=251;g=191;b=36;
    // "A" letter approximation inside circle
    const ax = gdx / gcr, ay = gdy / gcr;
    if (Math.abs(ax) < 0.25 && ay < 0.1 && ay > -0.6 && Math.abs(ax) > 0.08) { r=255;g=255;b=255; }
    if (Math.abs(ax) < 0.25 && ay > -0.1 && ay < 0.1) { r=255;g=255;b=255; }
    if (Math.abs(ay + 0.5) < 0.08 && Math.abs(ax) < 0.03) { r=255;g=255;b=255; }
  }

  return [r, g, b, a];
}

fs.writeFileSync('public/icon-192.png', makePNG(192, iconRGBA));
fs.writeFileSync('public/icon-512.png', makePNG(512, iconRGBA));
console.log('✅ icon-192.png, icon-512.png 생성 완료');
