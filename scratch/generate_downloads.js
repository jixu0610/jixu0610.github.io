const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_DIR = path.join(__dirname, '..');
const CONTENT_DIR = path.join(PROJECT_DIR, 'content');
const DOWNLOADS_DIR = path.join(PROJECT_DIR, 'public', 'media', 'downloads');

const BOOK = {
  title: '人选天选论',
  author: '姜蓝（路飞）',
  publisher: 'guohen.com',
  lang: 'zh-CN',
  uuid: 'renxuan-tianxuan-lun-2026',
};

const CHAPTERS = [
  ['00_序_人选天选论', '序·人选天选论'],
  ['01_第一章_河流世界', '第一章·河流世界'],
  ['02_第二章_走向觉醒的人之路', '第二章·走向觉醒的"人之路"'],
  ['03_第三章_硬币世界', '第三章·硬币世界'],
  ['04_第四章_破执_见势_定心', '第四章·破执 见势 定心'],
  ['05_第五章_天权是如何被发现的', '第五章·天权是如何被发现的'],
  ['06_第六章_天权的裂痕', '第六章·天权的裂痕'],
  ['07_第七章_自成人间', '第七章·自成人间'],
];

// Simple markdown to HTML
function mdToHtml(md) {
  let html = md;
  // Blockquotes
  html = html.replace(/^> (.+)$/gm, (_, text) => {
    text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
    return `<blockquote><p>${text}</p></blockquote>`;
  });
  // Headings
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  // HR
  html = html.replace(/^---$/gm, '<hr/>');

  // Paragraphs
  const lines = html.split('\n');
  const result = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('<h') || line.startsWith('<hr') || line.startsWith('<blockquote') ||
        line.startsWith('</blockquote') || line.trim() === '') {
      result.push(line);
      continue;
    }
    let processed = line;
    processed = processed.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    processed = processed.replace(/\*(.+?)\*/g, '<em>$1</em>');
    result.push(`<p>${processed}</p>`);
  }
  return result.join('\n');
}

// =============== TXT ===============

function generateTxt() {
  const files = fs.readdirSync(path.join(CONTENT_DIR, 'zh'))
    .filter(f => f.endsWith('.md')).sort();
  let full = '《人选天选论》\n\n';
  for (const f of files) {
    const content = fs.readFileSync(path.join(CONTENT_DIR, 'zh', f), 'utf8').trim();
    full += content + '\n\n-------------------------\n\n';
  }
  const outPath = path.join(DOWNLOADS_DIR, '人选天选论.txt');
  fs.writeFileSync(outPath, full, 'utf8');
  console.log(`TXT: ${outPath} (${full.length} chars, ${files.length} chapters)`);
}

// =============== EPUB ===============

function generateEpub() {
  return new Promise((resolve, reject) => {
    const archiver = require('archiver');
    const uuid = 'urn:uuid:' + require('crypto').randomUUID();
    const outPath = path.join(DOWNLOADS_DIR, '人选天选论.epub');

    // Prepare chapter XHTML
    const chapterFiles = [];
    const manifestItems = [];
    const spineItems = [];

    CHAPTERS.forEach(([filename, title], i) => {
      const md = fs.readFileSync(path.join(CONTENT_DIR, 'zh', `${filename}.md`), 'utf8');
      const chId = `chapter-${i}`;
      const chFile = `chapter-${i}.xhtml`;
      const xhtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="${BOOK.lang}">
<head><title>${escapeXml(title)}</title></head>
<body><article>${mdToHtml(md)}</article></body>
</html>`;

      chapterFiles.push({ name: `OEBPS/${chFile}`, data: xhtml });
      manifestItems.push(`    <item id="${chId}" href="${chFile}" media-type="application/xhtml+xml"/>`);
      spineItems.push(`    <itemref idref="${chId}"/>`);
    });

    // Nav XHTML
    const navLinks = CHAPTERS.map(([, title], i) =>
      `      <li><a href="chapter-${i}.xhtml">${escapeXml(title)}</a></li>`
    ).join('\n');

    const navXhtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="${BOOK.lang}">
<head><title>目录</title></head>
<body>
<nav epub:type="toc" id="toc"><h1>目录</h1><ol>\n${navLinks}\n</ol></nav>
</body>
</html>`;

    manifestItems.push('    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>');
    chapterFiles.push({ name: 'OEBPS/nav.xhtml', data: navXhtml });

    // content.opf
    const opf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="book-id">${uuid}</dc:identifier>
    <dc:title>${escapeXml(BOOK.title)}</dc:title>
    <dc:creator>${escapeXml(BOOK.author)}</dc:creator>
    <dc:publisher>${escapeXml(BOOK.publisher)}</dc:publisher>
    <dc:language>zh-CN</dc:language>
    <meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/, 'Z')}</meta>
  </metadata>
  <manifest>\n${manifestItems.join('\n')}\n  </manifest>
  <spine>\n${spineItems.join('\n')}\n  </spine>
</package>`;

    // container.xml
    const containerXml = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>`;

    // Build ZIP
    const output = fs.createWriteStream(outPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      console.log(`EPUB: ${outPath} (${archive.pointer()} bytes)`);
      resolve();
    });
    archive.on('error', reject);
    archive.pipe(output);

    archive.append('application/epub+zip', { name: 'mimetype', store: true });
    archive.append(containerXml, { name: 'META-INF/container.xml' });
    archive.append(opf, { name: 'OEBPS/content.opf' });
    for (const f of chapterFiles) {
      archive.append(f.data, { name: f.name });
    }
    archive.finalize();
  });
}

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// =============== PDF ===============

