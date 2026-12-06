/**
 * One-off: converts the genuine EASW application screenshots from the local
 * EASW repository (docs/assets/*.png) into an optimized WebP gallery for the
 * portfolio case study. Run from the portfolio root:
 *   node scripts/convert-easw-gallery.mjs
 */
import sharp from 'sharp';

const SRC = 'C:/Users/Vikash1602/Documents/ENTERPRISE_AI_SOLUTION_WORKBENCH/docs/assets';
const OUT = 'public/images/projects/easw';
const jobs = ['overview', 'rag-studio', 'evaluation-lab', 'dataset-manager', 'results', 'documents', 'settings'];

for (const name of jobs) {
  const info = await sharp(`${SRC}/${name}.png`)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${name}.webp ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
}
