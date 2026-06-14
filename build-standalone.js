const fs = require('fs');
const path = require('path');

const root = __dirname;
const outputDir = path.join(root, 'outputs');
const mimeTypes = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

function inlineImage(relativePath) {
  const cleanPath = relativePath.split('?')[0];
  const absolutePath = path.join(root, cleanPath.replaceAll('/', path.sep));
  if (!fs.existsSync(absolutePath)) return relativePath;
  const mime = mimeTypes[path.extname(absolutePath).toLowerCase()];
  if (!mime) return relativePath;
  return `data:${mime};base64,${fs.readFileSync(absolutePath).toString('base64')}`;
}

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
let script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const vipImages = Object.fromEntries(
  ['bronze', 'prata', 'platina', 'rubi', 'esmeralda'].map(id => [id, inlineImage(`images/vip-${id}.png`)])
);

css = css.replace(/url\((['"]?)(images\/[^)'"?]+(?:\?[^)'" ]*)?)\1\)/g, (_, quote, imagePath) => {
  return `url("${inlineImage(imagePath)}")`;
});

script = script.replace(/(['"])(images\/[^'"?]+)\1/g, (_, quote, imagePath) => {
  return `'${inlineImage(imagePath)}'`;
});
script = `const standaloneVipImages = ${JSON.stringify(vipImages)};\n${script}`
  .replace(/`images\/vip-\$\{product\.id\}\.png`/g, 'standaloneVipImages[product.id]')
  .replace(/images\/vip-\$\{plan\.id\}\.png/g, '${standaloneVipImages[plan.id]}');

html = html
  .replace(/\s*<link rel="preconnect"[^>]*>/g, '')
  .replace(/\s*<link href="https:\/\/fonts\.googleapis\.com[^>]*>/g, '')
  .replace(/\s*<link rel="stylesheet" href="styles\.css">/, `\n  <style>\n${css}\n  </style>`)
  .replace(/\s*<script src="script\.js"><\/script>/, `\n  <script>\n${script}\n  </script>`);

fs.mkdirSync(outputDir, { recursive: true });
const output = path.join(outputDir, 'parana-roleplay-mobile.html');
fs.writeFileSync(output, html, 'utf8');
console.log(output);
