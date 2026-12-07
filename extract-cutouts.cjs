const fs = require('fs');
const path = require('path');

const svgPath = 'C:/Users/Shree/.gemini/antigravity-ide/brain/b0619358-1085-41ae-9718-f1573ec66a1b/scratch/interactive-team.svg';
const outDir = 'd:/A_Rahul/project/working/cureent working/uds/public/team-cutouts';

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

const svg = fs.readFileSync(svgPath, 'utf8');

// Match all pattern images with base64 data
const imageRegex = /<image[^>]*id="([^"]+)"[^>]*xlink:href="data:image\/png;base64,([^"]+)"/g;
let match;
let count = 0;

while ((match = imageRegex.exec(svg)) !== null) {
    const id = match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, 'base64');
    const outFile = path.join(outDir, `team-${count + 1}.png`);
    fs.writeFileSync(outFile, buffer);
    console.log(`Saved ${outFile} (size: ${buffer.length} bytes)`);
    count++;
}

console.log(`Total extracted: ${count}`);
