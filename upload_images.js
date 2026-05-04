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

async function main() {
  const pb = new PocketBase(PB_URL);
  console.log('Authenticating...');
  await pb.collection('_superusers').authWithPassword(EMAIL, PASSWORD);
  console.log('Authenticated!');

  // Read CSV to get old_id -> title mapping
  const csvContent = fs.readFileSync(CSV_PATH, 'utf8');
  const { data } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });

  // Get all current paintings from Railway PocketBase
  const allPaintings = await pb.collection('paintings').getFullList();
  console.log(`Found ${allPaintings.length} paintings in Railway PocketBase`);

  let success = 0, failed = 0, skipped = 0;

  for (const row of data) {
    const oldId = row.id;
    const title = row.title;

    if (!oldId || !title) { skipped++; continue; }

    // Find image file in storage folder
    const storageFolder = path.join(STORAGE_PATH, oldId);
    if (!fs.existsSync(storageFolder)) {
      console.log(`  No storage folder for: ${title}`);
      skipped++;
      continue;
    }

    // Find JPEG file (not ATTRS)
    const files = fs.readdirSync(storageFolder).filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png') || f.endsWith('.webp'));
    if (files.length === 0) {
      console.log(`  No image file for: ${title}`);
      skipped++;
      continue;
    }

    const imageFile = files[0];
    const imagePath = path.join(storageFolder, imageFile);

    // Find matching record in Railway by title
    const match = allPaintings.find(p => p.title === title);
    if (!match) {
      console.log(`  No Railway record found for: ${title}`);
      failed++;
      continue;
    }

    // Upload image
    try {
      const fileBuffer = fs.readFileSync(imagePath);
      const blob = new Blob([fileBuffer], { type: 'image/jpeg' });
      const formData = new FormData();
      formData.append('image', blob, imageFile);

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
