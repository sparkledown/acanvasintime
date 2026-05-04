const PocketBase = require('pocketbase/cjs');
const Papa = require('papaparse');
const fs = require('fs');
const path = require('path');

const PB_URL = 'https://pocketbase-app-production-8f2e.up.railway.app';
const EMAIL = 'sparkledown@gmail.com';
const PASSWORD = process.env.PB_PASSWORD;

const CSV_DIR = path.join(__dirname, 'apps', 'pocketbase', 'pb_data');

function fixCategory(val) {
  if (!val) return val;
  const map = {
    'Dance F': 'Dance Forms',
    'Dance Forms': 'Dance Forms',
    'Spiritual': 'Spiritual',
    'People': 'People',
    'Sports': 'Sports',
    'Nature': 'Nature',
  };
  return map[val.trim()] || val.trim();
}

async function importPaintings(pb) {
  const filePath = path.join(CSV_DIR, 'paintings.csv');
  const csvContent = fs.readFileSync(filePath, 'utf8');
  const { data } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });

  console.log(`\nImporting ${data.length} paintings...`);
  let success = 0, failed = 0;

  for (const row of data) {
    try {
      const record = {
        title: row.title || '',
        category: fixCategory(row.category),
        medium: row.medium || '',
        dimensions: row.dimensions || '',
        price: row.price ? Number(row.price) : 0,
        status: row.status || 'available',
        story: row.story || '',
      };
      await pb.collection('paintings').create(record);
      success++;
      process.stdout.write('.');
    } catch (e) {
      console.error(`\n  Failed: ${row.title} - ${e.message}`);
      failed++;
    }
  }
  console.log(`\n  Done: ${success} imported, ${failed} failed`);
}

async function importTestimonials(pb) {
  const filePath = path.join(CSV_DIR, 'testimonials.csv');
  if (!fs.existsSync(filePath)) return;
  const csvContent = fs.readFileSync(filePath, 'utf8');
  const { data } = Papa.parse(csvContent, { header: true, skipEmptyLines: true });

  console.log(`\nImporting ${data.length} testimonials...`);
  let success = 0, failed = 0;

  for (const row of data) {
    try {
      const { id, created, updated, ...rest } = row;
      await pb.collection('testimonials').create(rest);
      success++;
    } catch (e) {
      console.error(`  Failed: ${e.message}`);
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

  try {
    const existing = await pb.collection('paintings').getList(1, 50);
    for (const r of existing.items) {
      await pb.collection('paintings').delete(r.id);
    }
    console.log('Cleared test records.');
  } catch(e) {}

  await importPaintings(pb);
  await importTestimonials(pb);

  console.log('\nAll done! Images need to be uploaded separately.');
}

main().catch(console.error);
