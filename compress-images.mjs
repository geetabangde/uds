import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync } from 'fs';
import { join } from 'path';

const IMG_DIR = './src/assets/images';
const OUTPUT_DIR = './src/assets/images_compressed';
const QUALITY = 80;
const MAX_WIDTH = 1920;

// Create output folder
mkdirSync(OUTPUT_DIR, { recursive: true });

// Get all image files recursively
function getAllImages(dir, fileList = []) {
    const files = readdirSync(dir);

    files.forEach(file => {
        const filePath = join(dir, file);
        const stat = statSync(filePath);

        if (stat.isDirectory()) {
            getAllImages(filePath, fileList);
        } else if (file.match(/\.(jpg|jpeg|png|webp)$/i)) {
            fileList.push(filePath);
        }
    });

    return fileList;
}

const allImages = getAllImages(IMG_DIR);
console.log(`\n🖼️  Found ${allImages.length} images to compress\n`);
console.log(`📁 Output directory: ${OUTPUT_DIR}\n`);

let totalBefore = 0;
let totalAfter = 0;
let processed = 0;

for (const inputPath of allImages) {
    // Create relative path structure
    const relativePath = inputPath.replace(IMG_DIR, '').replace(/\\/g, '/');
    const outputPath = join(OUTPUT_DIR, relativePath).replace(/\\/g, '/');

    // Create subdirectories if needed
    const lastSlash = outputPath.lastIndexOf('/');
    if (lastSlash > 0) {
        const outputSubDir = outputPath.substring(0, lastSlash);
        mkdirSync(outputSubDir, { recursive: true });
    }

    const sizeBefore = statSync(inputPath).size;
    totalBefore += sizeBefore;

    try {
        // Determine output file path (convert to jpg)
        const ext = inputPath.match(/\.(jpg|jpeg|png|webp)$/i)[0];
        const finalOutputPath = outputPath.replace(/\.(png|webp)$/i, '.jpg');

        // Compress image
        await sharp(inputPath)
            .resize({
                width: MAX_WIDTH,
                withoutEnlargement: true,
                fit: 'inside'
            })
            .jpeg({
                quality: QUALITY,
                progressive: true
            })
            .toFile(finalOutputPath);

        const sizeAfter = statSync(finalOutputPath).size;
        totalAfter += sizeAfter;

        const savedKB = Math.round((sizeBefore - sizeAfter) / 1024);
        const percent = Math.round((1 - sizeAfter / sizeBefore) * 100);
        const fileName = inputPath.split(/[/\\]/).pop();

        processed++;

        if (sizeBefore > 1024 * 1024) { // > 1MB
            console.log(`✅ ${fileName.padEnd(50)} ${Math.round(sizeBefore / 1024)}KB → ${Math.round(sizeAfter / 1024)}KB  (-${percent}%, saved ${savedKB}KB)`);
        }
    } catch (err) {
        console.log(`❌ ${inputPath} — error: ${err.message}`);
        totalAfter += sizeBefore;
    }
}

const totalSavedKB = Math.round((totalBefore - totalAfter) / 1024);
const totalSavedMB = (totalSavedKB / 1024).toFixed(1);

console.log(`\n${'='.repeat(80)}`);
console.log(`✅ DONE! Processed ${processed} images`);
console.log(`\n📊 Statistics:`);
console.log(`   Before: ${Math.round(totalBefore / 1024 / 1024)}MB`);
console.log(`   After:  ${Math.round(totalAfter / 1024 / 1024)}MB`);
console.log(`   Saved:  ${totalSavedMB}MB (${Math.round((1 - totalAfter / totalBefore) * 100)}%)`);
console.log(`\n📁 Compressed files saved in: ${OUTPUT_DIR}`);
console.log(`\n⚠️  NEXT STEPS:`);
console.log(`   1. Backup your original images folder`);
console.log(`   2. Delete ./src/assets/images folder`);
console.log(`   3. Rename ./src/assets/images_compressed to ./src/assets/images`);
console.log(`   4. Run: npm run build\n`);
