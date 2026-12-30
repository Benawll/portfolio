#!/usr/bin/env node

/**
 * Generates D:\Portfolio\public\cv\Benjamin-Pequin-CV.pdf (strict 1-page A4)
 * from D:\Portfolio\src\data\cv-1page.md using Playwright Chromium.
 *
 * Includes blocking quality gates:
 *   - Static TTF font validation (magic bytes + no `fvar` table)
 *   - Pre-PDF Playwright DOM checks (Range-based 0 h3 wrap + vertical alignment,
 *     body font-size >= 8.1pt, 0 em-dash, 0 blacklist terms, 1 portfolio URL in header)
 *   - Post-PDF binary verification via `uv run --with pypdf` (pages === 1,
 *     0 em-dash in /Title & text, 0 broken ligatures, 0 spurious spaces in key terms,
 *     intact portfolio URL, valid /URI annotations for Portfolio, GitHub, LinkedIn)
 */

import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const CV_MD_PATH = resolve(ROOT, 'src', 'data', 'cv-1page.md');
const FONTS_DIR = resolve(__dirname, 'fonts');
const OUT_PDF_PATH = resolve(ROOT, 'public', 'cv', 'Benjamin-Pequin-CV.pdf');

const PORTFOLIO_URL = 'https://benjamin-pequin-portfolio.vercel.app';
const PORTFOLIO_DISPLAY = 'benjamin-pequin-portfolio.vercel.app';
const GITHUB_URL = 'https://github.com/Benawll';
const LINKEDIN_URL = 'https://www.linkedin.com/in/benjamin-p%C3%A9quin';

const BLACKLIST = [
  'Freelance',
  'Sunderbloom',
  'Token Optimizer',
  'Awll Disk Utility',
  'MVVM',
  'F1 0.9995',
  'ROC-AUC 1.0',
  '16 892 evt/s',
  'P95 4.68 ms',
  'solutions IA industrialisées',
];

const STATIC_FONT_SPECS = [
  { file: 'IBMPlexSans-Regular.ttf', weight: 400 },
  { file: 'IBMPlexSans-Medium.ttf', weight: 500 },
  { file: 'IBMPlexSans-SemiBold.ttf', weight: 600 },
  { file: 'IBMPlexSans-Bold.ttf', weight: 700 },
];

function validateStaticFontBuffer(buf, label) {
  if (buf.length < 20000) {
    throw new Error(`Font ${label} is unexpectedly small (${buf.length} bytes)`);
  }
  const sfnt = buf.readUInt32BE(0);
  const isTTF = sfnt === 0x00010000;
  const isOTF = buf.toString('ascii', 0, 4) === 'OTTO';
  if (!isTTF && !isOTF) {
    throw new Error(
      `Font ${label} has invalid sfnt magic bytes: 0x${sfnt.toString(16)}`,
    );
  }
  const numTables = buf.readUInt16BE(4);
  const tags = new Set();
  for (let i = 0; i < numTables; i += 1) {
    const offset = 12 + i * 16;
    if (offset + 4 > buf.length) {
      throw new Error(`Font ${label} table directory truncated at index ${i}`);
    }
    tags.add(buf.toString('ascii', offset, offset + 4));
  }
  if (tags.has('fvar')) {
    throw new Error(
      `Font ${label} is a variable font (contains 'fvar' table); static TTF required`,
    );
  }
  return { isTTF, isOTF, bytes: buf.length };
}

