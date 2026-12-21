import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import sharp from 'sharp';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));

const socialImage = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill="#ffffff" opacity=".13"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#090909"/>
    <rect width="1200" height="630" fill="url(#dots)"/>
    <rect x="80" y="80" width="1040" height="470" rx="8" fill="none" stroke="#ffffff" stroke-opacity=".18"/>
    <rect x="112" y="130" width="64" height="5" rx="2.5" fill="#a7f3d0"/>
    <text x="112" y="247" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="62" font-weight="700">Ojashwa Tripathi</text>
    <text x="112" y="315" fill="#d4d4d8" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="500">Java Backend and GenAI Engineer</text>
    <text x="112" y="368" fill="#a7f3d0" font-family="Consolas, 'Courier New', monospace" font-size="21">Spring Boot | Spring AI | Agentic RAG</text>
    <path d="M112 430h976" stroke="#ffffff" stroke-opacity=".18"/>
    <text x="112" y="505" fill="#a1a1aa" font-family="Consolas, 'Courier New', monospace" font-size="18">portfolio.ojashwa.me</text>
    <text x="1088" y="505" fill="#71717a" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="15">JAVA / GENAI</text>
  </svg>
`;

const iconSvg = (size) => `
  <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 180 180">
    <rect width="180" height="180" rx="32" fill="#090909"/>
    <rect x="5" y="5" width="170" height="170" rx="28" fill="none" stroke="#ffffff" stroke-width="3"/>
    <path d="M25 35h34" stroke="#a7f3d0" stroke-width="6" stroke-linecap="round"/>
    <text x="90" y="119" fill="#ffffff" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="700">OT</text>
  </svg>
`;

await mkdir(publicDir, { recursive: true });

await sharp(Buffer.from(socialImage))
  .png({ compressionLevel: 9 })
  .toFile(resolve(publicDir, 'og-image.png'));

const appleTouchIcon = await sharp(Buffer.from(iconSvg(180)))
  .png({ compressionLevel: 9 })
  .toBuffer();
const faviconPng = await sharp(Buffer.from(iconSvg(32)))
  .png({ compressionLevel: 9 })
  .toBuffer();

await writeFile(resolve(publicDir, 'apple-touch-icon.png'), appleTouchIcon);
await writeFile(resolve(publicDir, 'favicon-32x32.png'), faviconPng);

const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);
icoHeader.writeUInt8(32, 6);
icoHeader.writeUInt8(32, 7);
icoHeader.writeUInt16LE(1, 10);
icoHeader.writeUInt16LE(32, 12);
icoHeader.writeUInt32LE(faviconPng.length, 14);
icoHeader.writeUInt32LE(icoHeader.length, 18);

await writeFile(resolve(publicDir, 'favicon.ico'), Buffer.concat([icoHeader, faviconPng]));
