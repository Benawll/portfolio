#!/usr/bin/env node

/**
 * Generates D:\Portfolio\public\cv\Benjamin-Pequin-CV.pdf (strict 1-page A4)
 * from D:\Portfolio\src\data\cv-1page.md using Playwright Chromium.
 */

import { chromium } from 'playwright';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const CV_MD_PATH = resolve(ROOT, 'src', 'data', 'cv-1page.md');
const OUT_PDF_PATH = resolve(ROOT, 'public', 'cv', 'Benjamin-Pequin-CV.pdf');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function inlineFormat(str) {
  return escapeHtml(str)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/(^|\s)(https?:\/\/[^\s<]+)/g, '$1<a href="$2">$2</a>');
}

function markdownToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inList = false;
  let headerLines = [];
  let inHeader = false;

  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  const flushHeader = () => {
    if (inHeader) {
      out.push(`<header class="cv-header">${headerLines.join('\n')}</header>`);
      headerLines = [];
      inHeader = false;
    }
  };

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) {
      closeList();
      continue;
    }
    if (trimmed.startsWith('# ')) {
      closeList();
      inHeader = true;
      headerLines.push(`<h1>${inlineFormat(trimmed.slice(2))}</h1>`);
      continue;
    }
    if (trimmed.startsWith('## ')) {
      flushHeader();
      closeList();
      out.push(`<h2>${inlineFormat(trimmed.slice(3))}</h2>`);
      continue;
    }
    if (inHeader) {
      headerLines.push(`<p class="meta">${inlineFormat(trimmed)}</p>`);
      continue;
    }
    if (trimmed.startsWith('### ')) {
      closeList();
      out.push(`<h3>${inlineFormat(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith('- ')) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${inlineFormat(trimmed.slice(2))}</li>`);
    } else {
      closeList();
      out.push(`<p>${inlineFormat(trimmed)}</p>`);
    }
  }
  flushHeader();
  closeList();
  return out.join('\n');
}

async function main() {
  const md = await readFile(CV_MD_PATH, 'utf-8');
  const bodyHtml = markdownToHtml(md);

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<title>Benjamin PEQUIN — CV</title>
<style>
  @page { size: A4; margin: 9mm 12mm; }
  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    font-size: 8.15pt;
    line-height: 1.3;
    color: #18181b;
    margin: 0;
  }
  .cv-header {
    border-bottom: 1.5px solid #141413;
    padding-bottom: 5pt;
    margin-bottom: 6pt;
  }
  h1 {
    font-size: 17pt;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin: 0 0 2pt 0;
    color: #141413;
  }
  .meta {
    margin: 1.2pt 0;
    font-size: 8pt;
    color: #3f3f46;
  }
  .meta strong {
    color: #9a3412;
    font-size: 8.8pt;
  }
  h2 {
    font-size: 9pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #9a3412;
    border-bottom: 0.75px solid #d4d4d8;
    padding-bottom: 1.5pt;
    margin: 7pt 0 3.5pt 0;
    page-break-after: avoid;
  }
  h3 {
    font-size: 8.4pt;
    font-weight: 700;
    margin: 4.5pt 0 1.5pt 0;
    color: #141413;
    page-break-after: avoid;
  }
  h3 em {
    font-weight: 400;
    color: #52525b;
    font-style: normal;
  }
  p { margin: 1.5pt 0 3pt 0; }
  ul { margin: 1pt 0 3.5pt 0; padding-left: 12pt; }
  li { margin: 1pt 0; }
  code {
    font-family: Consolas, 'Courier New', monospace;
    font-size: 7.6pt;
    background: #f4f4f5;
    padding: 0.3pt 2.5pt;
    border-radius: 2pt;
  }
  a { color: #1d4ed8; text-decoration: none; }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  await mkdir(dirname(OUT_PDF_PATH), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.pdf({
      path: OUT_PDF_PATH,
      format: 'A4',
      printBackground: true,
      margin: { top: '9mm', right: '12mm', bottom: '9mm', left: '12mm' },
    });
    console.log(`Generated ${OUT_PDF_PATH}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
