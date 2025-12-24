// Netlify build script - generate photos.json
const fs = require('fs');
const path = require('path');

const PHOTOS_DIR = path.join(__dirname, 'photos');
const OUTPUT_FILE = path.join(__dirname, 'photos.json');

// Supported image formats
const IMAGE_EXTENSIONS = /\.(jpg|jpeg|png|gif|webp)$/i;

try {
    const files = fs.readdirSync(PHOTOS_DIR)
        .filter(file => IMAGE_EXTENSIONS.test(file))
        .map(file => `photos/${file}`);

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(files, null, 2));
    console.log(`✅ Generated photos.json with ${files.length} photos`);
} catch (err) {
    console.error('❌ Failed to generate photos.json:', err.message);
    // Create empty array to avoid build failure
    fs.writeFileSync(OUTPUT_FILE, '[]');
}
