// generate-icons.mjs  — Node.js (ESM) 아이콘 생성 스크립트
// sharp 없이 간단한 PNG를 직접 생성 (pure JS)
// 완전한 PNG 바이너리를 작성합니다.
import { createCanvas } from 'canvas';
import fs from 'fs';

function drawIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background gradient (approximated as solid indigo)
  ctx.fillStyle = '#4f46e5';
  const r = size * 0.19;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fill();

  // Book body
  const bx = size * 0.23, by = size * 0.27, bw = size * 0.53, bh = size * 0.45;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, size * 0.025);
  ctx.fill();

  // Spine
  ctx.fillStyle = '#c7d2fe';
  ctx.beginPath();
  ctx.roundRect(bx, by, bw * 0.1, bh, size * 0.012);
  ctx.fill();

  // Lines
  ctx.fillStyle = '#e0e7ff';
  const lx = bx + bw * 0.15, lw = bw * 0.65, lh = size * 0.024;
  [[0.1],[0.22],[0.34],[0.46]].forEach(([t]) => {
    ctx.beginPath();
    ctx.roundRect(lx, by + bh * (0.1 + t), lw * (t < 0.35 ? 1 : 0.68), lh, 4);
    ctx.fill();
  });

  // Gold circle (A)
  const cx2 = size * 0.66, cy2 = size * 0.66, cr = size * 0.12;
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(cx2, cy2, cr, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = `bold ${cr * 1.2}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A', cx2, cy2 + cr * 0.1);

  return canvas.toBuffer('image/png');
}

fs.writeFileSync('public/icon-192.png', drawIcon(192));
fs.writeFileSync('public/icon-512.png', drawIcon(512));
console.log('✅ icon-192.png, icon-512.png 생성 완료');
