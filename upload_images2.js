const PocketBase = require('pocketbase/cjs');
const Papa = require('papaparse');
const fs = require('fs');
const path = require('path');
const { Blob } = require('buffer');

const PB_URL = 'https://pocketbase-app-production-8f2e.up.railway.app';
const EMAIL = 'sparkledown@gmail.com';
const PASSWORD = process.env.PB_PASSWORD;

const CSV_PATH = path.join(__dirname, 'apps', 'pocketbase', 'pb_data', 'paintings.csv');
const STORAGE_PATH = path.join(__dirname, 'apps', 'pocketbase', 'pb_data', 'storage', 'pbc_6298509847');

function findImageInFolder(folderPath) {
  const extensions = ['.jpg', '.jpeg', '.png', '.webp'];
  const items = fs.readdirSync(folderPath);
  
  for (const item of items) {
    const itemPath = path.join(folderPath, item);
    const stat = fs.statSync(itemPath);
    
    if (stat.isFile() && extensions.some(ext => item.toLowerCase().endsWith(ext))) {
      return itemPath;
    }
    // Go one level deeper if it's a directory
    if (stat.isDirectory()) {
      const subItems = fs.readdirSync(itemPath);
      for (const subItem of subItems) {
        if (extensions.some(ext => subItem.toLowerCase().endsWith(ext))) {
          return path.join(itemPath, subItem);
        }
      }
    }
  }
  return null;
}

async function main() {
  const pb = new PocketBase(PB_URL);
  console.log('Authenticating...');
  await pb.collection('_superusers').authWithPassword(EMAIL, PASSWORD);
  console.log('Authenticated!');

  const csvContent = fs.readFileSync(CSV_PATH, 'utf8');
  const { data } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });

  const allPaintings = await pb.collection('paintings').getFullList();
  console.log(`Found ${allPaintings.length} paintings in Railway PocketBase`);

  let success = 0, failed = 0, skipped = 0;

  for (const row of data) {
    const oldId = row.id;
    const title = row.title;

    if (!oldId || !title) { skipped++; continue; }

    const storageFolder = path.join(STORAGE_PATH, oldId);
    if (!fs.existsSync(storageFolder)) {
      console.log(`  No storage folder for: ${title}`);
      skipped++;
      continue;
    }

    const imagePath = findImageInFolder(storageFolder);
    if (!imagePath) {
      console.log(`  No image found for: ${title}`);
      skipped++;
      continue;
    }

    const match = allPaintings.find(p => p.title === title);
    if (!match) {
      console.log(`  No Railway record for: ${title}`);
      failed++;
      continue;
    }

    try {
      const fileBuffer = fs.readFileSync(imagePath);
      const ext = path.extname(imagePath).toLowerCase();
      const mimeType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
      const blob = new Blob([fileBuffer], { type: mimeType });
      const formData = new FormData();
      formData.append('image', blob, path.basename(imagePath));

      await pb.collection('paintings').update(match.id, formData);
      console.log(`  ✓ ${title}`);
      success++;
    } catch (e) {
      console.error(`  ✗ ${title}: ${e.message}`);
      failed++;
    }
  }

  console.log(`\nDone: ${success} uploaded, ${failed} failed, ${skipped} skipped`);
}

main().catch(console.error);
