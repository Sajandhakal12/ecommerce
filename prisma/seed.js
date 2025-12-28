const fs = require('fs');
const path = require('path');
const prisma = require('../src/config/prisma');

async function main() {
  const dataPath = path.join(__dirname, 'data');

  if (!fs.existsSync(dataPath)) {
    console.error('❌ Error: prisma/data folder not found!');
    process.exit(1);
  }

  const seedFiles = fs
    .readdirSync(dataPath)
    .filter((file) => file.endsWith('.js'))
    .sort();

  console.log('🚀 Starting Seeding Process...');

  for (const file of seedFiles) {
    console.log(`📖 Executing: ${file}`);
    const filePath = path.join(dataPath, file);
    const seedFunction = require(filePath);

    if (typeof seedFunction === 'function') {
      await seedFunction(prisma);
      console.log(`✅ Finished: ${file}`);
    }
  }

  console.log('✨ Database Seeding Completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