async function loadEmbeddedFontCss() {
  const missing = STATIC_FONT_SPECS.filter(
    (s) => !existsSync(resolve(FONTS_DIR, s.file)),
  );
  if (missing.length > 0) {
    console.warn(
      `Static IBM Plex Sans font files missing (${missing.map((m) => m.file).join(', ')}). Falling back to Liberation Sans / Helvetica / Arial.`,
    );
    return {
      fontFaceCss: '',
      fontFamily: `'Liberation Sans', Helvetica, Arial, sans-serif`,
    };
  }

  const rules = [];
  for (const spec of STATIC_FONT_SPECS) {
    const fullPath = resolve(FONTS_DIR, spec.file);
    const buf = await readFile(fullPath);
    const info = validateStaticFontBuffer(buf, spec.file);
    const b64 = buf.toString('base64');
    const mime = info.isOTF ? 'font/otf' : 'font/ttf';
    const format = info.isOTF ? 'opentype' : 'truetype';
    rules.push(`@font-face {
  font-family: 'IBM Plex Sans';
  font-style: normal;
  font-weight: ${spec.weight};
  font-display: swap;
  src: url(data:${mime};base64,${b64}) format('${format}');
}`);
  }
  console.log(
    `Loaded and validated ${rules.length} static IBM Plex Sans TTF fonts (no fvar table).`,
  );
  return {
    fontFaceCss: rules.join('\n'),
    fontFamily: `'IBM Plex Sans', 'Liberation Sans', Helvetica, Arial, sans-serif`,
  };
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

function inlineFormat(str) {
  // Markdown backslash escapes (\& \~ \# \_ ...) -> literal characters
  const unescaped = str.replace(/\\([&~#_.!()\[\]-])/g, '$1');
  return escapeHtml(unescaped)
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
      (_, label, url) => `<a href="${escapeAttr(url)}">${label}</a>`,
    )
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}

function formatH3(content) {
  // Split "Title *(Right-aligned meta)*" into a single-line flex row
  const match = content.match(/^(.+?)\s+\*\((.+)\)\*$/);
  if (match) {
    return `<h3><span class="h3-title">${inlineFormat(match[1])}</span><span class="h3-meta">${inlineFormat(match[2])}</span></h3>`;
  }
  return `<h3><span class="h3-title">${inlineFormat(content)}</span></h3>`;
}

function markdownToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inList = false;
  let headerLines = [];
  let inHeader = false;
  let currentSection = '';

  const closeList = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
  };

  const flushHeader = () => {
    if (inHeader) {
      out.push(`<header class="cv-header">
  <div class="cv-header-left">
    ${headerLines.join('\n    ')}
  </div>
  <a class="portfolio-cta" href="${PORTFOLIO_URL}">
    <span class="cta-title">Voir mon portfolio &amp; études de cas &rarr;</span>
    <span class="cta-url">${PORTFOLIO_DISPLAY}</span>
  </a>
</header>`);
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
      currentSection = trimmed.slice(3).trim().toLowerCase();
      out.push(`<h2>${inlineFormat(trimmed.slice(3))}</h2>`);
      continue;
    }
    if (inHeader) {
      headerLines.push(`<p class="meta">${inlineFormat(trimmed)}</p>`);
      continue;
    }
    if (trimmed.startsWith('### ')) {
      closeList();
      out.push(formatH3(trimmed.slice(4)));
    } else if (/^[-*] /.test(trimmed)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${inlineFormat(trimmed.slice(2))}</li>`);
    } else {
      closeList();
      const cls =
        currentSection === 'profil'
          ? ' class="profile-summary"'
          : ' class="section-note"';
      out.push(`<p${cls}>${inlineFormat(trimmed)}</p>`);
    }
  }
  flushHeader();
  closeList();
  return out.join('\n');
}

function runPostPdfChecks(pdfPath) {
  const pyScript = `
import json, re, sys
from pypdf import PdfReader

pdf_path = sys.argv[1]
blacklist = json.loads(sys.argv[2])
expected_uris = json.loads(sys.argv[3])

reader = PdfReader(pdf_path)
page_count = len(reader.pages)
errors = []

if page_count != 1:
    errors.append(f"Expected exactly 1 PDF page, got {page_count}")

meta = reader.metadata or {}
title = str(meta.get("/Title") or "")
if "\\u2014" in title:
    errors.append(f"Em-dash found in PDF /Title metadata: {title!r}")

text = reader.pages[0].extract_text() or ""

if "\\u2014" in text:
    errors.append("Em-dash (\\u2014) found in extracted PDF text")

for lig_code, lig_name in [("\\ufb00", "ff"), ("\\ufb01", "fi"), ("\\ufb02", "fl"), ("\\ufb03", "ffi"), ("\\ufb04", "ffl")]:
    if lig_code in text:
        errors.append(f"Broken ligature ({lig_name}, {repr(lig_code)}) found in PDF text")

lower_text = text.lower()
for term in blacklist:
    if term.lower() in lower_text:
        errors.append(f"Blacklisted term found in PDF text: {term!r}")

for required in ["Benjamin PÉQUIN", "Java", "Python", "GitLab CI", "Evidently AI", "benjamin-pequin-portfolio.vercel.app"]:
    if required not in text:
        errors.append(f"Required token missing or corrupted in PDF text: {required!r}")

for bad_pattern, label in [
    (r"J\\s+ava|Ja\\s+va|Jav\\s+a", "spurious space inside Java"),
    (r"P\\s+ython|Py\\s+thon|Pyt\\s+hon|Pyth\\s+on|Pytho\\s+n", "spurious space inside Python"),
    (r"Git\\s+Lab|GitLab\\s{2,}CI", "spurious space inside GitLab CI"),
    (r"Eviden\\s+tly|Evidently\\s{2,}AI", "spurious space inside Evidently AI"),
]:
    if re.search(bad_pattern, text):
        errors.append(f"PDF text extraction glitch: {label}")

uris = []
annots = reader.pages[0].get("/Annots") or []
for ref in annots:
    obj = ref.get_object()
    action = obj.get("/A")
    if action:
        action_obj = action.get_object()
        uri = action_obj.get("/URI")
        if uri:
            uris.append(str(uri))

norm_uris = [u.rstrip("/") for u in uris]
for exp in expected_uris:
    if exp.rstrip("/") not in norm_uris:
        errors.append(f"Missing PDF /URI annotation: {exp!r} (found: {uris})")

print(json.dumps({
    "pages": page_count,
    "title": title,
    "textLength": len(text),
    "uris": uris,
    "errors": errors,
}, ensure_ascii=False))

if errors:
    sys.exit(1)
`;

  const output = execFileSync(
    'uv',
    [
      'run',
      '--with',
      'pypdf',
      'python',
      '-c',
      pyScript,
      pdfPath,
      JSON.stringify(BLACKLIST),
      JSON.stringify([PORTFOLIO_URL, GITHUB_URL, LINKEDIN_URL]),
    ],
    { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] },
  );

  const result = JSON.parse(output.trim());
  console.log(
    `PDF binary check PASSED: pages=${result.pages}, title=${JSON.stringify(result.title)}, textLength=${result.textLength}, uris=${JSON.stringify(result.uris)}`,
  );
}

async function main() {
  const md = await readFile(CV_MD_PATH, 'utf-8');
  const { fontFaceCss, fontFamily } = await loadEmbeddedFontCss();
  const bodyHtml = markdownToHtml(md);

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<title>Benjamin PÉQUIN - CV</title>
<style>
  ${fontFaceCss}
  @page { size: A4; margin: 8.5mm 11mm; }
  * {
    box-sizing: border-box;
    font-variant-ligatures: none;
    font-feature-settings: "liga" 0, "clig" 0, "dlig" 0;
  }
  body {
    font-family: ${fontFamily};
    font-size: 8.25pt;
    line-height: 1.31;
    color: #1f1f23;
    margin: 0;
  }
  .cv-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10pt;
    border-bottom: 1.5px solid #141413;
    padding-bottom: 4.5pt;
    margin-bottom: 5.5pt;
  }
  .cv-header-left {
    min-width: 0;
    flex: 1 1 auto;
  }
  h1 {
    font-size: 17.5pt;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin: 0 0 1.5pt 0;
    color: #141413;
  }
  .meta {
    margin: 1pt 0;
    font-size: 7.6pt;
    line-height: 1.28;
    color: #3f3f46;
    font-variant-numeric: tabular-nums;
  }
  .meta strong {
    color: #9a3412;
    font-size: 8.6pt;
    font-weight: 600;
  }
  .portfolio-cta {
    display: inline-flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5pt;
    flex: 0 0 auto;
    border: 1px solid #9a3412;
    background: #fff7ed;
    color: #9a3412;
    border-radius: 3pt;
    padding: 4pt 8pt;
    text-decoration: none;
    margin-top: 2pt;
    white-space: nowrap;
  }
  .cta-title {
    font-size: 7.45pt;
    font-weight: 700;
    line-height: 1.2;
    color: #9a3412;
  }
  .cta-url {
    font-size: 6.9pt;
    font-weight: 400;
    line-height: 1.2;
    color: #7c2d12;
  }
  h2 {
    font-size: 8.4pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #9a3412;
    border-bottom: 0.85px solid #d4d4d8;
    padding-bottom: 1.3pt;
    margin: 6.8pt 0 2.8pt 0;
    page-break-after: avoid;
  }
  h3 {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 6pt;
    font-size: 8.25pt;
    font-weight: 700;
    margin: 4.2pt 0 1.2pt 0;
    color: #141413;
    page-break-after: avoid;
  }
  .h3-title {
    white-space: nowrap;
    flex-shrink: 0;
  }
  .h3-meta {
    font-size: 7.15pt;
    font-weight: 500;
    color: #52525b;
    white-space: nowrap;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  p { margin: 1pt 0 2pt 0; }
  .profile-summary {
    border-left: 2.5px solid #c84b31;
    padding-left: 7pt;
    margin: 1.5pt 0 2.5pt 0;
    color: #27272a;
    font-size: 8.2pt;
    line-height: 1.32;
  }
  .section-note {
    font-size: 7.45pt;
    color: #52525b;
    margin: 0.5pt 0 2.2pt 0;
  }
  ul { margin: 1pt 0 2.2pt 0; padding-left: 11.5pt; }
  li { margin: 1.1pt 0; }
  li em { color: #52525b; }
  code {
    font-family: Consolas, 'Courier New', monospace;
    font-size: 7.5pt;
    background: #f4f4f5;
    padding: 0.3pt 2.2pt;
    border-radius: 2pt;
  }
  a:not(.portfolio-cta) {
    color: #1f1f23;
    text-decoration: underline;
    text-decoration-color: #d4d4d8;
    text-underline-offset: 1.5pt;
  }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;

  if (html.includes('\u2014')) {
    throw new Error('Em-dash (\\u2014) found in generated HTML source');
  }

  await mkdir(dirname(OUT_PDF_PATH), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 794, height: 1123 },
    });
    await page.setContent(html, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(() => document.fonts.ready);

    // Blocking pre-PDF checks inside Chromium print layout
    const domAudit = await page.evaluate(
      ({ blacklist, portfolioDisplay }) => {
        const errors = [];
        const bodyFontSizePx = parseFloat(
          window.getComputedStyle(document.body).fontSize,
        );
        if (bodyFontSizePx < 10.8) {
          errors.push(
            `Body font size ${bodyFontSizePx.toFixed(2)}px is below 8.1pt (10.8px) floor`,
          );
        }

        if (document.title.includes('\u2014')) {
          errors.push(`Em-dash found in document.title: ${document.title}`);
        }

        const bodyText = document.body.innerText || '';
        if (bodyText.includes('\u2014')) {
          errors.push('Em-dash (\\u2014) found in rendered body text');
        }

        const lowerText = bodyText.toLowerCase();
        for (const term of blacklist) {
          if (lowerText.includes(term.toLowerCase())) {
            errors.push(`Blacklisted term found in DOM: "${term}"`);
          }
        }

        const header = document.querySelector('.cv-header');
        const headerText = header ? header.innerText : '';
        const urlMatches = headerText.split(portfolioDisplay).length - 1;
        if (urlMatches !== 1) {
          errors.push(
            `Expected "${portfolioDisplay}" exactly 1 time in .cv-header, found ${urlMatches}`,
          );
        }

        function countLinesViaRange(el) {
          const range = document.createRange();
          range.selectNodeContents(el);
          const rects = Array.from(range.getClientRects()).filter(
            (r) => r.width > 0.5 && r.height > 0.5,
          );
          if (rects.length === 0) return { lines: 0, top: 0 };
          const lineTops = [];
          for (const r of rects) {
            if (!lineTops.some((t) => Math.abs(t - r.top) < 3)) {
              lineTops.push(r.top);
            }
          }
          return { lines: lineTops.length, top: rects[0].top };
        }

        const h3Checks = [];
        for (const h3 of Array.from(document.querySelectorAll('h3'))) {
          const titleEl = h3.querySelector('.h3-title');
          const metaEl = h3.querySelector('.h3-meta');
          if (!titleEl) {
            errors.push(`h3 missing .h3-title: "${h3.innerText}"`);
            continue;
          }
          const tInfo = countLinesViaRange(titleEl);
          if (tInfo.lines !== 1) {
            errors.push(
              `h3 .h3-title wrapped onto ${tInfo.lines} lines: "${titleEl.innerText}"`,
            );
          }
          let mInfo = null;
          if (metaEl) {
            mInfo = countLinesViaRange(metaEl);
            if (mInfo.lines !== 1) {
              errors.push(
                `h3 .h3-meta wrapped onto ${mInfo.lines} lines: "${metaEl.innerText}"`,
              );
            }
            const topDiff = Math.abs(tInfo.top - mInfo.top);
            if (topDiff >= 4) {
              errors.push(
                `h3 title/meta misaligned vertically (diff=${topDiff.toFixed(2)}px): "${h3.innerText}"`,
              );
            }
            const tRect = titleEl.getBoundingClientRect();
            const mRect = metaEl.getBoundingClientRect();
            const h3Rect = h3.getBoundingClientRect();
            if (mRect.right > h3Rect.right + 1.5) {
              errors.push(
                `h3 .h3-meta overflows right edge (${mRect.right.toFixed(1)} > ${h3Rect.right.toFixed(1)}): "${h3.innerText}"`,
              );
            }
            if (tRect.right > mRect.left - 1) {
              errors.push(
                `h3 title collides with meta (${tRect.right.toFixed(1)} >= ${mRect.left.toFixed(1)}): "${h3.innerText}"`,
              );
            }
          }
          h3Checks.push({
            text: titleEl.innerText,
            titleLines: tInfo.lines,
            metaLines: mInfo ? mInfo.lines : 0,
            topDiff: mInfo ? Number(Math.abs(tInfo.top - mInfo.top).toFixed(2)) : 0,
          });
        }

        return {
          bodyFontSizePx: Number(bodyFontSizePx.toFixed(2)),
          bodyFontSizePt: Number(((bodyFontSizePx * 72) / 96).toFixed(2)),
          urlMatches,
          h3Checks,
          errors,
        };
      },
      { blacklist: BLACKLIST, portfolioDisplay: PORTFOLIO_DISPLAY },
    );

    console.log('Pre-PDF DOM audit:', JSON.stringify(domAudit, null, 2));
    if (domAudit.errors.length > 0) {
      throw new Error(
        `Pre-PDF DOM audit FAILED:\n- ${domAudit.errors.join('\n- ')}`,
      );
    }

    await page.pdf({
      path: OUT_PDF_PATH,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '8.5mm', right: '11mm', bottom: '8.5mm', left: '11mm' },
    });
    console.log(`Generated ${OUT_PDF_PATH}`);
  } finally {
    await browser.close();
  }

  // Blocking post-PDF binary inspection
  runPostPdfChecks(OUT_PDF_PATH);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
