import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';

async function generateUnwantQR() {
  const targetUrl = 'https://unwant.in/download';
  
  // Create qr matrix
  const qr = QRCode.create(targetUrl, { errorCorrectionLevel: 'H' });
  const modules = qr.modules;
  const size = modules.size;
  
  const cellSize = 10;
  const margin = 30;
  const totalSize = size * cellSize + margin * 2;
  
  const purple = '#7033F3';
  
  // We will build an SVG string
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalSize} ${totalSize}" width="500" height="500">\n`;
  svg += `  <rect width="${totalSize}" height="${totalSize}" fill="#FFFFFF" rx="24"/>\n`;
  
  // Mask off the 3 position detection patterns (top-left, top-right, bottom-left) each 7x7 modules
  // and the central logo area (approx 9x9 modules in center)
  const centerStart = Math.floor((size - 9) / 2);
  const centerEnd = centerStart + 9;
  
  function isPositionPattern(r, c) {
    if (r < 7 && c < 7) return true; // top-left
    if (r < 7 && c >= size - 7) return true; // top-right
    if (r >= size - 7 && c < 7) return true; // bottom-left
    return false;
  }
  
  function isCenterLogo(r, c) {
    return r >= centerStart && r < centerEnd && c >= centerStart && c < centerEnd;
  }
  
  // Render modules as rounded squares
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isPositionPattern(r, c) || isCenterLogo(r, c)) continue;
      
      if (modules.get(r, c)) {
        const x = margin + c * cellSize;
        const y = margin + r * cellSize;
        svg += `  <rect x="${x}" y="${y}" width="${cellSize - 1}" height="${cellSize - 1}" rx="2.5" fill="${purple}"/>\n`;
      }
    }
  }
  
  // Render Custom Finder Patterns (Position Markers) with smooth rounded corners
  function drawFinderPattern(x, y) {
    const finderSize = 7 * cellSize;
    // Outer rounded square border
    svg += `  <rect x="${x}" y="${y}" width="${finderSize}" height="${finderSize}" rx="${cellSize * 2}" fill="none" stroke="${purple}" stroke-width="${cellSize * 1.2}"/>\n`;
    // Inner rounded square dot
    const innerSize = 3 * cellSize;
    const innerOffset = 2 * cellSize;
    svg += `  <rect x="${x + innerOffset}" y="${y + innerOffset}" width="${innerSize}" height="${innerSize}" rx="${cellSize}" fill="${purple}"/>\n`;
  }
  
  // Top-Left
  drawFinderPattern(margin, margin);
  // Top-Right
  drawFinderPattern(margin + (size - 7) * cellSize, margin);
  // Bottom-Left
  drawFinderPattern(margin, margin + (size - 7) * cellSize);
  
  // Render Center UNwant Logo Badge
  const badgeX = margin + centerStart * cellSize - 2;
  const badgeY = margin + centerStart * cellSize - 2;
  const badgeSize = 9 * cellSize + 4;
  const badgeRadius = 18;
  
  svg += `  <rect x="${badgeX}" y="${badgeY}" width="${badgeSize}" height="${badgeSize}" rx="${badgeRadius}" fill="${purple}" stroke="#FFFFFF" stroke-width="4"/>\n`;
  
  // White Logo Text inside central badge
  const textCenterX = badgeX + badgeSize / 2;
  const textStartY = badgeY + badgeSize * 0.44;
  const secondLineY = badgeY + badgeSize * 0.76;
  
  svg += `  <text x="${textCenterX}" y="${textStartY}" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="${badgeSize * 0.38}" fill="#FFFFFF" text-anchor="middle" dominant-baseline="central" letter-spacing="-1">UN</text>\n`;
  svg += `  <text x="${textCenterX}" y="${secondLineY}" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="${badgeSize * 0.28}" fill="#FFFFFF" text-anchor="middle" dominant-baseline="central" letter-spacing="-0.5">want</text>\n`;
  
  svg += `</svg>`;
  
  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  
  fs.writeFileSync(path.join(publicDir, 'unwant-qr.svg'), svg, 'utf-8');
  console.log('Successfully generated public/unwant-qr.svg');
}

generateUnwantQR().catch(console.error);
