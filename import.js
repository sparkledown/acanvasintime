const PocketBase = require('pocketbase/cjs');
const Papa = require('papaparse');
const fs = require('fs');
const path = require('path');

const PB_URL = 'https://pocketbase-app-production-8f2e.up.railway.app';
const EMAIL = 'sparkledown@gmail.com';
const PASSWORD = process.env.PB_PASSWORD;

const CSV_DIR = path.join(__dirname, 'apps', 'pocketbase', 'pb_data');

async function importCollection(pb, filename, collectionName) {
  const filePath = path.join(CSV_DIR, filename);
  if (!fs.existsSync(filePath)) {
    console.log(`Skipping ${filename} - not found`);
    return;
  }

  const csvContent = fs.readFileSync(filePath, 'utf8');
  const { data } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });

  console.log(`\nImporting ${data.length} records into ${collectionName}...`);

  let success = 0;
  let failed = 0;

  for (const row of data) {
    try {
      // Remove system fields that PocketBase auto-generates
      const { id, created, updated, ...rest } = row;
      
      // Clean up empty strings
      const record = {};
      for (const [key, val] of Object.entries(rest)) {
        record[key] = val === '' ? null : val;
      }

      await pb.collection(collectionName).create(record);
      success++;
    } catch (e) {
      console.error(`  Failed row:`, e.message);
      failed++;
    }
  }

  console.log(`  Done: ${success} imported, ${failed} failed`);
}

async function main() {
  const pb = new PocketBase(PB_URL);

  console.log('Authenticating...');
  await pb.collection('_superusers').authWithPassword(EMAIL, PASSWORD);
  console.log('Authenticated!');

  await importCollection(pb, 'paintings.csv', 'paintings');
  await importCollection(pb, 'testimonials.csv', 'testimonials');
  await importCollection(pb, 'featured_paintings.csv', 'featured_paintings');
  await importCollection(pb, 'painting_order.csv', 'painting_order');
  await importCollection(pb, 'commissions.csv', 'commissions');

  console.log('\nAll done!');
}

main().catch(console.error);
