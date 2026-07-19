const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const outputDir = path.join(rootDir, 'dist');
const filesToCopy = [
  'index.html',
  'styles.css',
  'script.js',
  'Image.png',
  'profile-photo.svg',
  'AnunayKumarCV.pdf',
  'Anunay_Kumar_CV.docx',
];

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

const copiedFiles = [];

for (const file of filesToCopy) {
  const sourcePath = path.join(rootDir, file);
  if (!fs.existsSync(sourcePath)) {
    continue;
  }

  const destinationPath = path.join(outputDir, file);
  fs.copyFileSync(sourcePath, destinationPath);
  copiedFiles.push(file);
}

const buildInfo = {
  generatedAt: new Date().toISOString(),
  files: copiedFiles,
};

fs.writeFileSync(path.join(outputDir, 'build-info.json'), JSON.stringify(buildInfo, null, 2));

console.log(`Build complete. Created ${copiedFiles.length} files in dist/`);