async function generatePdf() {
  let bodyHtml = '';
  for (const [filename, title] of CHAPTERS) {
    const md = fs.readFileSync(path.join(CONTENT_DIR, 'zh', `${filename}.md`), 'utf8');
    bodyHtml += `<section class="chapter">\n<h1>${escapeXml(title)}</h1>\n${mdToHtml(md)}\n</section>\n`;
  }

  const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<style>
  @page { margin: 2cm; size: A5; }
  body { font-family: "Microsoft YaHei", "SimSun", sans-serif; font-size: 12pt; line-height: 1.8; color: #2a2825; }
  h1 { font-size: 1.6em; margin-top: 1.5em; page-break-before: always; }
  h1:first-of-type { page-break-before: avoid; }
  h2 { font-size: 1.2em; margin-top: 1.2em; }
  h3 { font-size: 1.05em; }
  blockquote { margin: 0.8em 1.5em; padding: 0.3em 0.8em; border-left: 3px solid #ad7b2f; color: #6f6b64; font-style: italic; }
  p { margin: 0.4em 0; text-indent: 2em; }
  blockquote p { text-indent: 0; }
  hr { border: none; border-top: 1px solid #e2dfd9; margin: 1.5em 0; }
</style>
</head>
<body>
<h1 style="text-align:center; page-break-before:avoid;">《人选天选论》</h1>
<p style="text-align:center; text-indent:0; color:#6f6b64;">姜蓝（路飞）</p>
${bodyHtml}
</body>
</html>`;

  const tmpHtml = path.join(PROJECT_DIR, '.tmp-book.html');
  fs.writeFileSync(tmpHtml, fullHtml, 'utf8');

  const outPath = path.join(DOWNLOADS_DIR, '人选天选论.pdf');
  const chromePaths = [
    '"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"',
    '"C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"',
    '"C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"',
    '"C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"',
  ];

  let generated = false;
  for (const chromePath of chromePaths) {
    try {
      execSync(`${chromePath} --version`, { stdio: 'pipe', timeout: 5000 });
      const cmd = `${chromePath} --headless --disable-gpu --print-to-pdf="${outPath}" --no-pdf-header-footer "file:///${tmpHtml.replace(/\\/g, '/')}"`;
      execSync(cmd, { stdio: 'pipe', timeout: 30000 });
      const stat = fs.statSync(outPath);
      console.log(`PDF: ${outPath} (${stat.size} bytes)`);
      generated = true;
      break;
    } catch {}
  }

  if (!generated) {
    console.log('No Chrome/Edge found — writing HTML fallback (can be converted to PDF online)');
    const htmlPath = path.join(DOWNLOADS_DIR, '人选天选论.html');
    fs.copyFileSync(tmpHtml, htmlPath);
    console.log(`HTML: ${htmlPath}`);
  }

  try { fs.unlinkSync(tmpHtml); } catch {}
}

// =============== MAIN ===============

async function main() {
  console.log('Generating downloads...\n');
  generateTxt();

  // EPUB
  try {
    await generateEpub();
  } catch (e) {
    console.error('EPUB generation failed:', e.message);
  }

  // PDF
  try {
    await generatePdf();
  } catch (e) {
    console.error('PDF generation failed:', e.message);
  }

  console.log('\nDone!');
}

main().catch(console.error);
