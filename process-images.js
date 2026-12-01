import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, 'src', 'assets', 'images');
const outputDir = inputDir;

async function processImages() {
  try {
    const files = fs.readdirSync(inputDir);

    for (const file of files) {
      if (
        file !== 'logo.png' &&
        file.match(/\.(jpg|jpeg|png|webp)$/i) &&
        !file.match(/-\d{3,4}\.(jpg|jpeg|png|webp|avif)$/i)
      ) {
        const filePath = path.join(inputDir, file);
        const parsed = path.parse(file);
        const baseName = parsed.name;
        const meta = await sharp(filePath).metadata();
        const sizes = meta.width && meta.width > 1600 ? [400, 800, 1600] : [400, 800];

        console.log(`Processing: ${file} (${meta.width}px -> ${sizes.join(', ')}w)`);

        for (const width of sizes) {
          const image = sharp(filePath).resize({ width, withoutEnlargement: true });

          await image
            .clone()
            .avif({ quality: 80 })
            .toFile(path.join(outputDir, `${baseName}-${width}.avif`));

          await image
            .clone()
            .webp({ quality: 80 })
            .toFile(path.join(outputDir, `${baseName}-${width}.webp`));

          await image
            .clone()
            .jpeg({ quality: 80, progressive: true })
            .toFile(path.join(outputDir, `${baseName}-${width}.jpg`));
        }
      }
    }
    console.log('Image processing complete!');
  } catch (error) {
    console.error('Error processing images:', error);
    process.exit(1);
  }
}

processImages();
